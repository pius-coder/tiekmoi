/*
 * Constructeurs schema.org des pages de contenu (10-seo §4) : fil d'Ariane, article, FAQ.
 * Fonctions pures ; le rendu passe par JsonLd (features/marketing/json-ld.tsx), qui échappe `<`.
 */

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(base: string, crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${base}${crumb.path}`,
    })),
  };
}

export function articleJsonLd(
  base: string,
  { title, description, path, updated }: { title: string; description: string; path: string; updated: string },
) {
  return {
    "@type": "Article",
    headline: title,
    description,
    inLanguage: "fr-CM",
    url: `${base}${path}`,
    mainEntityOfPage: `${base}${path}`,
    datePublished: updated,
    dateModified: updated,
    author: { "@type": "Organization", name: "tiekMoi", url: base },
    publisher: { "@type": "Organization", name: "tiekMoi", url: base },
  };
}

export function faqJsonLd(faq: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer.replace(/\*\*|\[|\]\([^)]*\)/g, "") },
    })),
  };
}

/** Retire **gras** et [lien](url) pour les champs texte (description, JSON-LD). */
export function plainText(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
