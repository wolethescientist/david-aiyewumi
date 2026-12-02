import { TESTIMONIALS } from "@/data/site";
import { Reveal } from "./reveal";

/** Client feedback. The first quote is the headline; the rest follow in plain cards. */
export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  const [lead, ...rest] = TESTIMONIALS;

  return (
    <section id="feedback" className="defer-render py-14 sm:py-20">
      <div className="wrap">
        <Reveal>
          <p className="label mb-5">What clients said</p>
          <h2 className="section-title">Overheard</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {lead ? (
            <Reveal className="lg:col-span-7">
              <figure className="flex h-full flex-col justify-between gap-10 rounded-[28px] bg-accent p-7 text-accent-ink sm:p-10">
                <span aria-hidden="true" className="display text-[96px] leading-[0.6] opacity-50">
                  &ldquo;
                </span>
                <blockquote className="display text-[clamp(40px,5.4vw,84px)] uppercase leading-[0.9]">
                  {lead.quote}
                </blockquote>
                <Attribution name={lead.name} role={lead.role} light />
              </figure>
            </Reveal>
          ) : null}

          <div className="flex flex-col gap-5 lg:col-span-5">
            {rest.map((t, i) => (
              <Reveal key={t.quote} delay={(i + 1) * 100} className="flex-1">
                <figure className="flex h-full flex-col justify-between gap-8 rounded-[28px] border border-line bg-white p-7 sm:p-10">
                  <span aria-hidden="true" className="display text-[72px] leading-[0.6] text-accent">
                    &ldquo;
                  </span>
                  <blockquote className="text-[clamp(22px,2vw,28px)] leading-[1.3] tracking-[-0.01em]">
                    {t.quote}
                  </blockquote>
                  <Attribution name={t.name} role={t.role} />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Attribution({ name, role, light = false }: { name?: string; role?: string; light?: boolean }) {
  return (
    <figcaption className={`flex items-center gap-3 ${light ? "text-accent-ink" : "text-ink"}`}>
      <span className={`h-px w-8 ${light ? "bg-accent-ink/60" : "bg-ink/40"}`} aria-hidden="true" />
      <span>
        <span className="block font-semibold">{name ?? "Client feedback"}</span>
        {role ? (
          <span className={`block font-mono text-[12px] ${light ? "text-accent-ink/75" : "text-dim"}`}>{role}</span>
        ) : null}
      </span>
    </figcaption>
  );
}
