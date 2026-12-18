import type { MetadataRoute } from "next";
import { studyGuides } from "./guides-content";
import { SITE_URL } from "./site-config";
import { personalizedCourses } from "./site-content";

const LAST_MODIFIED = "2026-12-18";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/guides`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const courseRoutes: MetadataRoute.Sitemap = personalizedCourses.map(
    (course) => ({
      url: `${SITE_URL}/courses/${course.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const guideRoutes: MetadataRoute.Sitemap = studyGuides.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.slug}`,
    lastModified: guide.publishedDate,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...courseRoutes, ...guideRoutes];
}
