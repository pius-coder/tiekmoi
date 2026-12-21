/*
 * Profils de démonstration pour la vitrine du téléphone. NumZer0 (numzer0.store) est le
 * site du propriétaire de tiekMoi : ses images (image de partage, logo, captures mobiles)
 * sont recadrées dans public/demo/numzer0/, et ses chiffres sont ceux affichés sur son
 * site le 21 décembre 2026 (697 autres services + WhatsApp, Telegram, Google, TikTok ;
 * 24 pays listés + 32 ; location de 1 à 30 jours ; Mobile Money au Cameroun).
 * Présenté comme un exemple de page, jamais comme un client.
 */

export type ShowcaseIcon = "chat" | "sim" | "globe" | "share" | "phone" | "route" | "clock";

export interface ShowcaseImage {
  src: string;
  caption: string;
}

export interface ShowcaseProfile {
  name: string;
  handle: string;
  category: string;
  place: string;
  tagline: string;
  link: string;
  logo: string;
  cover: string;
  /** Couleur de marque (bouton principal, anneau du logo) et son encre. */
  brand: string;
  brandInk: string;
  badge: string;
  stats: { value: string; label: string }[];
  /** Quatre actions : la première est l'action principale. */
  actions: { label: string; short: string; icon: ShowcaseIcon }[];
  highlights: { label: string; src: string }[];
  tiles: ShowcaseImage[];
}

const img = (name: string) => `/demo/numzer0/${name}.webp`;

export const numzer0: ShowcaseProfile = {
  name: "NumZer0",
  handle: "numzer0",
  category: "Numéros virtuels · Codes SMS",
  place: "Cameroun",
  tagline:
    "Recevez un code SMS (WhatsApp, Telegram…) ou louez un numéro virtuel de 1 à 30 jours. Pas de SMS, pas de débit.",
  link: "numzer0.store",
  logo: img("logo"),
  cover: img("cover-phones"),
  brand: "#25D366",
  brandInk: "#06210f",
  badge: "Mobile Money accepté",
  stats: [
    { value: "700+", label: "Services" },
    { value: "56", label: "Pays" },
    { value: "1–30 j", label: "Location" },
  ],
  actions: [
    { label: "Recevoir un code", short: "Code", icon: "chat" },
    { label: "Louer un numéro", short: "Louer", icon: "sim" },
    { label: "Voir les pays", short: "Pays", icon: "globe" },
    { label: "Partager", short: "Partager", icon: "share" },
  ],
  highlights: [
    { label: "Codes", src: img("og-codes") },
    { label: "Numéro", src: img("og-numero") },
    { label: "Pays", src: img("pays") },
    { label: "Location", src: img("location") },
    { label: "Services", src: img("services") },
  ],
  tiles: [
    { src: img("code-recu"), caption: "Code reçu" },
    { src: img("og-numero"), caption: "Votre numéro" },
    { src: img("og-codes"), caption: "Codes OTP" },
    { src: img("services"), caption: "700+ services" },
    { src: img("attribue"), caption: "Attribué de suite" },
    { src: img("og-pays"), caption: "Choisir un pays" },
    { src: img("trois-gestes"), caption: "Trois gestes" },
    { src: img("location"), caption: "1 à 30 jours" },
    { src: img("pays"), caption: "56 pays" },
  ],
};
