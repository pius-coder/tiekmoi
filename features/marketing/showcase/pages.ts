import { getPublicPageBySlug } from "@/features/public-page/demo-pages";
import type { PublicPage } from "@/features/public-page/types";

/*
 * Les pages montrées dans le téléphone de l'accueil : les trois commerces de démonstration,
 * un par style, puis NumZer0 (numzer0.store), le site du propriétaire de tiekMoi. Ses images
 * viennent de son site et ses chiffres sont ceux qu'il affichait le 21 décembre 2026 (697
 * autres services + WhatsApp, Telegram, Google, TikTok ; 24 pays listés + 32 ; location de 1
 * à 30 jours ; Mobile Money au Cameroun). Présenté comme un exemple, jamais comme un client.
 */

const img = (name: string) => `/demo/numzer0/${name}.webp`;

export const numzer0: PublicPage = {
  id: "exemple-numzer0",
  slug: "numzer0",
  style: "comptoir",
  name: "NumZer0",
  tagline: "Un code SMS ou un numéro virtuel, de 1 à 30 jours. Pas de SMS, pas de débit.",
  category: "Numéros virtuels · Codes SMS",
  city: "Cameroun",
  description:
    "Recevez un code SMS pour WhatsApp, Telegram, Google et des centaines d'autres services, ou louez un numéro virtuel de 1 à 30 jours. Si le SMS n'arrive pas, rien n'est débité.",
  goodToKnow: ["Plus de 700 services", "56 pays", "Mobile Money accepté"],
  accent: "#25d366",
  logo: img("logo"),
  cover: img("cover-phones"),
  website: "https://www.numzer0.store/fr",
  cta: { label: "Recevoir un code", url: "https://www.numzer0.store/fr" },
  timezone: "Africa/Douala",
  hours: [],
  socials: {},
  gallery: [
    { url: img("og-numero"), width: 360, height: 480, alt: "Un numéro virtuel attribué", caption: "Votre numéro" },
    { url: img("code-recu"), width: 375, height: 500, alt: "Un code SMS reçu à l'écran", caption: "Code reçu" },
    {
      url: img("og-codes"),
      width: 360,
      height: 480,
      alt: "Les codes de vérification reçus",
      caption: "Codes de vérification",
    },
    { url: img("pays"), width: 375, height: 500, alt: "La liste des pays disponibles", caption: "56 pays" },
    { url: img("location"), width: 375, height: 500, alt: "La location d'un numéro", caption: "De 1 à 30 jours" },
    {
      url: img("services"),
      width: 375,
      height: 500,
      alt: "Les services pris en charge",
      caption: "Plus de 700 services",
    },
  ],
  seoNoindex: true,
};

const demo = (slug: string) => {
  const page = getPublicPageBySlug(slug);
  if (!page) throw new Error(`Page de démonstration inconnue : ${slug}`);
  return page;
};

export const ndole = demo("le-ndole-d-or");
export const bakery = demo("patisserie-saint-michel");
export const salon = demo("atelier-coiffure-bastos");

/** Les diapositives du téléphone. `lightCover` : barre d'état foncée, sur une couverture claire. */
export const showcasePages: readonly { page: PublicPage; label: string; lightCover?: boolean }[] = [
  { page: ndole, label: "Restaurant" },
  { page: bakery, label: "Pâtisserie" },
  { page: salon, label: "Salon", lightCover: true },
  { page: numzer0, label: "En ligne" },
];
