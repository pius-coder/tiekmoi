import type { MetadataRoute } from "next";
import { SITE_URL } from "@/features/marketing/content";

/* Tous les robots, y compris les robots d'IA (recherche et entraînement), sont autorisés sur
   le site public (décision D-017, docs/architecture/10-seo.md §4). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/b/"],
      disallow: ["/app", "/admin", "/api", "/s/", "/design"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
