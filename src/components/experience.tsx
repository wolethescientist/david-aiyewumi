import { EXPERIENCE, SITE_CONFIG } from "@/data/site";
import { Reveal } from "./reveal";

export function Experience() {
  return (
    <section id="experience" className="defer-render border-t border-line py-14 sm:py-20">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="label mb-5">{SITE_CONFIG.experienceYears} in production</p>
            <h2 className="section-title">Experience</h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="lede">
              Where I&rsquo;ve worked, most recent first. Two roles are
              running in parallel right now.
            </p>
          </Reveal>
        </div>

        <ol className="relative mt-10">
          {EXPERIENCE.map((job, i) => (
            <Reveal as="li" key={job.company} delay={i * 60}>
              <div className="grid gap-6 border-t border-line py-8 sm:py-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-3">
                  <p className="font-mono text-[14px] font-medium">{job.period}</p>
                  <p className="label mt-1.5">{job.location}</p>
                  {job.current ? (
                    <p className="status status--live mt-4">In progress</p>
                  ) : (
                    <p className="status status--private mt-4">Completed</p>
                  )}
                </div>

                <div className="lg:col-span-4">
                  <h3 className="display text-[clamp(34px,3.4vw,48px)] uppercase">
                    {job.company}
                  </h3>
                  <p className="mt-2 font-semibold">{job.role}</p>
                  <p className="mt-3 text-[16px] text-ink-soft">{job.summary}</p>
                </div>

                <div className="lg:col-span-5">
                  <ul className="space-y-3">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[16px] text-ink-soft">
                        <span
                          aria-hidden="true"
                          className="mt-[10px] h-[2px] w-3 shrink-0 bg-accent"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                    {job.stack.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal as="li">
            <div className="grid gap-6 border-t border-line py-8 sm:py-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-3">
                <p className="font-mono text-[14px] font-medium">Graduated {SITE_CONFIG.education.year}</p>
                <p className="label mt-1.5">{SITE_CONFIG.education.location}</p>
                <p className="status mt-4 text-accent">Education</p>
              </div>
              <div className="lg:col-span-9">
                <h3 className="display text-[clamp(34px,3.4vw,48px)] uppercase">
                  {SITE_CONFIG.education.school}
                </h3>
                <p className="mt-2 font-semibold">{SITE_CONFIG.education.degree}</p>
              </div>
            </div>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}
