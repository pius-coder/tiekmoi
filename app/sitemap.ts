import type { MetadataRoute } from "next";
import { families } from "@/content";
import { SITE_URL } from "@/features/marketing/content";

/* Accueil, tarifs, index et pages de contenu. Les pages /b/ s'ajouteront depuis D1 quand elles
   passeront le seuil de qualité (RG-19) ; légal, inscription et connexion restent hors index. */
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = families
    .flatMap((family) => family.articles.map((article) => article.updated))
    .sort()
    .at(-1)!;
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(latest), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/tarifs`, lastModified: new Date(latest), changeFrequency: "monthly", priority: 0.8 },
    ...families.flatMap((family) => [
      {
        url: `${SITE_URL}/${family.key}`,
        lastModified: new Date(latest),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      },
      ...family.articles.map((article) => ({
        url: `${SITE_URL}/${family.key}/${article.slug}`,
        lastModified: new Date(article.updated),
        changeFrequency: "monthly" as const,
        priority: family.key === "outils" ? 0.9 : 0.7,
      })),
    ]),
  ];
}
