import type { DesignKey } from "@/features/public-page/v3/page-v3";

/* Les trois directions proposées au propriétaire (D-032). Chacune montre une landing et une page commerce. */

export interface Direction {
  key: DesignKey;
  name: string;
  slug: string;
  idea: string;
}

export const directions: readonly Direction[] = [
  {
    key: "rue",
    name: "La rue",
    slug: "le-ndole-d-or",
    idea: "On arrive devant la boutique : l'auvent, la photo, l'enseigne Ouvert qui dit vrai à la minute.",
  },
  {
    key: "comptoir",
    name: "Le comptoir",
    slug: "patisserie-saint-michel",
    idea: "Tout est posé devant le client, comme des widgets d'iPhone : cadran, photos, plan, carte à retourner.",
  },
  {
    key: "quartier",
    name: "Le quartier",
    slug: "atelier-coiffure-bastos",
    idea: "L'adresse se dit par repères : le trajet se trace sur un plan jusqu'à la porte.",
  },
];
