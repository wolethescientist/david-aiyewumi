# David Aiyewumi — Full-Stack & Mobile Engineering Portfolio

Light split-flap design: the name and project codes flip in like a mechanical display board. Built with Next.js 16 (App Router), strict TypeScript, Tailwind CSS v4, **Archivo** (display, condensed via `wdth`), **Instrument Sans** (body) and **JetBrains Mono** (board data), plus Playwright-captured real-site previews.

Design tokens live at the top of `src/app/globals.css`: paper `#FFFFFF`, ink `#0D0E10`, signal yellow `#FFC700`, runway blue `#1A4DFF`, go green `#0E9F60`. The split-flap hero is `src/components/split-flap.tsx`; change the rotating "Building software for" phrases (16 chars max) in `src/components/hero.tsx`. Each project's three-letter board code is the `code` field in `src/data/projects.ts`.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production checks

```bash
npm run typecheck
npm run build
```

## Updating your CV

`/public/David-Aiyewumi-CV-Frontend.pdf` is currently populated with your CV (`David-Aiyewumi-CV12.pdf`). Replace that file anytime to update what the **Download CV** buttons serve.

## Your photo

Save a portrait as `public/david.jpg` (or `.png` / `.webp`). It appears on the boarding pass automatically at the next build; until then the pass shows a "DA" tile. A roughly 4:5 crop works best.

## Testimonials

Edit `TESTIMONIALS` at the bottom of `src/data/site.ts`. The first quote is the large headline card. Add `name` and `role` (e.g. `"Product lead, Hikey"`) to show attribution; without them a quote shows "Client feedback".

## Case studies

The five in-depth case studies live in `src/data/case-studies.ts` and render at `/work/<slug>`. Each has a brief, scope, a step-by-step journey, an architecture diagram, engineering notes and a gallery. Keep every claim verifiable: the content was written only from the CV, `projects.ts` and the live sites.

## GitHub activity

`src/lib/github.ts` reads public push events (no token needed) and refreshes at most hourly. Only timestamps are used; repo names are never shown, because public events can include client work.

## Adding a new project

All projects live in one typed file: [`src/data/projects.ts`](./src/data/projects.ts).

1. Add one `Project` object to `RAW_PROJECTS` in `src/data/projects.ts`:
   ```ts
   {
     slug: "my-project",
     code: "MYP",
     title: "My Project",
     domain: "myproject.com",
     url: "https://myproject.com",
     kind: "live",
     categories: ["Full stack", "Frontend"],
     whatItIs: "Two-line factual description of the product.",
     whatIBuilt: "One-line summary of what you built.",
     stack: ["Next.js", "TypeScript", "PostgreSQL"],
   }
   ```
2. Capture its real desktop, mobile, and smooth scroll-video previews:
   ```bash
   npm run capture -- --slug=my-project
   ```

## Re-running the Playwright preview capture script

`scripts/capture.ts` launches headless Chromium via Playwright and uses bundled `ffmpeg-static` + `sharp` to capture real screenshots and recordings with zero fabricated screens:

- **Desktop above-the-fold**: `1440×900` (`desktop.webp`) + full-page (`desktop-full.webp`)
- **Mobile above-the-fold**: `390×844` @ 2x (`mobile.webp`) + full-page (`mobile-full.webp`)
- **Desktop scroll recording**: ~6–7s smooth scroll loop encoded to both H.264 (`scroll.mp4`) and VP9 (`scroll.webm`) with `poster.webp`
- **Iframe header verification**: Inspects `X-Frame-Options` and CSP `frame-ancestors`; sets `embedAllowed` so the UI only displays **Try it live** when embedding is permitted (never renders a blank iframe)
- **Safety checks**: Waits for network idle, web fonts, and images; dismisses cookie banners; skips auth-gated redirects; rejects error/challenge screens and removes broken partial captures

### Commands

```bash
# Capture only the 5 flagship projects
npm run capture:flagship

# Capture a single project by slug
npm run capture -- --slug=liftby4west

# Capture all live projects in src/data/projects.ts
npm run capture

# Skip video encoding for quick screenshot refreshes
npm run capture -- --flagship --no-video
```

All generated files are saved under `public/previews/<slug>/` and indexed automatically in `src/data/preview-manifest.json`, which `src/data/projects.ts` merges into every project entry.
