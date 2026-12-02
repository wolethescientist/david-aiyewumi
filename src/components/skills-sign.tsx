import { SKILL_GROUPS } from "@/data/site";
import { Reveal } from "./reveal";
import { PictoData, PictoPhone, PictoServer, PictoShip } from "./icons";

const PICTOS = {
  "frontend-mobile": PictoPhone,
  "backend-apis": PictoServer,
  "data-ai": PictoData,
  "infra-delivery": PictoShip,
} as const;

/** The toolset, set as a wayfinding sign. */
export function SkillsSign() {
  return (
    <section id="skills" className="defer-render pb-14 sm:pb-20">
      <div className="wrap">
        <Reveal>
          <div className="overflow-hidden rounded-[28px] bg-accent text-accent-ink">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b-2 border-accent-ink/25 px-6 py-7 sm:px-10 sm:py-8">
              <h2 className="section-title !text-[clamp(44px,6.4vw,96px)]">Toolkit</h2>
              <p className="max-w-[380px] text-[16px] font-medium text-accent-ink/85">
                What I reach for in production, grouped the way the work is
                split: client, server, data, delivery.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-4">
              {SKILL_GROUPS.map((group, i) => {
                const Picto = PICTOS[group.id as keyof typeof PICTOS] ?? PictoServer;
                return (
                  <div
                    key={group.id}
                    className={`flex flex-col px-6 py-7 sm:px-8 sm:py-8 ${
                      i > 0 ? "border-t-2 border-accent-ink/25 sm:border-t-0" : ""
                    } ${i % 2 === 1 ? "sm:border-l-2 sm:border-accent-ink/25" : ""} ${
                      i >= 2 ? "sm:border-t-2 sm:border-accent-ink/25 xl:border-t-0" : ""
                    } ${i >= 1 ? "xl:border-l-2 xl:border-accent-ink/25" : ""}`}
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent-ink text-accent">
                      <Picto />
                    </span>
                    <h3 className="display mt-5 text-[30px] uppercase">{group.title}</h3>
                    <p className="mt-2 text-[15px] text-accent-ink/80">{group.subtitle}</p>
                    <ul className="mt-6 flex flex-wrap gap-x-1.5 gap-y-1.5">
                      {group.skills.map((s) => (
                        <li
                          key={s}
                          className="rounded-md bg-accent-ink/15 px-2.5 py-1 font-mono text-[12.5px] font-medium text-accent-ink"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
