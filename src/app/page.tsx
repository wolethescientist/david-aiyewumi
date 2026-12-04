import { CASE_STUDY_PROJECTS, FLAGSHIP_PROJECTS, LIVE_PROJECTS } from "@/data/projects";
import { Hero } from "@/components/hero";
import { FlagshipWork } from "@/components/flagship-work";
import { ProjectsBoard } from "@/components/projects-board";
import { MobileApps } from "@/components/mobile-apps";
import { Experience } from "@/components/experience";
import { SkillsSign } from "@/components/skills-sign";
import { ContactCard, SiteFooter } from "@/components/contact-card";
import { Testimonials } from "@/components/testimonials";
import { FounderSpotlight } from "@/components/founder-spotlight";
import { getGitHubActivity } from "@/lib/github";
import { findPhoto } from "@/lib/photo";
import { CASE_STUDY_ORDER } from "@/data/case-studies";

/** Flagships follow the case-study order: logistics, health, real estate, public sector, then non-profit. */
const STARTUP = FLAGSHIP_PROJECTS.find((p) => p.founder);
const FLAGSHIPS = FLAGSHIP_PROJECTS.filter((p) => !p.founder).sort(
  (a, b) => CASE_STUDY_ORDER.indexOf(a.slug) - CASE_STUDY_ORDER.indexOf(b.slug),
);

const BOARD_PROJECTS = [
  ...LIVE_PROJECTS.filter((p) => !p.flagship),
  ...CASE_STUDY_PROJECTS,
];

export default async function HomePage() {
  const github = await getGitHubActivity();
  const photo = findPhoto();

  return (
    <>
      <Hero github={github} />
      {STARTUP ? <FounderSpotlight project={STARTUP} /> : null}
      <FlagshipWork projects={FLAGSHIPS} />
      <ProjectsBoard projects={BOARD_PROJECTS} />
      <MobileApps />
      <Testimonials />
      <Experience />
      <SkillsSign />
      <ContactCard photo={photo} github={github} />
      <SiteFooter />
    </>
  );
}
