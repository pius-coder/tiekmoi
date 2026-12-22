import type { NdopMotif } from "@/components/ui/ndop";
import { comparatifs } from "./comparatifs";
import { guides } from "./guides";
import { legal } from "./legal";
import { outils } from "./outils";
import { secteurs } from "./secteurs";
import type { Article } from "./types";

/*
 * Les familles de contenu : une page d'index et une page par article. Source unique des
 * routes, du plan du site, de llms.txt et du maillage interne.
 */

export interface ContentFamily {
  key: "outils" | "secteurs" | "guides" | "comparatifs";
  name: string;
  motif: NdopMotif;
  title: string;
  metaTitle: string;
  description: string;
  lead: string;
  articles: Article[];
}

export const families: ContentFamily[] = [
  {
    key: "outils",
    name: "Outils",
    motif: "points",
    title: "Outils gratuits pour votre commerce",
    metaTitle: "Outils gratuits : QR code, carte de visite, lien WhatsApp",
    description:
      "Trois outils gratuits et sans inscription : carte de visite avec QR code, générateur de QR code et lien WhatsApp avec message prêt.",
    lead: "Trois outils gratuits, sans inscription. Tout est calculé dans votre navigateur : rien n'est envoyé.",
    articles: outils,
  },
  {
    key: "secteurs",
    name: "Secteurs",
    motif: "losange",
    title: "Une page pour chaque métier",
    metaTitle: "Pages pour restaurants, hôtels, salons au Cameroun",
    description:
      "Restaurant, hôtel, salon de coiffure, salle de sport, institut de beauté : ce que vos clients cherchent et ce que votre page doit montrer.",
    lead: "Ce que vos clients cherchent sur Google au Cameroun, et ce que votre page doit leur montrer, métier par métier.",
    articles: secteurs,
  },
  {
    key: "guides",
    name: "Guides",
    motif: "marches",
    title: "Guides pour être trouvé et contacté",
    metaTitle: "Guides : Google My Business, WhatsApp Business, menu QR",
    description:
      "Des guides pas à pas pour les commerces du Cameroun : fiche Google Business Profile, WhatsApp Business et menu en QR code.",
    lead: "Des réponses complètes aux questions que se posent les commerçants, vérifiées et datées.",
    articles: guides,
  },
  {
    key: "comparatifs",
    name: "Comparatifs",
    motif: "croix",
    title: "Comparer avant de choisir",
    metaTitle: "Comparatifs : tiekMoi, Linktree et leurs alternatives",
    description:
      "tiekMoi, Linktree, Beacons, Carrd : des comparaisons loyales, sourcées et datées, pour choisir selon votre activité.",
    lead: "Des comparaisons loyales, avec leurs sources et la date du relevé, pour choisir selon votre activité.",
    articles: comparatifs,
  },
];

export const family = (key: ContentFamily["key"]) => families.find((item) => item.key === key)!;

export { comparatifs, guides, legal, outils, secteurs };
