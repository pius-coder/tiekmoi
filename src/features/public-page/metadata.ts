import type { Metadata } from "next";
import { SITE_URL } from "@/features/marketing/content";
import type { PublicPage } from "./types";
import { isIndexablePage } from "./utils";

/** Construit les métadonnées SEO/OpenGraph/Twitter d'une page publique /b/[slug] (10-seo.md §5). */
export function buildPublicPageMetadata(page: PublicPage | null): Metadata {
  if (!page) {
    return {
      title: "Page introuvable",
      robots: { index: false, follow: false },
    };
  }

  const location = page.city ? ` à ${page.city}` : "";
  const title = `${page.name} · ${page.category}${location}`;
  const description =
    page.tagline || page.description?.slice(0, 155) || `${page.name} — contacts, horaires et informations.`;
  const canonicalPath = `/b/${page.slug}`;
  const indexable = isIndexablePage(page);
  const shareImage = page.cover || page.logo || page.gallery[0]?.url;
  const absoluteImage = shareImage ? (shareImage.startsWith("/") ? `${SITE_URL}${shareImage}` : shareImage) : undefined;

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${canonicalPath}`,
      siteName: "tiekMoi",
      locale: "fr_CM",
      title,
      description,
      ...(absoluteImage ? { images: [{ url: absoluteImage, alt: page.name }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(absoluteImage ? { images: [absoluteImage] } : {}),
    },
  };
}
