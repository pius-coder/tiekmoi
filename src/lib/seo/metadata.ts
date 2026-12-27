import type { Metadata } from "next";

/** Métadonnées d'une page de contenu : titre, description, canonical, partage (fr_CM). */
export function contentMetadata({
  title,
  description,
  path,
  type = "article",
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  type?: "article" | "website";
  index?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(index ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title: `${title} · tiekMoi`, description, url: path, siteName: "tiekMoi", locale: "fr_CM", type },
    twitter: { card: "summary", title: `${title} · tiekMoi`, description },
  };
}
