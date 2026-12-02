import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import ffmpegPath from "ffmpeg-static";
import { chromium, type Browser, type Page, type Response } from "playwright";
import sharp from "sharp";
import { PROJECTS, type Project, type ProjectPreviewAssets } from "../src/data/projects";

const execFileAsync = promisify(execFile);

const ROOT_DIR = process.cwd();
const PREVIEWS_DIR = path.join(ROOT_DIR, "public", "previews");
const TMP_VIDEO_DIR = path.join(ROOT_DIR, "scripts", ".tmp-videos");
const MANIFEST_PATH = path.join(ROOT_DIR, "src", "data", "preview-manifest.json");

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const MOBILE_VIEWPORT = { width: 390, height: 844 };

const USER_AGENT_DESKTOP =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36";
const USER_AGENT_MOBILE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.3 Mobile/15E148 Safari/604.1";

const AUTH_PATH_PATTERNS = [
  /\/login\b/i,
  /\/sign-?in\b/i,
  /\/auth\b/i,
  /\/sso\b/i,
  /\/accounts\/login/i,
];

const ERROR_TEXT_PATTERNS = [
  /\b404\b.*\b(not found|page not found)\b/i,
  /\b(500|502|503|504)\b.*\b(error|bad gateway|service unavailable)\b/i,
  /application error: a client-side exception/i,
  /deployment_not_found|this deployment cannot be found/i,
  /attention required!\s*\|\s*cloudflare/i,
  /just a moment\.\.\./i,
  /verify you are human/i,
  /account suspended/i,
  /this site can['’]t be reached/i,
];

interface CaptureReportItem {
  slug: string;
  url: string;
  status: "ok" | "skipped" | "failed";
  embedAllowed?: boolean;
  reason?: string;
}

function parseArgs() {
  const args = process.argv.slice(2);
  const flagshipOnly = args.includes("--flagship");
  const slugArg = args.find((a) => a.startsWith("--slug="))?.split("=")[1];
  const noVideo = args.includes("--no-video");
  return { flagshipOnly, slugArg, noVideo };
}

/**
 * Determine whether the destination allows third-party iframe embedding
 * based on X-Frame-Options and CSP frame-ancestors headers.
 */
function checkIframeEmbedAllowed(headers: Record<string, string>): boolean {
  const normalized: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers)) {
    normalized[key.toLowerCase()] = value;
  }

  const xfo = normalized["x-frame-options"]?.toLowerCase().trim();
  if (xfo) {
    if (xfo.includes("deny") || xfo.includes("sameorigin")) {
      return false;
    }
  }

  const csp = normalized["content-security-policy"];
  if (csp) {
    const directives = csp.split(";").map((d) => d.trim());
    const fa = directives.find((d) => d.toLowerCase().startsWith("frame-ancestors"));
    if (fa) {
      const value = fa.replace(/^frame-ancestors\s*/i, "").trim().toLowerCase();
      // Only allow embedding if explicitly wildcarded for any HTTPS origin
      const tokens = value.split(/\s+/);
      const allowsAll = tokens.includes("*") || tokens.includes("https:");
      if (!allowsAll) {
        return false;
      }
    }
  }

  return true;
}

async function warmupUrl(url: string): Promise<void> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 35_000);
    await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": USER_AGENT_DESKTOP },
    });
    clearTimeout(timer);
  } catch {
    // Ignore warmup timeout; Playwright navigation will do the full load check.
  }
}

async function waitForPageReady(page: Page, timeoutMs: number): Promise<void> {
  try {
    await page.waitForLoadState("networkidle", { timeout: Math.min(timeoutMs, 14_000) });
  } catch {
    // Some sites keep persistent connections (analytics, live chat, websockets) open.
  }

  // Wait for web fonts
  await page
    .evaluate(async () => {
      if ("fonts" in document) {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 6_000)),
        ]);
      }
    })
    .catch(() => {});

  // Wait for visible above-the-fold images to decode
  await page
    .evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll("img")).filter((img) => {
        const rect = img.getBoundingClientRect();
        return rect.top < window.innerHeight * 1.2 && rect.width > 0 && rect.height > 0;
      });
      await Promise.race([
        Promise.all(
          imgs.map((img) => {
            if (img.complete && img.naturalWidth > 0) return Promise.resolve();
            return new Promise<void>((resolve) => {
              img.addEventListener("load", () => resolve(), { once: true });
              img.addEventListener("error", () => resolve(), { once: true });
            });
          })
        ),
        new Promise((resolve) => setTimeout(resolve, 6_000)),
      ]);
    })
    .catch(() => {});

  // Let initial hero entrance transitions settle
  await page.waitForTimeout(900);
}

