/*
 * Contenu de la page d'accueil, source unique : la page l'affiche et les données structurées
 * (JSON-LD) le reprennent, pour que la FAQ lue par Google et les moteurs de réponse soit
 * exactement celle que voient les visiteurs.
 *
 * Choix des mots : seo/backlog.md (recherche Cameroun, 2026-12-21). Les requêtes utiles sont
 * « qr code », « carte de visite », « page entreprise », « créer un site web gratuit », et la
 * demande locale (« restaurant douala » : 2 900 recherches par mois). Aucun chiffre inventé :
 * les nombres affichés dans les maquettes sont présentés comme un exemple.
 */

export const SITE_URL = "https://tiekmoi.com";

export const hero = {
  eyebrow: "Pour les commerces du Cameroun",
  title: { before: "La page de votre", accent: "entreprise", after: ", dans un QR code." },
  /** Le mot du titre qui change ; le premier est celui que lisent les moteurs. */
  words: ["entreprise", "boutique", "maquis", "salon", "pharmacie", "boulangerie", "garage", "auberge"],
  lead: "WhatsApp, appel, itinéraire, horaires et photos : vos clients trouvent tout en un scan. Créez votre page en deux minutes, sans site web et sans payer.",
  primary: "Créer ma page gratuitement",
  secondary: "Voir un exemple",
  note: "en 2 minutes",
};

export const features = [
  {
    key: "whatsapp",
    title: "WhatsApp en un geste",
    text: "Un bouton qui ouvre la conversation, avec un premier message déjà écrit.",
  },
  {
    key: "open",
    title: "Ouvert maintenant ?",
    text: "Vos horaires, et le statut calculé à l'heure du client : « Ferme dans 20 min ».",
  },
  {
    key: "directions",
    title: "Itinéraire",
    text: "Vos repères et le trajet : Google Maps ou une course Yango, sans rien recopier.",
  },
  {
    key: "gallery",
    title: "Vos photos",
    text: "Jusqu'à douze images : vitrine, plats, coiffures, chambres. Légères, même en 3G.",
  },
  {
    key: "qr",
    title: "QR code suivi",
    text: "Un QR code pour la vitrine, un autre pour les flyers : vous savez lequel attire.",
  },
  {
    key: "stats",
    title: "Vos chiffres",
    text: "Vues, clics WhatsApp, appels et itinéraires, jour par jour, sans tableur.",
  },
] as const;

export const steps = [
  {
    title: "Décrivez votre commerce",
    text: "Nom, logo, horaires, numéro WhatsApp, adresse et quelques photos.",
  },
  {
    title: "Partagez votre lien et votre QR code",
    text: "Au comptoir, en vitrine, sur vos flyers, dans votre fiche Google et votre bio Instagram.",
  },
  {
    title: "Suivez qui vous contacte",
    text: "Combien vous ont vu, écrit sur WhatsApp, appelé ou cherché la route.",
  },
] as const;

/* La commande composée (RG-22) : la section reprend les vrais composants de la page commerce. */
export const order = {
  title: "La commande s'écrit toute seule.",
  lead: "Votre client touche ce qu'il veut, WhatsApp s'ouvre avec le message prêt et le total. Vous n'avez plus qu'à répondre oui. Essayez.",
} as const;

export const doorstep = {
  title: "Du trottoir à votre porte.",
  lead: "Ce que vit votre client, en trois moments. À chaque fois, une réponse claire et un seul geste.",
} as const;

/* Secteurs classés par demande locale mesurée (seo/backlog.md §2). */
export const sectors = [
  "Restaurant et maquis",
  "Hôtel et auberge",
  "Salon de coiffure",
  "Salle de sport",
  "Institut de beauté",
  "Boutique",
  "Boulangerie",
  "Pharmacie",
  "Cabinet dentaire",
  "Location de voiture",
  "Agence immobilière",
  "Auto-école",
  "Garage",
  "Pressing",
] as const;

/* Plan gratuit : décision D-015. */
export const freePlan = [
  "3 pages",
  "250 Mo de photos",
  "25 liens courts et QR codes",
  "Statistiques sur 90 jours",
  "QR code en PNG et SVG, prêt à imprimer",
] as const;

export const faq = [
  {
    question: "tiekMoi est-il gratuit ?",
    answer:
      "Oui. Le plan gratuit comprend jusqu'à 3 pages, 250 Mo de photos, 25 liens courts et QR codes, et vos statistiques sur 90 jours. Une mention « Créé avec tiekMoi » apparaît en bas de la page.",
  },
  {
    question: "Faut-il un site web pour avoir une page tiekMoi ?",
    answer:
      "Non. tiekMoi remplace le site vitrine : votre page a sa propre adresse (tiekmoi.com/b/votre-commerce), s'ouvre vite sur téléphone et se partage par lien ou par QR code.",
  },
  {
    question: "Comment mes clients me contactent-ils ?",
    answer:
      "Depuis votre page, en un geste : un bouton WhatsApp qui ouvre la conversation, un bouton d'appel, l'itinéraire vers votre adresse et votre site si vous en avez un.",
  },
  {
    question: "Puis-je imprimer mon QR code ?",
    answer:
      "Oui. Téléchargez-le en PNG ou en SVG pour une vitrine, un flyer, une carte de visite ou un menu. Chaque QR code passe par un lien court, ce qui permet de compter les scans.",
  },
  {
    question: "Ma page apparaîtra-t-elle sur Google ?",
    answer:
      "Une page publiée et complète (nom, catégorie, description, adresse ou téléphone, une photo) est ouverte à Google, avec ses horaires et ses coordonnées décrits pour les moteurs. Personne ne peut garantir une position dans les résultats.",
  },
  {
    question: "Quelle différence avec une fiche Google Business Profile ?",
    answer:
      "Elles se complètent. La fiche Google vous fait apparaître dans Maps ; la page tiekMoi réunit vos contacts, vos photos et vos horaires en un lien que vous partagez partout. Mettez le lien tiekMoi dans votre fiche Google.",
  },
] as const;
