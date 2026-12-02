import Image from "next/image";
import { Reveal } from "./reveal";
import { ArrowUpRight } from "./icons";

interface MobileApp {
  slug: string;
  name: string;
  code: string;
  summary: string;
  icon: string;
  screens: { src: string; alt: string }[];
  points: string[];
  appStore?: string;
  googlePlay?: string;
}

const APPS: MobileApp[] = [
  {
    slug: "liftby4west",
    name: "LiftBy4West",
    code: "LFT",
    summary:
      "Airport luggage pickup and delivery. Passengers track their bags live and hand them over with a single-use 4-digit PIN.",
    icon: "/mobile/liftby4west/icon.png",
    screens: [
      { src: "/mobile/liftby4west/screen-4.png", alt: "LiftBy4West home with live bag status" },
      { src: "/mobile/liftby4west/screen-6.png", alt: "Live driver map in Abuja" },
      { src: "/mobile/liftby4west/screen-5.png", alt: "Trip history and tracking" },
    ],
    points: [
      "Passenger and driver apps in React Native (Expo)",
      "Live GPS over WebSockets on Google Maps",
      "PIN handoffs, LIFT Pass subscriptions, Paystack",
    ],
    appStore: "https://apps.apple.com/app/id6799980346",
    googlePlay: "https://play.google.com/store/apps/details?id=com.liftby4west.app",
  },
  {
    slug: "naape",
    name: "NAAPE",
    code: "NAP",
    summary:
      "The member app for 3,000+ Nigerian pilots and aircraft engineers: sign-in, dues, publications and events, synced with naape.ng.",
    icon: "/mobile/naape/icon.png",
    screens: [
      { src: "/mobile/naape/screen-2.png", alt: "NAAPE member home and events feed" },
      { src: "/mobile/naape/screen-3.png", alt: "NAAPE publications and news" },
      { src: "/previews/naape/mobile.webp", alt: "NAAPE association portal on mobile" },
    ],
    points: [
      "React Native app for 3,000+ members",
      "Authentication, dues, publications, events",
      "Shares one backend with the web platform",
    ],
    googlePlay: "https://play.google.com/store/apps/details?id=ng.naape.app",
  },
];

export function MobileApps() {
  return (
    <section id="mobile" className="defer-render py-14 sm:py-20">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="label mb-5">iOS &amp; Android</p>
            <h2 className="section-title">
              In the
              <br />
              store
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="lede">
              Two React Native apps I built and shipped to the App Store and
              Google Play, each backed by the same APIs as its web platform.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {APPS.map((app, i) => (
            <Reveal key={app.slug} delay={i * 120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white">
                {/* Screens on an accent apron */}
                <div className="relative h-[300px] overflow-hidden bg-accent px-6 pt-10 sm:h-[380px] sm:px-10">
                  <div className="flex items-start justify-center gap-3 sm:gap-5">
                    {app.screens.map((screen, s) => (
                      <div
                        key={screen.src}
                        className={`phone w-[31%] max-w-[190px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3 ${
                          s === 1 ? "mt-0" : "mt-12"
                        }`}
                      >
                        <div className="phone-screen">
                          <Image
                            src={screen.src}
                            alt={screen.alt}
                            fill
                            sizes="(min-width: 1024px) 190px, 30vw"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <Image
                      src={app.icon}
                      alt=""
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-[14px] shadow-[0_0_0_1px_var(--color-line)]"
                    />
                    <div>
                      <h3 className="display text-[34px] uppercase">{app.name}</h3>
                      <p className="label mt-1">{app.code} · React Native</p>
                    </div>
                  </div>
                  <p className="mt-5 text-ink-soft">{app.summary}</p>
                  <ul className="mt-5 space-y-2 text-[15px]">
                    {app.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-2 pt-2 lg:mt-auto">
                    {app.appStore ? (
                      <a href={app.appStore} target="_blank" rel="noopener noreferrer" className="btn btn--ink">
                        App Store <ArrowUpRight />
                      </a>
                    ) : null}
                    {app.googlePlay ? (
                      <a href={app.googlePlay} target="_blank" rel="noopener noreferrer" className="btn btn--ink">
                        Google Play <ArrowUpRight />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
