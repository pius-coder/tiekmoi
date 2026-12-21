import type { MetadataRoute } from "next";
import { SITE_URL } from "@/features/marketing/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date("2026-12-21"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
