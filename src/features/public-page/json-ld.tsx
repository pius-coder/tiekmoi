import { SITE_URL } from "@/features/marketing/content";
import type { PublicPage, SocialKey } from "./types";
import { DAYS, orderedHours, safeHttpUrl } from "./utils";

/*
 * Données structurées schema.org (LocalBusiness ou sous-type : Bakery, Restaurant,
 * HairSalon…) pour les pages publiques /b/[slug] (docs/architecture/10-seo.md §5).
 */
export function buildPublicPageJsonLd(page: PublicPage) {
  const pageUrl = `${SITE_URL}/b/${page.slug}`;
  const images = [page.cover, page.logo, ...page.gallery.map((g) => g.url)]
    .filter((src): src is string => Boolean(src))
    .map((src) => (src.startsWith("/") ? `${SITE_URL}${src}` : src));

  const sameAs = (Object.keys(page.socials) as SocialKey[])
    .map((key) => safeHttpUrl(page.socials[key]))
    .filter(Boolean);

  const openingHoursSpecification = orderedHours(page.hours).flatMap((entry) => {
    const daySchema = DAYS.find((d) => d.day === entry.day)?.schema;
    if (!daySchema) return [];
    return entry.ranges.map((range) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${daySchema}`,
      opens: range.open,
      closes: range.close,
    }));
  });

  const graph: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": page.schemaType ?? "LocalBusiness",
    "@id": `${pageUrl}#business`,
    name: page.name,
    url: pageUrl,
    ...(page.description ? { description: page.description } : page.tagline ? { description: page.tagline } : {}),
    ...(images.length > 0 ? { image: images } : {}),
    ...(page.phone ? { telephone: page.phone } : {}),
    ...(page.email ? { email: page.email } : {}),
    ...(page.address || page.city
      ? {
          address: {
            "@type": "PostalAddress",
            ...(page.address ? { streetAddress: page.address } : {}),
            addressLocality: page.city,
            addressCountry: "CM",
          },
        }
      : {}),
    ...(page.geo ? { geo: { "@type": "GeoCoordinates", latitude: page.geo.lat, longitude: page.geo.lon } } : {}),
    ...(openingHoursSpecification.length > 0 ? { openingHoursSpecification } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return graph;
}

export function PublicPageJsonLd({ page }: { page: PublicPage }) {
  const data = buildPublicPageJsonLd(page);
  return (
    <script
      type="application/ld+json"
      /* « < » échappé : le JSON ne peut pas fermer la balise script. */
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
