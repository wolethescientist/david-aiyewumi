import Image from "next/image";
import Link from "next/link";
import type { CaseStudy, CaseStudyStep, FlowLane, FlowNode } from "@/data/case-studies";
import type { Project } from "@/data/projects";
import { Reveal } from "./reveal";
import { ScrollVideo } from "./scroll-video";
import { SplitFlap, FlapOnView } from "./split-flap";
import { ArrowUpRight, Lock } from "./icons";
import { InlineCode } from "./inline-code";

interface CaseStudyViewProps {
  study: CaseStudy;
  project: Project;
  index: number;
  total: number;
  next: { study: CaseStudy; project: Project };
}

export function CaseStudyView({ study, project, index, total, next }: CaseStudyViewProps) {
  const p = project.preview;

  return (
    <article>
      {/* Header */}
      <header className="wrap pb-10 pt-6 sm:pb-14 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <Link href="/#work" className="label link-underline !text-ink">
            ← All work
          </Link>
          <p className="label">
            Case study {index + 1} of {total} · {study.sector}
          </p>
        </div>

        <div className="mt-10 sm:mt-12">
          <SplitFlap text={project.code} tone="signal" tile="clamp(34px, 5vw, 56px)" startDelay={150} stagger={110} steps={8} />
        </div>
        <h1 className="display mt-6 text-[clamp(52px,9vw,148px)] uppercase leading-[0.86]">
          {project.title}
        </h1>
        <p className="lede mt-6 max-w-[820px] !text-[clamp(20px,1.9vw,26px)]">{study.tagline}</p>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          <Meta label="Role">{study.role}</Meta>
          <Meta label="Platforms">{study.platforms.join(", ")}</Meta>
          <Meta label="Sector">{study.sector}</Meta>
          <Meta label="Status">
            <span className="status status--live">Live</span>
            {project.domain ? (
              <span className="mt-1 block truncate font-mono text-[12px] text-dim">{project.domain}</span>
            ) : null}
          </Meta>
        </dl>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.url ? (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn--accent">
              Visit {project.domain}
              <ArrowUpRight />
            </a>
          ) : null}
          {project.storeLinks?.appStore ? (
            <a href={project.storeLinks.appStore} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              App Store <ArrowUpRight />
            </a>
          ) : null}
          {project.storeLinks?.googlePlay ? (
            <a href={project.storeLinks.googlePlay} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              Google Play <ArrowUpRight />
            </a>
          ) : null}
        </div>
      </header>

      {/* Hero media */}
      <div className="wrap">
        <Reveal className="relative">
          <div className="browser">
            <div className="browser-bar">
              <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono text-[12px] text-ink-soft shadow-[0_0_0_1px_var(--color-line)]">
                <Lock className="h-3 w-3 text-go" />
                {project.domain}
              </span>
            </div>
            <div className="relative aspect-[16/9] bg-apron">
              {p?.videoMp4 || p?.videoWebm ? (
                <ScrollVideo
                  mp4={p.videoMp4}
                  webm={p.videoWebm}
                  image={p.desktop ?? p.poster}
                  label={`${project.title} homepage`}
                  sizes="100vw"
                />
              ) : p?.desktop ? (
                <Image src={p.desktop} alt={`${project.title} homepage`} fill sizes="100vw" className="object-cover object-top" />
              ) : null}
            </div>
          </div>
          {p?.mobile ? (
            <div className="phone absolute -bottom-10 right-4 hidden w-[170px] sm:block lg:right-10 lg:w-[210px]">
              <div className="phone-screen">
                <Image src={p.mobile} alt={`${project.title} on mobile`} fill sizes="210px" className="object-cover object-top" />
              </div>
            </div>
          ) : null}
        </Reveal>
      </div>

      {/* The brief */}
      <Section label="The brief" title="Why it exists">
        <div className="space-y-5">
          {study.brief.map((para) => (
            <p key={para} className="text-[clamp(19px,1.6vw,23px)] leading-[1.5] text-ink-soft">
              {para}
            </p>
          ))}
        </div>
      </Section>

      {/* Scope */}
      <Section label="Scope" title="What I built">
        <div className="grid gap-4 sm:grid-cols-2">
          {study.scope.map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <div className="h-full rounded-2xl border border-line bg-white p-6 sm:p-7">
                <h3 className="display text-[26px] uppercase">{item.title}</h3>
                <p className="mt-3 text-[16px] text-ink-soft">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Journey */}
      {study.journey ? (
        <Section label="The journey" title={study.journey.title}>
          <p className="lede max-w-[720px]">{study.journey.intro}</p>
          <Journey steps={study.journey.steps} />
        </Section>
      ) : null}

      {/* How it works: state flow + short notes */}
      {study.howItWorks ? (
        <Section label="How it works" title={study.howItWorks.title}>
          <p className="lede max-w-[720px]">{study.howItWorks.intro}</p>
          <StateFlow lanes={study.howItWorks.flow} />
          <div className="mt-10 divide-y divide-line border-y border-line">
            {study.howItWorks.parts.map((part, i) => (
              <Reveal key={part.title} delay={i * 70}>
                <div className="grid gap-3 py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8">
                  <h3 className="display text-[clamp(26px,2.4vw,34px)] uppercase">{part.title}</h3>
                  <p className="text-[17px] text-ink-soft">
                    <InlineCode text={part.body} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      ) : null}

      {/* Architecture */}
      <Section label="Architecture" title="How it fits together">
        <Architecture layers={study.architecture} />
      </Section>

      {/* Decisions */}
      {study.decisions?.length ? (
        <Section label="Engineering notes" title="Decisions that mattered">
          <div className="divide-y divide-line border-y border-line">
            {study.decisions.map((d) => (
              <Reveal key={d.title}>
                <div className="grid gap-3 py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8">
                  <h3 className="display text-[clamp(26px,2.4vw,34px)] uppercase">{d.title}</h3>
                  <p className="text-[17px] text-ink-soft">
                    <InlineCode text={d.body} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      ) : null}

      {/* Gallery */}
      {study.gallery.length > 0 ? (
        <Section label="Screens" title="In the product">
          <Gallery items={study.gallery} title={project.title} />
        </Section>
      ) : null}

      {/* Stack */}
      <Section label="Stack" title="Built with">
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <li key={t} className="chip !h-9 !px-3.5 !text-[13px]">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      {/* Next */}
      <div className="wrap pb-14 pt-6 sm:pb-20">
        <Link
          href={`/work/${next.study.slug}`}
          className="group block overflow-hidden rounded-[28px] bg-accent p-7 text-accent-ink sm:p-10"
        >
          <p className="label !text-accent-ink/80">Next case study</p>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <FlapOnView text={next.project.code} tile="30px" stagger={90} label={`Code ${next.project.code}`} />
              <p className="display mt-4 text-[clamp(44px,7vw,104px)] uppercase leading-[0.88]">
                {next.project.title}
              </p>
            </div>
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-ink text-accent transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-7 w-7" />
            </span>
          </div>
        </Link>
      </div>
    </article>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-white px-5 py-4">
      <dt className="label">{label}</dt>
      <dd className="mt-1.5 font-semibold leading-snug">{children}</dd>
    </div>
  );
}

function Section({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <section className="defer-render wrap pt-16 sm:pt-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <p className="label">{label}</p>
          <h2 className="display mt-3 text-[clamp(36px,4vw,60px)] uppercase">{title}</h2>
        </Reveal>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

/** The product journey drawn as a route: each step a stop on one line. */
function Journey({ steps }: { steps: CaseStudyStep[] }) {
  return (
    <ol className="relative mt-10 grid gap-8 sm:grid-cols-2 xl:flex xl:gap-0">
      {steps.map((step, i) => (
        <Reveal as="li" key={step.label} delay={i * 90} className="relative xl:flex-1 xl:pr-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[14px] font-semibold text-white">
              {i + 1}
            </span>
            {i < steps.length - 1 ? (
              <span aria-hidden="true" className="hidden h-0 flex-1 border-t-2 border-dashed border-ink/25 xl:block" />
            ) : null}
          </div>
          <h3 className="mt-4 font-semibold text-[19px]">{step.label}</h3>
          <p className="mt-1.5 text-[15px] text-ink-soft">
            <InlineCode text={step.detail} />
          </p>
        </Reveal>
      ))}
    </ol>
  );
}

/** Layers from clients (left) to data and services (right), joined by arrows. */
function Architecture({ layers }: { layers: CaseStudy["architecture"] }) {
  return (
    <Reveal>
      <div className="rounded-[24px] bg-apron p-4 sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
          {layers.map((layer, i) => (
            <div key={layer.label} className="flex flex-col lg:flex-1 lg:flex-row">
              <div className="flex-1 rounded-2xl border border-line bg-white p-4">
                <p className="label !text-accent">{layer.label}</p>
                <ul className="mt-3 space-y-2">
                  {layer.nodes.map((node) => (
                    <li
                      key={node}
                      className="rounded-lg border border-line bg-paper px-3 py-2 font-mono text-[12.5px] leading-snug text-ink"
                    >
                      {node}
                    </li>
                  ))}
                </ul>
              </div>
              {i < layers.length - 1 ? (
                <FlowArrow />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

/** Right-pointing arrow on wide screens, downward when stacked. */
function FlowArrow() {
  return (
    <span aria-hidden="true" className="flex items-center justify-center py-1 text-ink/40 lg:px-2 lg:py-0">
      <svg viewBox="0 0 24 24" className="h-5 w-5 rotate-90 lg:rotate-0" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

const TONE_DOT: Record<NonNullable<FlowNode["tone"]> | "default", string> = {
  start: "bg-accent border-accent",
  go: "bg-go border-go",
  stop: "bg-ink border-ink",
  default: "bg-white border-ink",
};

function FlowNodes({ nodes, dashed = false }: { nodes: FlowNode[]; dashed?: boolean }) {
  return (
    <ol className="flex flex-col lg:flex-row lg:items-stretch">
      {nodes.map((node, i) => (
        <li key={node.label} className="flex flex-col lg:flex-1 lg:flex-row">
          <div
            className={`flex-1 rounded-xl border bg-white px-3.5 py-3 ${
              dashed ? "border-dashed border-ink/30" : "border-line"
            }`}
          >
            <p className="flex items-center gap-2 font-mono text-[12.5px] font-semibold leading-snug text-ink">
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-full border-2 ${TONE_DOT[node.tone ?? "default"]}`}
              />
              {node.label}
            </p>
            {node.note ? <p className="mt-1 text-[13px] leading-snug text-dim">{node.note}</p> : null}
          </div>
          {i < nodes.length - 1 ? <FlowArrow /> : null}
        </li>
      ))}
    </ol>
  );
}

/** A state flow: each lane a row of states joined by arrows, with an optional failure branch. */
function StateFlow({ lanes }: { lanes: FlowLane[] }) {
  return (
    <div className="mt-10 space-y-3 rounded-[24px] bg-apron p-4 sm:p-6">
      {lanes.map((lane, i) => (
        <Reveal key={lane.label} delay={i * 90}>
          <div className="rounded-2xl border border-line bg-paper p-4">
            <p className="label mb-3 !text-accent">{lane.label}</p>
            <FlowNodes nodes={lane.nodes} />
            {lane.branch ? (
              <div className="mt-3 border-t border-dashed border-line pt-3">
                <p className="label mb-3 flex items-center gap-1.5">
                  <span aria-hidden="true">↳</span>
                  {lane.branch.label}
                </p>
                <FlowNodes nodes={lane.branch.nodes} dashed />
              </div>
            ) : null}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function Gallery({ items, title }: { items: CaseStudy["gallery"]; title: string }) {
  const phones = items.filter((g) => g.kind === "mobile");
  const desktops = items.filter((g) => g.kind === "desktop");

  // A single phone screen sits beside the desktop screens in one panel,
  // so it doesn't float alone in a wide strip.
  const single = phones.length === 1 ? phones[0] : null;
  if (single) {
    return (
      <div className="grid items-start gap-5 rounded-[24px] bg-accent p-5 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)] sm:p-8">
        <figure className="mx-auto w-[200px] sm:mx-0">
          <div className="phone">
            <div className="phone-screen">
              <Image src={single.src} alt={`${title}: ${single.alt}`} fill sizes="200px" className="object-cover object-top" />
            </div>
          </div>
          <figcaption className="mt-3 text-[13px] font-medium text-accent-ink/85">{single.alt}</figcaption>
        </figure>
        <div className="grid gap-5">
          {desktops.map((g) => (
            <figure key={g.src} className="browser !border-0">
              <div className="relative aspect-[16/10]">
                <Image src={g.src} alt={`${title}: ${g.alt}`} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-top" />
              </div>
              <figcaption className="border-t border-line px-4 py-3 text-[13px] text-dim">{g.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {phones.length > 0 ? (
        <div className="rounded-[24px] bg-accent px-5 pb-0 pt-8 sm:px-8">
          <div className="flex gap-4 overflow-x-auto pb-8 [scrollbar-width:thin] sm:gap-5">
            {phones.map((g) => (
              <div key={g.src} className="w-[150px] shrink-0 sm:w-[180px]">
                <div className="phone">
                  <div className="phone-screen">
                    <Image src={g.src} alt={`${title}: ${g.alt}`} fill sizes="180px" className="object-cover object-top" />
                  </div>
                </div>
                <p className="mt-3 text-[13px] font-medium text-accent-ink/85">{g.alt}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      <div className="grid gap-5 md:grid-cols-2">
      {desktops.map((g) => (
        <figure key={g.src} className="browser">
          <div className="relative aspect-[16/10]">
            <Image src={g.src} alt={`${title}: ${g.alt}`} fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover object-top" />
          </div>
          <figcaption className="border-t border-line px-4 py-3 text-[13px] text-dim">{g.alt}</figcaption>
        </figure>
      ))}
      </div>
    </div>
  );
}
