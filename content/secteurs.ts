import { SEARCH_SOURCE, UPDATED } from "./sources";
import type { Article, Section } from "./types";

/*
 * Pages secteur du lancement (seo/backlog.md §2 : restaurant, hôtel, salon de coiffure,
 * salle de sport, institut de beauté). Leur argument vient de la demande des clients
 * finaux, mesurée ; les requêtes « commerçant » de ces secteurs sont quasi nulles.
 */

const qrSteps: Section = {
  heading: "Du QR code au client",
  id: "qr-code",
  blocks: [
    {
      type: "steps",
      items: [
        {
          title: "Créez la page depuis votre téléphone",
          text: "Nom, photos, horaires, numéro WhatsApp et adresse : quelques minutes.",
        },
        {
          title: "Imprimez le QR code",
          text: "En PNG ou en SVG, pour la vitrine, le comptoir, les flyers et les cartes.",
        },
        {
          title: "Mettez le lien partout",
          text: "Fiche Google, bio Instagram et TikTok, statuts WhatsApp : la même page, partout.",
        },
      ],
    },
  ],
};

const googleCallout = {
  type: "callout" as const,
  title: "Avec votre fiche Google, pas à sa place",
  text: "La fiche Google Business Profile vous place sur Maps ; la page tiekMoi réunit le reste. Mettez le lien de la page dans la fiche : [voici comment créer la fiche](/guides/fiche-google-business-profile).",
};

