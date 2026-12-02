import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies";
import { PROJECTS } from "@/data/projects";
import { CaseStudyView } from "@/components/case-study";
import { SiteFooter } from "@/components/contact-card";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

function findProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const project = findProject(slug);
  if (!study || !project) return {};
  return {
    title: `${project.title} case study`,
    description: study.tagline,
    openGraph: { title: `${project.title}: case study`, description: study.tagline },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const study = CASE_STUDIES[index];
  const project = findProject(slug);
  if (!study || !project) notFound();

  const nextStudy = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
  const nextProject = nextStudy ? findProject(nextStudy.slug) : undefined;
  if (!nextStudy || !nextProject) notFound();

  return (
    <>
      <CaseStudyView
        study={study}
        project={project}
        index={index}
        total={CASE_STUDIES.length}
        next={{ study: nextStudy, project: nextProject }}
      />
      <SiteFooter />
    </>
  );
}
