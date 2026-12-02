"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { ArrowUpRight, Plus } from "./icons";
import { FlapOnView } from "./split-flap";

const STATUS_LABEL: Record<Project["kind"], string> = {
  live: "Live",
  private: "Private",
  archived: "Archived",
};

export function ProjectsBoard({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<Project | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const onMove = useCallback((e: React.PointerEvent) => {
    const el = previewRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 110}px, 0)`;
  }, []);

  const liveCount = projects.filter((p) => p.kind === "live").length;

  return (
    <section id="projects" className="bg-apron py-14 sm:py-20">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label mb-5">
              {liveCount} live · {projects.length - liveCount} private &amp; archived
            </p>
            <h2 className="section-title">
              More
              <br />
              projects
            </h2>
          </div>
          <p className="lede lg:col-span-4">
            Everything else I&rsquo;ve shipped. Open any row for what I built.
            Private systems are listed with their architecture, since I
            can&rsquo;t show their screens.
          </p>
        </div>

        <div
          className="mt-10 overflow-hidden rounded-[22px] border border-line bg-white"
          onPointerMove={onMove}
          onPointerLeave={() => setHovered(null)}
        >
          {/* Header */}
          <div className="board-row h-12 bg-accent" aria-hidden="true">
            <span className="label !text-accent-ink">Code</span>
            <span className="label !text-accent-ink">Project</span>
            <span className="label col-via !text-accent-ink">Built with</span>
            <span className="label col-gate !text-accent-ink">Link</span>
            <span className="label !text-accent-ink">Status</span>
            <span />
          </div>

          <ul>
            {projects.map((project) => {
              const isOpen = open === project.slug;
              const panelId = `board-panel-${project.slug}`;
              return (
                <li
                  key={project.slug}
                  className="board-item border-t border-line"
                  data-open={isOpen}
                >
                  <button
                    type="button"
                    className="board-trigger board-row"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : project.slug)}
                    onPointerEnter={() =>
                      setHovered(project.preview?.desktop ? project : null)
                    }
                  >
                    <FlapOnView text={project.code} tile="17px" stagger={70} steps={5} />
                    <span className="min-w-0">
                      <span className="block truncate text-[17px] font-semibold sm:text-[19px]">
                        {project.title}
                      </span>
                      <span className="block truncate font-mono text-[12px] text-dim">
                        {project.categories.join(" · ")}
                      </span>
                    </span>
                    <span className="col-via truncate font-mono text-[13px] text-ink-soft">
                      {project.stack.slice(0, 3).join(" · ")}
                    </span>
                    <span className="col-gate truncate font-mono text-[13px] text-ink-soft">
                      {project.domain ?? "On request"}
                    </span>
                    <span className={`status status--${project.kind}`}>
                      {STATUS_LABEL[project.kind]}
                    </span>
                    <Plus className="board-chevron h-5 w-5 justify-self-end" />
                  </button>

                  <div id={panelId} className="board-panel" role="region" aria-label={project.title}>
                    <div className="overflow-hidden">
                      <div className="grid gap-8 px-5 pb-8 pt-2 sm:px-[116px] lg:grid-cols-2 lg:gap-12">
                        <div>
                          <p className="text-ink-soft">{project.whatItIs}</p>
                          {project.whatIBuilt ? (
                            <div className="mt-5 border-l-[3px] border-accent pl-4">
                              <p className="label mb-1.5 !text-ink">What I built</p>
                              <p className="text-[16px] text-ink-soft">{project.whatIBuilt}</p>
                            </div>
                          ) : null}
                        </div>
                        <div className="flex flex-col gap-6">
                          {project.architectureFlow ? (
                            <RouteMap stops={project.architectureFlow} />
                          ) : null}
                          <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
                            {project.stack.map((t) => (
                              <li key={t} className="chip">
                                {t}
                              </li>
                            ))}
                          </ul>
                          {project.url ? (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn--ink self-start"
                            >
                              Visit {project.domain}
                              <ArrowUpRight />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Cursor-follow preview (pointer devices only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden [@media(hover:hover)_and_(min-width:1024px)]:block"
      >
        <div
          className={`w-[320px] overflow-hidden rounded-xl border border-line bg-white shadow-[0_30px_60px_-24px_rgb(13_14_16/0.45)] transition-[opacity,transform] duration-300 ${
            hovered && !open ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
        >
          {hovered?.preview?.desktop ? (
            <div className="relative aspect-[16/10]">
              <Image
                src={hovered.preview.desktop}
                alt=""
                fill
                sizes="320px"
                className="object-cover object-top"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Architecture drawn as a route: each system a stop. */
function RouteMap({ stops }: { stops: string[] }) {
  return (
    <div>
      <p className="label mb-3 !text-ink">Architecture</p>
      <ol className="relative flex flex-col gap-3 pl-6">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[5px] top-2 w-0 border-l-2 border-dashed border-ink/25"
        />
        {stops.map((stop, i) => (
          <li key={stop} className="relative font-mono text-[13px] text-ink">
            <span
              aria-hidden="true"
              className={`absolute -left-6 top-[3px] h-3 w-3 rounded-full border-2 border-ink ${
                i === 0 || i === stops.length - 1 ? "bg-accent" : "bg-white"
              }`}
            />
            {stop.replace("->", "→")}
          </li>
        ))}
      </ol>
    </div>
  );
}