export const secteurs: Article[] = [
  {
    slug: "restaurant",
    title: "La page de votre restaurant, dans un QR code",
    metaTitle: "Page pour restaurant et maquis au Cameroun, avec QR code",
    description:
      "Menu en photos, horaires, WhatsApp pour réserver et itinéraire : une page gratuite pour votre restaurant ou maquis à Douala, Yaoundé et partout au Cameroun.",
    query: "restaurant douala",
    updated: UPDATED,
    eyebrow: "Secteur · Restaurant, maquis, snack",
    lead: "Une page tiekMoi réunit vos plats en photos, vos horaires avec le statut « ouvert maintenant », un bouton WhatsApp pour réserver ou commander et l'itinéraire, derrière un QR code posé sur vos tables et votre vitrine. Elle sera gratuite et se crée depuis un téléphone.",
    sections: [
      {
        heading: "Vos clients vous cherchent déjà",
        id: "recherches",
        blocks: [
          {
            type: "demand",
            rows: [
              { query: "restaurant douala", volume: 2900, difficulty: 17 },
              { query: "restaurant yaoundé", volume: 1900, difficulty: 27 },
              { query: "restaurant douala pas cher", volume: 480 },
              { query: "restaurant bafoussam", volume: 210 },
              { query: "restaurant kribi", volume: 210, difficulty: 16 },
              { query: "fast food douala", volume: 170 },
            ],
            note: SEARCH_SOURCE,
          },
          {
            type: "p",
            text: "Sur ces recherches, Google affiche surtout Tripadvisor, des guides et des pages Facebook, plus un bloc de carte. Une page claire, tenue par le restaurant lui-même, a sa place à côté.",
          },
        ],
      },
      {
        heading: "Ce que la page montre",
        id: "contenu",
        blocks: [
          {
            type: "list",
            items: [
              "**Vos plats en photos** (jusqu'à 12), légères même en 3G.",
              "**Ouvert ou fermé**, calculé à l'heure de Douala : « Ferme dans 20 min ».",
              "**WhatsApp en un geste**, avec un message prêt : « Bonjour, je voudrais réserver une table pour… ».",
              "**L'appel et l'itinéraire**, sans recopier d'adresse.",
              "**Un lien vers votre menu du jour** si vous le publiez ailleurs.",
            ],
          },
          googleCallout,
        ],
      },
      qrSteps,
      {
        heading: "Un exemple",
        id: "exemple",
        blocks: [
          {
            type: "p",
            text: "[Le Ndolé d'Or](/b/le-ndole-d-or) est une page de démonstration au style « Vitrine » : photo d'abord, réservation WhatsApp collée en bas de l'écran.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je mettre mon menu sur la page ?",
        answer:
          "Oui, en photos dans la galerie, et par un lien vers votre menu s'il est déjà en ligne. Un menu avec prix, saisi plat par plat, n'est pas encore disponible.",
      },
      {
        question: "Les clients peuvent-ils réserver ?",
        answer: "Oui, par WhatsApp : le bouton ouvre la conversation avec un message de réservation déjà écrit.",
      },
      {
        question: "Faut-il un QR code par table ?",
        answer:
          "Un seul QR code suffit pour toutes les tables. Pour savoir ce qui attire, utilisez un QR différent pour la vitrine et les flyers.",
      },
    ],
    related: [
      { href: "/guides/qr-code-menu-restaurant", label: "QR code pour un menu" },
      { href: "/outils/lien-whatsapp", label: "Créer un lien WhatsApp" },
      { href: "/secteurs/hotel", label: "Page pour un hôtel" },
    ],
  },
  {
    slug: "hotel",
    title: "La page de votre hôtel ou auberge, dans un QR code",
    metaTitle: "Page pour hôtel et auberge au Cameroun, avec QR code",
    description:
      "Chambres en photos, réception joignable sur WhatsApp, itinéraire et QR code Wi-Fi : une page gratuite pour votre hôtel ou auberge au Cameroun.",
    query: "hotel douala",
    updated: UPDATED,
    eyebrow: "Secteur · Hôtel, auberge",
    lead: "Une page tiekMoi montre vos chambres en photos, met la réception à un geste sur WhatsApp et donne l'itinéraire aux clients qui arrivent en taxi. Pour vos hôtes, un QR code Wi-Fi gratuit complète la chambre.",
    sections: [
      {
        heading: "Vos clients vous cherchent déjà",
        id: "recherches",
        blocks: [
          {
            type: "demand",
            rows: [
              { query: "hotel douala", volume: 880, difficulty: 43 },
              { query: "hotel kribi", volume: 880, difficulty: 36 },
              { query: "hotel yaoundé", volume: 590, difficulty: 12 },
              { query: "hotel bafoussam", volume: 390, difficulty: 14 },
              { query: "hotel limbe", volume: 320 },
              { query: "hotel garoua", volume: 110, difficulty: 22 },
            ],
            note: SEARCH_SOURCE,
          },
          {
            type: "p",
            text: "Les comparateurs de réservation et les pages Facebook occupent ces résultats. Votre page directe évite la commission sur les clients qui vous connaissent déjà.",
          },
        ],
      },
      {
        heading: "Ce que la page montre",
        id: "contenu",
        blocks: [
          {
            type: "list",
            items: [
              "**Les chambres, la salle, la piscine** en photos.",
              "**La réception sur WhatsApp**, avec un message prêt : « Bonjour, avez-vous une chambre pour le… ».",
              "**L'itinéraire** depuis l'aéroport ou la gare routière.",
              "**Vos horaires d'accueil** et vos contacts, à jour.",
            ],
          },
          {
            type: "callout",
            title: "Le Wi-Fi en un scan",
            text: "Le [générateur de QR code](/outils/generateur-qr-code) fait un QR Wi-Fi à poser dans les chambres : vos hôtes se connectent sans demander le mot de passe.",
          },
        ],
      },
      qrSteps,
    ],
    faq: [
      {
        question: "Les clients peuvent-ils réserver en ligne ?",
        answer:
          "La page envoie la demande sur WhatsApp, avec un message prêt. Si vous avez déjà un moteur de réservation, mettez son lien en bouton principal.",
      },
      {
        question: "Puis-je afficher mes tarifs ?",
        answer: "Oui, dans la description ou dans la légende des photos des chambres.",
      },
    ],
    related: [
      { href: "/outils/generateur-qr-code", label: "QR code Wi-Fi" },
      { href: "/guides/fiche-google-business-profile", label: "Créer sa fiche Google" },
      { href: "/secteurs/restaurant", label: "Page pour un restaurant" },
    ],
  },
  {
    slug: "salon-de-coiffure",
    title: "La page de votre salon de coiffure, dans un QR code",
    metaTitle: "Page pour salon de coiffure et barbier au Cameroun",
    description:
      "Vos réalisations en photos, rendez-vous sur WhatsApp, horaires et liens Instagram et TikTok : une page gratuite pour votre salon de coiffure.",
    query: "salon de coiffure douala",
    updated: UPDATED,
    eyebrow: "Secteur · Salon de coiffure, barbier",
    lead: "Une page tiekMoi met vos réalisations en photos, vos prestations et vos horaires au même endroit, avec la prise de rendez-vous sur WhatsApp. Elle relie votre Instagram et votre TikTok au lieu de les remplacer.",
    sections: [
      {
        heading: "Vos clients vous cherchent déjà",
        id: "recherches",
        blocks: [
          {
            type: "demand",
            rows: [
              { query: "salon de coiffure douala", volume: 140 },
              { query: "salon de coiffure yaoundé", volume: 110 },
            ],
            note: SEARCH_SOURCE,
          },
          {
            type: "p",
            text: "Sur « salon de coiffure douala », 8 résultats sur 10 sont des pages Instagram, TikTok ou Facebook (relevé de décembre 2026). Les salons sont là où sont les clientes ; il leur manque une page qui dit où, quand et comment prendre rendez-vous.",
          },
        ],
      },
      {
        heading: "Ce que la page montre",
        id: "contenu",
        blocks: [
          {
            type: "list",
            items: [
              "**Vos réalisations** : tresses, locks, coupes, en photos.",
              "**Le rendez-vous sur WhatsApp**, avec un message prêt.",
              "**Vos jours et heures**, avec le statut ouvert ou fermé.",
              "**Vos réseaux** : Instagram et TikTok en un geste.",
            ],
          },
          googleCallout,
        ],
      },
      qrSteps,
      {
        heading: "Un exemple",
        id: "exemple",
        blocks: [
          {
            type: "p",
            text: "[Atelier Coiffure Bastos](/b/atelier-coiffure-bastos) est une page de démonstration au style « Carte » : identité au centre, quatre actions rondes.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Puis-je afficher mes prix ?",
        answer: "Oui, dans la description ou la légende de chaque photo de réalisation.",
      },
      {
        question: "Faut-il quitter Instagram ?",
        answer:
          "Non. La page relie vos réseaux ; mettez son lien dans votre bio pour donner aux clientes les horaires et le rendez-vous.",
      },
    ],
    related: [
      { href: "/comparatifs/tiekmoi-vs-linktree", label: "tiekMoi ou Linktree ?" },
      { href: "/outils/lien-whatsapp", label: "Créer un lien WhatsApp" },
      { href: "/secteurs/institut-de-beaute", label: "Page pour un institut de beauté" },
    ],
  },
  {
    slug: "salle-de-sport",
    title: "La page de votre salle de sport, dans un QR code",
    metaTitle: "Page pour salle de sport au Cameroun, avec QR code",
    description:
      "Horaires, équipements en photos, séance d'essai sur WhatsApp et itinéraire : une page gratuite pour votre salle de sport à Douala ou Yaoundé.",
    query: "salle de sport douala",
    updated: UPDATED,
    eyebrow: "Secteur · Salle de sport",
    lead: "Une page tiekMoi montre vos équipements et vos cours en photos, vos horaires du matin tôt au soir tard, et ouvre une conversation WhatsApp pour réserver une séance d'essai.",
    sections: [
      {
        heading: "Vos clients vous cherchent déjà",
        id: "recherches",
        blocks: [
          {
            type: "demand",
            rows: [
              { query: "salle de sport douala", volume: 260 },
              { query: "salle de sport yaoundé", volume: 260 },
            ],
            note: SEARCH_SOURCE,
          },
          {
            type: "p",
            text: "Sur « salle de sport douala », 5 résultats sur 9 sont des pages Facebook, avec un bloc de carte : peu de pages claires, donc de la place pour la vôtre.",
          },
        ],
      },
      {
        heading: "Ce que la page montre",
        id: "contenu",
        blocks: [
          {
            type: "list",
            items: [
              "**Les horaires**, deux plages par jour si vous fermez à midi.",
              "**Les équipements et les cours** en photos.",
              "**La séance d'essai sur WhatsApp**, message prêt.",
              "**Vos formules** dans la description.",
            ],
          },
          googleCallout,
        ],
      },
      qrSteps,
    ],
    faq: [
      {
        question: "Puis-je afficher mes abonnements ?",
        answer: "Oui, dans la description de la page. Le paiement en ligne n'est pas prévu au lancement.",
      },
    ],
    related: [
      { href: "/outils/generateur-qr-code", label: "Générateur de QR code" },
      { href: "/guides/fiche-google-business-profile", label: "Créer sa fiche Google" },
    ],
  },
  {
    slug: "institut-de-beaute",
    title: "La page de votre institut de beauté, dans un QR code",
    metaTitle: "Page pour institut de beauté, spa et onglerie au Cameroun",
    description:
      "Soins en photos, rendez-vous sur WhatsApp, horaires et itinéraire : une page gratuite pour votre institut de beauté, spa ou onglerie.",
    query: "spa douala",
    updated: UPDATED,
    eyebrow: "Secteur · Institut de beauté, spa, onglerie",
    lead: "Une page tiekMoi présente vos soins en photos, vos horaires et votre adresse, et met la prise de rendez-vous à un geste sur WhatsApp. Le QR code se pose à l'accueil et sur vos cartes de fidélité.",
    sections: [
      {
        heading: "Vos clients vous cherchent déjà",
        id: "recherches",
        blocks: [
          {
            type: "demand",
            rows: [
              { query: "spa douala", volume: 140, difficulty: 21 },
              { query: "institut de beauté douala", volume: 70 },
              { query: "onglerie douala", volume: 20 },
              { query: "salon de beauté douala", volume: 20 },
            ],
            note: SEARCH_SOURCE,
          },
        ],
      },
      {
        heading: "Ce que la page montre",
        id: "contenu",
        blocks: [
          {
            type: "list",
            items: [
              "**Vos soins et réalisations** en photos.",
              "**Le rendez-vous sur WhatsApp**, message prêt.",
              "**Vos horaires**, avec le statut ouvert ou fermé.",
              "**Vos réseaux** et votre adresse.",
            ],
          },
          googleCallout,
        ],
      },
      qrSteps,
    ],
    faq: [
      {
        question: "Puis-je mettre ma carte de fidélité avec le QR code ?",
        answer:
          "Oui : imprimez le QR code de votre page au dos, la cliente retrouve vos horaires et vous écrit en un scan.",
      },
    ],
    related: [
      { href: "/secteurs/salon-de-coiffure", label: "Page pour un salon de coiffure" },
      { href: "/outils/carte-de-visite-qr", label: "Carte de visite QR" },
    ],
  },
];
