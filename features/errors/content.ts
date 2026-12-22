/*
 * Textes et codes de toutes les pages d'erreur : une seule source pour les fichiers de route,
 * le catalogue `/design/erreurs` et les tests. Une erreur dit ce qui se passe, puis quoi faire.
 */

export type ErrorKey =
  | "introuvable"
  | "commerce-introuvable"
  | "commerce-retire"
  | "connexion-requise"
  | "acces-refuse"
  | "trop-de-demandes"
  | "panne"
  | "commerce-en-panne"
  | "hors-connexion";

export type ErrorState = {
  /** Code HTTP servi ; `null` quand aucun serveur n'a répondu. */
  code: 401 | 403 | 404 | 410 | 429 | 500 | null;
  /** L'enseigne : le code ou l'état, puis une ligne. */
  sign: [word: string, rest: string];
  title: string;
  lead: string;
  /** Devanture fermée, centrée, pour les pages `/b/` ; mise en page du site sinon. */
  shop?: boolean;
  /** « Réessayer » passe alors devant les liens. */
  retry?: boolean;
  links: { href: string; label: string }[];
  /** Où elle sert, affiché dans le catalogue. */
  where: string;
  /** Faux tant que rien ne peut encore la déclencher. */
  live: boolean;
};

const home = { href: "/", label: "Retour à l'accueil" };
const discover = { href: "/", label: "Découvrir tiekMoi" };

export const errorStates: Record<ErrorKey, ErrorState> = {
  introuvable: {
    code: 404,
    sign: ["404", "Mauvaise adresse"],
    title: "Cette page n'existe pas.",
    lead: "Le lien est peut-être ancien, ou mal recopié. Voici de quoi repartir.",
    links: [home, { href: "/outils", label: "Outils gratuits" }],
    where: "Toute adresse inconnue du site",
    live: true,
  },
  "commerce-introuvable": {
    code: 404,
    sign: ["404", "Personne à cette adresse"],
    title: "Page introuvable",
    lead: "Cette page entreprise n'existe pas ou n'est pas encore publiée. Vérifiez le lien ou le QR code.",
    shop: true,
    links: [discover],
    where: "/b/ suivi d'un nom inconnu, ou d'une page non publiée",
    live: true,
  },
  "commerce-retire": {
    code: 410,
    sign: ["Fermé", "Page retirée"],
    title: "Ce commerce a retiré sa page.",
    lead: "Elle n'est plus en ligne à cette adresse. Si vous avez son numéro, appelez-le directement.",
    shop: true,
    links: [discover],
    where: "Page supprimée par son propriétaire (T-005)",
    live: false,
  },
  "connexion-requise": {
    code: 401,
    sign: ["401", "Sur connexion"],
    title: "Connectez-vous pour continuer.",
    lead: "Cette page est réservée aux commerçants connectés à leur espace.",
    links: [{ href: "/connexion", label: "Se connecter" }, home],
    where: "Espace client, sans session (T-002)",
    live: false,
  },
  "acces-refuse": {
    code: 403,
    sign: ["403", "Accès réservé"],
    title: "Vous n'avez pas accès à cette page.",
    lead: "Votre rôle dans cet espace ne le permet pas. Demandez l'accès à son propriétaire.",
    links: [home],
    where: "Espace client, rôle insuffisant (T-003)",
    live: false,
  },
  "trop-de-demandes": {
    code: 429,
    sign: ["Un instant", "Trop de demandes"],
    title: "Vous allez un peu trop vite.",
    lead: "Nous avons reçu trop de demandes d'un coup. Attendez une minute, puis réessayez.",
    retry: true,
    links: [home],
    where: "Connexion et inscription, limite atteinte (T-002)",
    live: false,
  },
  panne: {
    code: 500,
    sign: ["Panne", "Service interrompu"],
    title: "Le problème vient de chez nous.",
    lead: "La page n'a pas pu s'afficher. Réessayez dans un instant.",
    retry: true,
    links: [home],
    where: "Erreur du site, avec ou sans l'en-tête",
    live: true,
  },
  "commerce-en-panne": {
    code: 500,
    sign: ["Panne", "Service interrompu"],
    title: "Cette page ne s'affiche pas.",
    lead: "Le problème vient de tiekMoi, pas du commerce. Réessayez dans un instant.",
    shop: true,
    retry: true,
    links: [],
    where: "Erreur sur la page d'un commerce",
    live: true,
  },
  "hors-connexion": {
    code: null,
    sign: ["Hors ligne", "Pas de réseau"],
    title: "Vous êtes hors connexion.",
    lead: "La page se rechargera toute seule dès que le réseau revient.",
    retry: true,
    links: [],
    where: "Réseau coupé pendant la visite",
    live: true,
  },
};

export const errorKeys = Object.keys(errorStates) as ErrorKey[];
