import { faq, SITE_URL } from "./content";

/*
 * Données structurées de la page d'accueil (schema.org) : l'organisation, le site,
 * l'application et la FAQ, tirée du même contenu que la page (content.ts).
 */
export function landingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organisation`,
        name: "tiekMoi",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
        areaServed: { "@type": "Country", name: "Cameroun" },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        url: SITE_URL,
        name: "tiekMoi",
        inLanguage: "fr-CM",
        publisher: { "@id": `${SITE_URL}/#organisation` },
      },
      {
        "@type": "SoftwareApplication",
        name: "tiekMoi",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "La page de votre entreprise dans un QR code : WhatsApp, appel, itinéraire, horaires, photos et statistiques.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "XAF" },
        publisher: { "@id": `${SITE_URL}/#organisation` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  /* « < » échappé : le JSON ne peut pas fermer la balise script. */
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
