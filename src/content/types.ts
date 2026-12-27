/*
 * Le format des contenus SEO (10-seo §3) : un module TypeScript par famille (secteurs, guides,
 * comparatifs, outils, légal). Même rôle que le MDX prévu, sans dépendance de plus : un agent
 * écrit ou met à jour un contenu dans une PR, la page et ses données structurées suivent.
 *
 * Texte enrichi minimal dans les chaînes : **gras** et [lien](/chemin).
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "table"; head: string[]; rows: string[][]; note?: string }
  | { type: "callout"; title: string; text: string }
  /** Recherches Google mesurées (seo/keywords.csv) : requête, volume mensuel, difficulté. */
  | { type: "demand"; rows: { query: string; volume: number; difficulty?: number }[]; note: string };

export interface Section {
  heading: string;
  id: string;
  blocks: Block[];
}

export interface Article {
  slug: string;
  /** Titre affiché (H1). */
  title: string;
  /** Balise <title> (le modèle ajoute « · tiekMoi »). */
  metaTitle: string;
  description: string;
  /** Requête visée (seo/backlog.md). */
  query?: string;
  /** Date de mise à jour visible, AAAA-MM-JJ. */
  updated: string;
  eyebrow: string;
  /** Le premier paragraphe répond à la question (10-seo §3). */
  lead: string;
  sections: Section[];
  faq?: { question: string; answer: string }[];
  related?: { href: string; label: string }[];
  /** Ce qui suit le contenu : la liste d'attente (défaut) ou rien. */
  cta?: "waitlist" | "none";
}