async function dismissOverlaysAndCookies(page: Page): Promise<void> {
  const buttonSelectors = [
    "#onetrust-accept-btn-handler",
    "#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll",
    ".cc-accept",
    ".cc-dismiss",
    "[data-testid*='cookie' i] button",
    "[id*='cookie' i] button",
    "[class*='cookie' i] button",
    "[class*='consent' i] button",
  ];

  for (const selector of buttonSelectors) {
    try {
      const locator = page.locator(selector).first();
      if (await locator.isVisible({ timeout: 300 })) {
        await locator.click({ timeout: 1000 }).catch(() => {});
        await page.waitForTimeout(250);
      }
    } catch {
      // ignore
    }
  }

  // Text-based cookie / modal dismiss pass
  const textLabels = [
    /^accept all$/i,
    /^accept cookies?$/i,
    /^allow all$/i,
    /^i agree$/i,
    /^got it$/i,
    /^accept$/i,
  ];

  for (const pattern of textLabels) {
    try {
      const btn = page.getByRole("button", { name: pattern }).first();
      if (await btn.isVisible({ timeout: 250 })) {
        await btn.click({ timeout: 1000 }).catch(() => {});
        await page.waitForTimeout(250);
      }
    } catch {
      // ignore
    }
  }

  // Press Escape once in case a promotional modal is open
  await page.keyboard.press("Escape").catch(() => {});
  await page.waitForTimeout(300);
}

async function inspectPageHealth(
  page: Page,
  response: Response | null,
  originalUrl: string
): Promise<{ ok: true } | { ok: false; kind: "skipped" | "failed"; reason: string }> {
  if (!response) {
    return { ok: false, kind: "failed", reason: "No HTTP response received" };
  }

  const status = response.status();
  if (status >= 400) {
    return { ok: false, kind: "failed", reason: `HTTP ${status} returned` };
  }

  const origPath = new URL(originalUrl).pathname;
  const finalUrl = page.url();
  const finalPath = new URL(finalUrl).pathname;

  if (
    !AUTH_PATH_PATTERNS.some((rx) => rx.test(origPath)) &&
    AUTH_PATH_PATTERNS.some((rx) => rx.test(finalPath))
  ) {
    return {
      ok: false,
      kind: "skipped",
      reason: `Redirected to auth-gated route (${finalUrl})`,
    };
  }

  const snapshot = await page.evaluate(() => {
    const title = document.title ?? "";
    const text = (document.body?.innerText ?? "").trim();
    const imgCount = document.querySelectorAll("img, svg, canvas, video").length;
    return { title, text: text.slice(0, 2000), textLength: text.length, imgCount };
  });

  if (snapshot.textLength < 25 && snapshot.imgCount === 0) {
    return { ok: false, kind: "failed", reason: "Blank or nearly empty page rendered" };
  }

  const combined = `${snapshot.title}\n${snapshot.text}`;
  for (const rx of ERROR_TEXT_PATTERNS) {
    if (rx.test(combined)) {
      return {
        ok: false,
        kind: "failed",
        reason: `Page looks like an error or challenge screen (matched ${rx.source})`,
      };
    }
  }

  return { ok: true };
}

async function savePngBufferAsWebp(
  buffer: Buffer,
  outputPath: string,
  quality = 86
): Promise<void> {
  await sharp(buffer).webp({ quality, effort: 5 }).toFile(outputPath);
}

async function performSmoothScroll(page: Page): Promise<void> {
  // Override CSS scroll-behavior: smooth so programmatic frame-stepping never fights native smooth scroll
  await page
    .addStyleTag({
      content: "html, body { scroll-behavior: auto !important; }",
    })
    .catch(() => {});

  // Hold at hero top for 0.8s so the loop opens cleanly
  await page.waitForTimeout(800);

  // Pass browser-side script as string so tsx/esbuild keepNames (__name) never injects helpers
  await page.evaluate(`(async () => {
    const docHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );
    const maxScroll = Math.max(0, docHeight - window.innerHeight);
    const targetY = Math.min(maxScroll, Math.round(window.innerHeight * 2.6));
    if (targetY < 120) {
      await new Promise((r) => setTimeout(r, 4200));
      return;
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animateScroll(from, to, durationMs) {
      return new Promise((resolve) => {
        const start = performance.now();
        function step(now) {
          const progress = Math.min(1, (now - start) / durationMs);
          window.scrollTo({
            top: from + (to - from) * easeInOutCubic(progress),
            behavior: "instant",
          });
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            resolve();
          }
        }
        requestAnimationFrame(step);
      });
    }

    await animateScroll(0, targetY, 4400);
    await new Promise((r) => setTimeout(r, 700));
    await animateScroll(targetY, 0, 1400);
  })()`);

  await page.waitForTimeout(400);
}

