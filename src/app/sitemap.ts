import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { CASE_STUDIES } from "@/data/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CONFIG.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...CASE_STUDIES.map((c) => ({
      url: `${SITE_CONFIG.url}/work/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
