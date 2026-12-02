import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "./reveal";
import Image from "next/image";
import { ArrowUpRight, Download } from "./icons";
import { ActivityBars } from "./activity-bars";
import { RelativeTime } from "./relative-time";
import type { GitHubActivity } from "@/lib/github";

/** Deterministic barcode bars derived from the email, so it never changes between renders. */
function barcode(seed: string) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (let i = 0; x < 300; i++) {
    const code = seed.charCodeAt(i % seed.length) + i * 7;
    const w = (code % 3) + 1;
    const gap = ((code >> 2) % 3) + 1.5;
    bars.push({ x, w });
    x += w + gap;
  }
  return bars;
}

const CONTACT_LINKS = [
  { label: "LinkedIn", href: SITE_CONFIG.linkedin, value: "in/david-aiyewumi" },
  { label: "GitHub", href: SITE_CONFIG.github, value: "wolethescientist" },
  { label: "WhatsApp", href: SITE_CONFIG.whatsapp, value: SITE_CONFIG.phoneDisplay },
];

interface ContactCardProps {
  /** Public path of David's photo, or null to show the initials tile. */
  photo: string | null;
  github: GitHubActivity | null;
}

export function ContactCard({ photo, github }: ContactCardProps) {
  const bars = barcode(SITE_CONFIG.email);

  return (
    <section id="contact" className="defer-render bg-apron py-14 sm:py-20">
      <div className="wrap">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label mb-5">Contact</p>
            <h2 className="section-title">
              Let&rsquo;s
              <br />
              talk
            </h2>
          </div>
          <p className="lede lg:col-span-4">
            Hiring for a remote team, or need someone to build the whole
            thing, web, mobile and backend? Email is the fastest way to reach
            me.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <div className="pass">
            {/* Main ticket */}
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="sign text-[18px]">CONTACT</span>
                <span className="status status--live">Open to remote roles</span>
              </div>

              <div className="mt-10 grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8">
                <div>
                  <p className="label">Based in</p>
                  <p className="display mt-2 text-[clamp(44px,8vw,112px)]">Abuja</p>
                  <p className="mt-1 text-[15px] text-ink-soft">Abuja, Nigeria</p>
                </div>
                <div className="flex flex-col items-center gap-2 text-ink">
                  <span className="hidden h-px w-24 border-t-2 border-dashed border-ink/30 sm:block md:w-40" />
                  <ArrowUpRight className="h-7 w-7 rotate-45 sm:h-9 sm:w-9" />
                </div>
                <div className="text-right">
                  <p className="label">Works with</p>
                  <p className="display mt-2 text-[clamp(44px,8vw,112px)]">Anyone</p>
                  <p className="mt-1 text-[15px] text-ink-soft">Your team, remote</p>
                </div>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 md:grid-cols-4">
                <div>
                  <dt className="label">Core stack</dt>
                  <dd className="mt-1.5 font-semibold">TypeScript &amp; Python</dd>
                </div>
                <div>
                  <dt className="label">Role</dt>
                  <dd className="mt-1.5 font-semibold">Full-stack &amp; mobile</dd>
                </div>
                <div>
                  <dt className="label">Experience</dt>
                  <dd className="mt-1.5 font-semibold">{SITE_CONFIG.experienceYears}</dd>
                </div>
                <div>
                  <dt className="label">Time zone</dt>
                  <dd className="mt-1.5 font-semibold">WAT · UTC+1</dd>
                </div>
              </dl>

              <div className="mt-10 flex flex-wrap gap-3">
                <a href={`mailto:${SITE_CONFIG.email}`} className="btn btn--accent">
                  <span className="sm:hidden">Email me</span>
                  <span className="hidden sm:inline">Email {SITE_CONFIG.email}</span>
                  <ArrowUpRight />
                </a>
                <a href={SITE_CONFIG.cvPath} download className="btn btn--ink">
                  <Download />
                  Download CV
                </a>
              </div>
            </div>

            {/* Stub */}
            <div className="pass-stub flex flex-col p-6 sm:p-10">
              <div className="flex items-center gap-4">
                <div className="relative h-[92px] w-[76px] shrink-0 overflow-hidden rounded-xl bg-accent shadow-[0_0_0_1px_var(--color-line)]">
                  {photo ? (
                    <Image src={photo} alt={SITE_CONFIG.name} fill sizes="76px" className="object-cover" />
                  ) : (
                    <span className="display flex h-full w-full items-center justify-center text-[30px] text-accent-ink">
                      DA
                    </span>
                  )}
                </div>
                <div>
                  <p className="label">Get in touch</p>
                  <p className="mt-1 font-semibold leading-tight">{SITE_CONFIG.name}</p>
                  <p className="font-mono text-[12px] text-dim">&ldquo;{SITE_CONFIG.nickname}&rdquo;</p>
                </div>
              </div>

              <p className="label mt-8">Other channels</p>
              <ul className="mt-4 divide-y divide-line">
                {CONTACT_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span>
                        <span className="block font-semibold">{link.label}</span>
                        <span className="block font-mono text-[12px] text-dim">{link.value}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>

              {github ? (
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block rounded-xl border border-line p-4 transition-colors hover:border-ink/30"
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="label !text-ink">GitHub activity</span>
                    {github.lastPushAt ? (
                      <span className="font-mono text-[11px] text-dim">
                        <RelativeTime iso={github.lastPushAt} />
                      </span>
                    ) : null}
                  </span>
                  <ActivityBars weeks={github.weeks} className="mt-3" />
                </a>
              ) : null}

              <svg
                viewBox="0 0 300 56"
                className="mt-8 h-14 w-full shrink-0 text-ink"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {bars.map((b, i) => (
                  <rect key={i} x={b.x} y={0} width={b.w} height={56} fill="currentColor" />
                ))}
              </svg>
              <p className="mt-2 font-mono text-[11px] tracking-[0.2em] text-dim">
                DA · {new Date().getFullYear()}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-apron">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-8 text-[14px] text-dim">
        <p>
          © {new Date().getFullYear()} {SITE_CONFIG.name}. Designed and built in Abuja.
        </p>
        <a href="#main" className="link-underline text-ink">
          Back to top ↑
        </a>
        </div>
      </div>
    </footer>
  );
}