async function transcodeRecording(
  rawWebmPath: string,
  trimStartSeconds: number,
  outMp4Path: string,
  outWebmPath: string
): Promise<void> {
  if (!ffmpegPath) {
    throw new Error("ffmpeg-static binary path was not resolved");
  }

  const ss = Math.max(0, Number(trimStartSeconds.toFixed(2))).toString();

  // H.264 MP4 (universal playback including Safari/iOS, faststart for instant streaming)
  await execFileAsync(ffmpegPath, [
    "-y",
    "-ss",
    ss,
    "-i",
    rawWebmPath,
    "-t",
    "7.2",
    "-an",
    "-vf",
    "scale=1280:800:force_original_aspect_ratio=decrease,pad=1280:800:(ow-iw)/2:(oh-ih)/2,fps=30",
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-crf",
    "24",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    outMp4Path,
  ]);

  // VP9 WebM (lightweight modern web video)
  await execFileAsync(ffmpegPath, [
    "-y",
    "-ss",
    ss,
    "-i",
    rawWebmPath,
    "-t",
    "7.2",
    "-an",
    "-vf",
    "scale=1280:800:force_original_aspect_ratio=decrease,pad=1280:800:(ow-iw)/2:(oh-ih)/2,fps=30",
    "-c:v",
    "libvpx-vp9",
    "-b:v",
    "0",
    "-crf",
    "33",
    "-deadline",
    "good",
    "-cpu-used",
    "2",
    outWebmPath,
  ]);
}

