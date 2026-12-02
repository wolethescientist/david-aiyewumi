import Link from "next/link";
import type { Project } from "@/data/projects";
import { Reveal } from "./reveal";
import { ScrollVideo } from "./scroll-video";
import { FlapOnView } from "./split-flap";
import { CopyCommand } from "./copy-command";
import { ArrowUpRight, Lock } from "./icons";

const CAPABILITIES = [
  { name: "Web apps", how: "Real Chromium via Playwright", state: "Free" },
  { name: "APIs", how: "From your OpenAPI file, per role", state: "Live" },
  { name: "CLIs", how: "Sandboxed, in a real terminal", state: "Live" },
  { name: "Mobile", how: "React Native first", state: "Next" },
];

/** David's own product, given its own band right after the hero. */
export function FounderSpotlight({ project }: { project: Project }) {
  const p = project.preview;

  return (
    <section id="startup" className="border-t border-line py-14 sm:py-20">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="label">
            My startup <span className="text-dim">·</span>{" "}
            <span className="text-ink">Founder &amp; lead engineer</span>
          </p>
          <p className="status status--live">Live at {project.domain}</p>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Story */}
          <Reveal className="flex min-w-0 flex-col lg:col-span-5">
            <FlapOnView text="Testis" tone="signal" tile="clamp(34px, 4.2vw, 54px)" stagger={110} steps={8} label="Testis Dev" />
            <h2 className="display mt-7 text-[clamp(40px,4.6vw,68px)] uppercase leading-[0.9]">
              AI QA that uses your app like a person.{" "}
              <span className="text-accent">And proves every bug.</span>
            </h2>
            <p className="mt-6 text-[17px] text-ink-soft">
              I&rsquo;m building Testis Dev, my own product. Give it what your
              app should do and it signs in, clicks, types, calls your API and
              runs your CLI, then reports every bug with the steps, the exact
              text on screen and a screenshot. No test scripts to write or
              maintain.
            </p>

            <ul className="mt-7 divide-y divide-line border-y border-line">
              {CAPABILITIES.map((c) => (
                <li key={c.name} className="flex items-baseline justify-between gap-4 py-3">
                  <span>
                    <span className="font-semibold">{c.name}</span>
                    <span className="ml-2 text-[14px] text-dim">{c.how}</span>
                  </span>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.08em] ${
                      c.state === "Next" ? "text-dim" : "text-go"
                    }`}
                  >
                    {c.state}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto lg:pt-8">
              <Link href={`/work/${project.slug}`} className="btn btn--accent">
                Read the case study
                <ArrowUpRight />
              </Link>
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                Visit {project.domain}
                <ArrowUpRight />
              </a>
            </div>
          </Reveal>

          {/* Product */}
          <Reveal delay={120} className="relative min-w-0 lg:col-span-7">
            <div className="browser">
              <div className="browser-bar">
                <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono text-[12px] text-ink-soft shadow-[0_0_0_1px_var(--color-line)]">
                  <Lock className="h-3 w-3 text-go" />
                  {project.domain}
                </span>
              </div>
              <div className="relative aspect-[16/10] bg-apron">
                {p?.videoMp4 || p?.videoWebm ? (
                  <ScrollVideo
                    mp4={p.videoMp4}
                    webm={p.videoWebm}
                    image={p.desktop ?? p.poster}
                    label="testis.dev homepage"
                  />
                ) : null}
              </div>
            </div>

            {/* Terminal: commands and output exactly as testis.dev documents them */}
            <div
              aria-label="Example Testis session"
              className="relative z-10 -mt-16 ml-4 mr-4 overflow-hidden rounded-2xl bg-ink font-mono text-[12.5px] leading-[1.75] text-white/90 shadow-[0_40px_60px_-30px_rgb(13_14_16/0.6)] sm:-mt-24 sm:ml-auto sm:mr-[-12px] sm:w-[420px]"
            >
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="ml-2 text-[11px] text-white/50">terminal</span>
              </div>
              <pre className="overflow-x-auto px-4 py-3">
                <span className="text-white/45">$ </span>testis test{"\n"}
                <span className="text-white/55">  Reading PRD.md and http://localhost:3000</span>{"\n"}
                <span className="text-white/55">  Plan: 3 areas, 14 things to check</span>{"\n"}
                <span className="text-white/45">$ </span>testis issue 1 --to github{"\n"}
                <span className="text-[#4ade80]">✓</span> Filed #128 in github
              </pre>
            </div>

            <div className="mt-6 max-w-[420px] sm:ml-auto sm:mr-[-12px]">
              <CopyCommand command="npm i -g @testisdev/cli" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
