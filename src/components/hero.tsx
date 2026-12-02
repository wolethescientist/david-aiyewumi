import { SITE_CONFIG } from "@/data/site";
import { SplitFlap, RotatingFlap } from "./split-flap";
import { LocalTime } from "./local-time";
import { ArrowDown, ArrowUpRight } from "./icons";
import { RelativeTime } from "./relative-time";
import type { GitHubActivity } from "@/lib/github";

/** Kinds of systems shipped to production. Max 16 characters each. */
const DESTINATIONS = [
  "WEB PLATFORMS",
  "MOBILE APPS",
  "APIS & BACKENDS",
  "AI & RAG SYSTEMS",
  "MARKETPLACES",
  "PAYMENTS",
  "ERP & CRM",
  "REAL-TIME APPS",
  "AI QA AGENTS",
  "ANYTHING ELSE",
];

const FACTS = [
  { label: "Based in", value: "Abuja, Nigeria", sub: "WAT, UTC+1" },
  { label: "Shipping since", value: "2023", sub: "3+ years in production" },
  { label: "Building", value: "Testis Dev", sub: "My startup · testis.dev" },
  { label: "Looking for", value: "Remote, worldwide", sub: "Open to new roles" },
];

export function Hero({ github }: { github: GitHubActivity | null }) {
  return (
    <section id="top" className="relative pb-14 pt-4 sm:pb-20 sm:pt-6">
      <div className="wrap">
        {/* Board header */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-line pb-4">
          <p className="label !text-ink">
            Portfolio <span className="text-dim">·</span> Abuja, Nigeria
          </p>
          <p className="label">
            Local time <span className="text-ink"><LocalTime /></span> WAT
          </p>
          {github?.lastPushAt ? (
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="label link-underline hover:!text-ink"
            >
              Last pushed code{" "}
              <span className="text-ink">
                <RelativeTime iso={github.lastPushAt} />
              </span>
            </a>
          ) : null}
          <p className="status status--live">Open to remote roles</p>
        </div>

        {/* Name */}
        <h1 className="hero-name mt-8 sm:mt-10">
          <span className="sr-only">
            {SITE_CONFIG.name}, {SITE_CONFIG.role}
          </span>
          <SplitFlap text="David Aiyewumi" startDelay={250} stagger={55} steps={9} />
        </h1>

        {/* Route line */}
        <div className="mt-6 flex flex-col gap-3 sm:mt-8 md:flex-row md:items-center md:gap-6">
          <p className="label shrink-0 md:w-[90px]">
            I build
          </p>
          <div className="hero-route min-w-0 flex-1 md:max-w-[780px]">
            <RotatingFlap phrases={DESTINATIONS} length={16} startDelay={1500} />
          </div>
        </div>

        {/* Intro + actions */}
        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-[clamp(24px,2.6vw,36px)] leading-[1.2] tracking-[-0.01em] text-ink-soft [text-wrap:pretty]">
              I&rsquo;m David, <span className="text-dim">Wole to most.</span>{" "}
              <span className="text-ink">
                A full-stack and mobile engineer
              </span>{" "}
              who builds whatever the job needs: web platforms, iOS and Android
              apps, and the APIs, payments and AI underneath them. Startups,
              businesses, governments. If it runs on software, I can build it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="btn btn--accent">
                See the work
                <ArrowDown />
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="btn btn--ghost">
                {SITE_CONFIG.email}
                <ArrowUpRight />
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-px self-end overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {FACTS.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-4 bg-white px-5 py-4">
                <dt className="label">{fact.label}</dt>
                <dd className="text-right">
                  <span className="block font-semibold">{fact.value}</span>
                  <span className="block font-mono text-[12px] text-dim">{fact.sub}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