async function captureProject(
  browser: Browser,
  project: Project,
  options: { noVideo: boolean }
): Promise<{ report: CaptureReportItem; assets?: ProjectPreviewAssets }> {
  const url = project.url!;
  const timeoutMs = project.captureTimeoutMs ?? 45_000;
  const projectDir = path.join(PREVIEWS_DIR, project.slug);
  const stagingDir = path.join(TMP_VIDEO_DIR, `stage-${project.slug}`);

  await fs.rm(stagingDir, { recursive: true, force: true });
  await fs.mkdir(stagingDir, { recursive: true });

  console.log(`\n→ Capturing [${project.slug}] ${url}`);

  if (project.captureWarmup) {
    console.log(`  Warming up origin (cold start)…`);
    await warmupUrl(url);
  }

  let embedAllowed = false;

  // 1. Desktop screenshots + health check + iframe header check
  const desktopContext = await browser.newContext({
    viewport: DESKTOP_VIEWPORT,
    deviceScaleFactor: 1,
    userAgent: USER_AGENT_DESKTOP,
    ignoreHTTPSErrors: false,
  });

  try {
    const page = await desktopContext.newPage();
    const response = await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: timeoutMs,
    });

    await waitForPageReady(page, timeoutMs);
    await dismissOverlaysAndCookies(page);

    const health = await inspectPageHealth(page, response, url);
    if (!health.ok) {
      console.warn(`  ✗ ${health.kind.toUpperCase()}: ${health.reason}`);
      await desktopContext.close();
      return {
        report: {
          slug: project.slug,
          url,
          status: health.kind,
          reason: health.reason,
        },
      };
    }

    embedAllowed = checkIframeEmbedAllowed(response!.headers());
    console.log(
      `  ✓ Page healthy (HTTP ${response!.status()}, iframe embed: ${embedAllowed ? "allowed" : "blocked"})`
    );

    // Ensure scroll position at very top
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);

    const desktopAboveFold = await page.screenshot({ type: "png", fullPage: false });
    await savePngBufferAsWebp(desktopAboveFold, path.join(stagingDir, "desktop.webp"), 88);
    await savePngBufferAsWebp(desktopAboveFold, path.join(stagingDir, "poster.webp"), 84);

    // Full-page desktop capture (capped at reasonable pixel height for sharp/WebP limits)
    const docHeight = await page.evaluate(() =>
      Math.min(12000, Math.max(document.body.scrollHeight, document.documentElement.scrollHeight))
    );
    const desktopFull = await page.screenshot({
      type: "png",
      clip: { x: 0, y: 0, width: DESKTOP_VIEWPORT.width, height: docHeight },
    });
    await savePngBufferAsWebp(desktopFull, path.join(stagingDir, "desktop-full.webp"), 82);
    console.log(`  ✓ Desktop captures saved (1440×900 + full page ${docHeight}px)`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`  ✗ FAILED desktop capture: ${message}`);
    await desktopContext.close();
    return {
      report: { slug: project.slug, url, status: "failed", reason: message },
    };
  } finally {
    await desktopContext.close().catch(() => {});
  }

  // 2. Mobile screenshots (390×844 @ 2x)
  const mobileContext = await browser.newContext({
    viewport: MOBILE_VIEWPORT,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: USER_AGENT_MOBILE,
  });

  try {
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto(url, { waitUntil: "domcontentloaded", timeout: timeoutMs });
    await waitForPageReady(mobilePage, timeoutMs);
    await dismissOverlaysAndCookies(mobilePage);
    await mobilePage.evaluate(() => window.scrollTo(0, 0));
    await mobilePage.waitForTimeout(250);

    const mobileAboveFold = await mobilePage.screenshot({ type: "png", fullPage: false });
    await savePngBufferAsWebp(mobileAboveFold, path.join(stagingDir, "mobile.webp"), 86);

    const mobileHeight = await mobilePage.evaluate(() =>
      Math.min(7200, Math.max(document.body.scrollHeight, document.documentElement.scrollHeight))
    );
    const mobileFull = await mobilePage.screenshot({
      type: "png",
      clip: { x: 0, y: 0, width: MOBILE_VIEWPORT.width, height: mobileHeight },
    });
    await savePngBufferAsWebp(mobileFull, path.join(stagingDir, "mobile-full.webp"), 80);
    console.log(`  ✓ Mobile captures saved (390×844@2x + full page)`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(`  ! Mobile capture warning: ${message}`);
  } finally {
    await mobileContext.close().catch(() => {});
  }

  // 3. Smooth 6–7s desktop scroll recording -> MP4 + WebM
  let hasVideo = false;
  if (!options.noVideo) {
    const videoTmpDir = path.join(TMP_VIDEO_DIR, `vid-${project.slug}`);
    await fs.rm(videoTmpDir, { recursive: true, force: true });
    await fs.mkdir(videoTmpDir, { recursive: true });

    const videoContext = await browser.newContext({
      viewport: DESKTOP_VIEWPORT,
      deviceScaleFactor: 1,
      userAgent: USER_AGENT_DESKTOP,
      recordVideo: {
        dir: videoTmpDir,
        size: DESKTOP_VIEWPORT,
      },
    });

    let rawVideoPath: string | null = null;
    let trimSeconds = 0;

    try {
      const startedAt = Date.now();
      const videoPage = await videoContext.newPage();
      await videoPage.goto(url, { waitUntil: "domcontentloaded", timeout: timeoutMs });
      await waitForPageReady(videoPage, timeoutMs);
      await dismissOverlaysAndCookies(videoPage);
      await videoPage.evaluate(() => window.scrollTo(0, 0));
      await videoPage.waitForTimeout(200);

      // Trim everything prior to the settled hero frame so video opens clean
      trimSeconds = Math.max(0, (Date.now() - startedAt) / 1000);
      await performSmoothScroll(videoPage);

      const video = videoPage.video();
      await videoContext.close();
      if (video) {
        rawVideoPath = await video.path();
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn(`  ! Video recording warning: ${message}`);
      await videoContext.close().catch(() => {});
    }

    if (rawVideoPath) {
      try {
        const outMp4 = path.join(stagingDir, "scroll.mp4");
        const outWebm = path.join(stagingDir, "scroll.webm");
        await transcodeRecording(rawVideoPath, trimSeconds, outMp4, outWebm);

        const [mp4Stat, webmStat] = await Promise.all([fs.stat(outMp4), fs.stat(outWebm)]);
        if (mp4Stat.size > 10_000 && webmStat.size > 10_000) {
          hasVideo = true;
          console.log(
            `  ✓ Scroll recording encoded (MP4 ${(mp4Stat.size / 1024).toFixed(0)} KB, WebM ${(webmStat.size / 1024).toFixed(0)} KB)`
          );
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.warn(`  ! Video transcoding failed: ${message}`);
      }
    }

    await fs.rm(videoTmpDir, { recursive: true, force: true });
  }

  // Promote validated staging captures into /public/previews/<slug>/
  await fs.rm(projectDir, { recursive: true, force: true });
  await fs.mkdir(projectDir, { recursive: true });
  const files = await fs.readdir(stagingDir);
  for (const file of files) {
    await fs.rename(path.join(stagingDir, file), path.join(projectDir, file));
  }
  await fs.rm(stagingDir, { recursive: true, force: true });

  const prefix = `/previews/${project.slug}`;
  const assets: ProjectPreviewAssets = {
    desktop: `${prefix}/desktop.webp`,
    desktopFull: `${prefix}/desktop-full.webp`,
    mobile: files.includes("mobile.webp") ? `${prefix}/mobile.webp` : undefined,
    mobileFull: files.includes("mobile-full.webp") ? `${prefix}/mobile-full.webp` : undefined,
    poster: `${prefix}/poster.webp`,
    videoMp4: hasVideo ? `${prefix}/scroll.mp4` : undefined,
    videoWebm: hasVideo ? `${prefix}/scroll.webm` : undefined,
    embedAllowed,
    capturedAt: new Date().toISOString(),
  };

  return {
    report: {
      slug: project.slug,
      url,
      status: "ok",
      embedAllowed,
    },
    assets,
  };
}

async function main() {
  const { flagshipOnly, slugArg, noVideo } = parseArgs();

  const targets = PROJECTS.filter((project) => {
    if (project.kind !== "live" || !project.url) return false;
    if (slugArg) return project.slug === slugArg;
    if (flagshipOnly) return Boolean(project.flagship);
    return true;
  });

  if (targets.length === 0) {
    console.error("No matching live projects found to capture.");
    process.exit(1);
  }

  await fs.mkdir(PREVIEWS_DIR, { recursive: true });
  await fs.mkdir(TMP_VIDEO_DIR, { recursive: true });

  // Load existing manifest so partial runs (--flagship or --slug) preserve other captures
  let manifest: Record<string, ProjectPreviewAssets> = {};
  try {
    const raw = await fs.readFile(MANIFEST_PATH, "utf8");
    manifest = JSON.parse(raw) as Record<string, ProjectPreviewAssets>;
  } catch {
    manifest = {};
  }

  console.log(
    `Starting Dusk Signal capture for ${targets.length} project(s)${flagshipOnly ? " [flagship]" : ""}${noVideo ? " [no-video]" : ""}…`
  );

  const browser = await chromium.launch({
    headless: true,
    args: ["--disable-blink-features=AutomationControlled"],
  });

  const reports: CaptureReportItem[] = [];

  try {
    for (const project of targets) {
      const { report, assets } = await captureProject(browser, project, { noVideo });
      reports.push(report);

      if (report.status === "ok" && assets) {
        manifest[project.slug] = assets;
      } else {
        // Never keep a stale or broken capture reference
        delete manifest[project.slug];
        await fs.rm(path.join(PREVIEWS_DIR, project.slug), {
          recursive: true,
          force: true,
        });
      }
    }
  } finally {
    await browser.close();
    await fs.rm(TMP_VIDEO_DIR, { recursive: true, force: true });
  }

  await fs.writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  console.log("\n══════════════════════════════════════════════════");
  console.log("Capture Summary");
  console.log("══════════════════════════════════════════════════");
  for (const item of reports) {
    if (item.status === "ok") {
      console.log(
        `  ✓ ${item.slug.padEnd(24)} OK       (iframe: ${item.embedAllowed ? "allowed" : "blocked"})`
      );
    } else {
      console.log(
        `  ✗ ${item.slug.padEnd(24)} ${item.status.toUpperCase().padEnd(8)} — ${item.reason}`
      );
    }
  }
  console.log("══════════════════════════════════════════════════\n");

  const failed = reports.filter((r) => r.status !== "ok");
  if (failed.length > 0) {
    console.warn(
      `Warning: ${failed.length} target(s) could not be captured cleanly. Inspect the log above before committing.`
    );
  }
}

main().catch((err) => {
  console.error("Fatal capture script error:", err);
  process.exit(1);
});
