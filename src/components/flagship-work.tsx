import Image from "next/image";
import type { Project } from "@/data/projects";
import { Reveal } from "./reveal";
import { ScrollVideo } from "./scroll-video";
import Link from "next/link";
import { ArrowUpRight, Lock } from "./icons";
import { FlapOnView } from "./split-flap";

export function FlagshipWork({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="defer-render border-t border-line pb-6 pt-14 sm:pt-20">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="label mb-5">{projects.length} products in production</p>
            <h2 className="section-title">
              Selected
              <br />
              work
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="lede">
              Products in production that people use every day. Each
              recording below is a real capture of the live site, not a mockup.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 sm:mt-12">
          {projects.map((project, i) => (
            <FlagshipCase key={project.slug} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlagshipCase({ project, flip }: { project: Project; flip: boolean }) {
  const p = project.preview;
  const hasVideo = Boolean(p?.videoMp4 || p?.videoWebm);

  return (
    <article
      id={`case-${project.slug}`}
      className="grid gap-10 border-t border-line py-10 sm:py-14 lg:grid-cols-12 lg:gap-10"
      aria-labelledby={`title-${project.slug}`}
    >
      {/* Media */}
      <Reveal className={`relative lg:col-span-8 ${flip ? "lg:order-2" : ""}`}>
        <div className="browser">
          <div className="browser-bar">
            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono text-[12px] text-ink-soft shadow-[0_0_0_1px_var(--color-line)]">
              <Lock className="h-3 w-3 text-go" />
              {project.domain}
            </span>
            <span className="ml-auto status status--live !text-[11px]">Live</span>
          </div>
          <div className="relative aspect-[16/10] bg-apron">
            {hasVideo ? (
              <ScrollVideo
                mp4={p?.videoMp4}
                webm={p?.videoWebm}
                image={p?.desktop ?? p?.poster}
                label={`${project.title} at ${project.domain}`}
              />
            ) : p?.desktop ? (
              <Image
                src={p.desktop}
                alt={`${project.title} homepage`}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover object-top"
              />
            ) : null}
          </div>
        </div>

        {p?.mobile ? (
          <div
            className={`phone absolute -bottom-8 hidden w-[150px] sm:block xl:w-[176px] ${
              flip ? "left-4 xl:left-6" : "right-4 xl:right-6"
            }`}
          >
            <div className="phone-screen">
              <Image
                src={p.mobile}
                alt={`${project.title} on mobile`}
                fill
                sizes="180px"
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : null}
      </Reveal>

      {/* Details */}
      <Reveal delay={120} className={`flex flex-col lg:col-span-4 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex items-center gap-3">
          <FlapOnView text={project.code} tone="signal" tile="26px" stagger={90} />
          {project.highlight ? (
            <span className="label leading-snug">{project.highlight}</span>
          ) : null}
        </div>

        <h3
          id={`title-${project.slug}`}
          className="display mt-6 text-[clamp(40px,4.4vw,64px)] uppercase"
        >
          <Link href={`/work/${project.slug}`} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>

        <p className="mt-5 text-ink-soft">{project.whatItIs}</p>

        {project.whatIBuilt ? (
          <div className="mt-6 border-l-[3px] border-accent pl-4">
            <p className="label mb-1.5 !text-ink">What I built</p>
            <p className="text-[16px] text-ink-soft">{project.whatIBuilt}</p>
          </div>
        ) : null}

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Built with">
          {project.stack.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-2 lg:mt-auto lg:pt-8">
          <Link href={`/work/${project.slug}`} className="btn btn--accent">
            Read the case study
            <ArrowUpRight />
          </Link>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              Visit site
              <ArrowUpRight />
            </a>
          ) : null}
        </div>
      </Reveal>
    </article>
  );
}
