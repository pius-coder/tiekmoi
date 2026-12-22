import type { Article } from "./types";

/*
 * Pages légales. Elles décrivent ce que le site fait aujourd'hui (liste d'attente, outils
 * calculés dans le navigateur), pas le futur SaaS : à compléter quand les comptes ouvrent.
 *
 * À COMPLÉTER AVANT LA PRODUCTION (docs/tasks/README.md) : l'identité de l'éditeur dans les
 * mentions légales. Le propriétaire a choisi contact@tiekmoi.com comme adresse publique.
 */

export const CONTACT_EMAIL = "contact@tiekmoi.com";

const contact = `[${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL})`;
const UPDATED_LEGAL = "2026-12-22";

export const legal: Article[] = [
  {
    slug: "confidentialite",
    title: "Confidentialité",
    metaTitle: "Politique de confidentialité",
    description:
      "Ce que tiekMoi enregistre (votre email si vous rejoignez la liste d'attente), pourquoi, combien de temps, et comment le faire supprimer.",
    updated: UPDATED_LEGAL,
    eyebrow: "Légal · Confidentialité",
    lead: `tiekMoi n'enregistre que ce que vous saisissez dans le formulaire de liste d'attente : votre **email**, et si vous le souhaitez votre activité et votre ville. Pour le faire supprimer, écrivez à ${contact}.`,
    cta: "none",
    sections: [
      {
        heading: "Ce que nous enregistrons",
        id: "donnees",
        blocks: [
          {
            type: "table",
            head: ["Donnée", "Obligatoire", "Pourquoi"],
            rows: [
              ["Email", "Oui", "Vous prévenir de l'ouverture de tiekMoi"],
              ["Activité et ville", "Non", "Savoir à quels métiers et à quelles villes ouvrir d'abord"],
              ["Page d'où vous vous êtes inscrit", "Automatique", "Comprendre ce qui intéresse les visiteurs"],
              ["Date de votre accord", "Automatique", "Garder la preuve de votre consentement"],
            ],
          },
          {
            type: "p",
            text: "Le traitement repose sur votre **consentement** : la case à cocher du formulaire. Vous pouvez le retirer à tout moment.",
          },
        ],
      },
      {
        heading: "Ce que nous n'enregistrons pas",
        id: "pas-de-donnees",
        blocks: [
          {
            type: "list",
            items: [
              "**Ce que vous tapez dans les outils gratuits** (QR code, lien WhatsApp, carte de visite) : tout est calculé dans votre navigateur et n'est jamais envoyé.",
              "**Aucun cookie publicitaire** ni traceur tiers.",
              "Votre navigateur garde seulement vos réglages (thème clair ou sombre, vibrations) dans son stockage local.",
            ],
          },
        ],
      },
      {
        heading: "Où, et combien de temps",
        id: "conservation",
        blocks: [
          {
            type: "p",
            text: "Les inscriptions sont stockées dans une base de données hébergée par Cloudflare. Elles ne sont ni vendues ni transmises à des tiers à des fins commerciales. Elles sont supprimées sur demande, et au plus tard **12 mois après l'ouverture** du service.",
          },
          {
            type: "p",
            text: "Comme tout hébergeur, Cloudflare traite des données techniques (adresse IP, journaux de requêtes) pour faire fonctionner et protéger le site.",
          },
        ],
      },
      {
        heading: "Vos droits",
        id: "droits",
        blocks: [
          {
            type: "p",
            text: `Vous pouvez demander à consulter, corriger ou supprimer vos données, ou retirer votre accord, en écrivant à ${contact}. Chaque email que nous enverrons contiendra aussi un lien de désinscription.`,
          },
        ],
      },
    ],
  },
  {
    slug: "mentions",
    title: "Mentions légales",
    metaTitle: "Mentions légales",
    description: "Éditeur, hébergeur et contact du site tiekmoi.com.",
    updated: UPDATED_LEGAL,
    eyebrow: "Légal · Mentions",
    lead: `Le site tiekmoi.com présente tiekMoi, un service en préparation. Pour toute question : ${contact}.`,
    cta: "none",
    sections: [
      {
        heading: "Éditeur",
        id: "editeur",
        blocks: [
          {
            type: "callout",
            title: "Informations à compléter",
            text: "Le nom ou la raison sociale de l'éditeur, son adresse, son numéro d'immatriculation et le nom du responsable de la publication seront publiés ici avant l'ouverture du service.",
          },
        ],
      },
      {
        heading: "Hébergeur",
        id: "hebergeur",
        blocks: [
          {
            type: "p",
            text: "Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis. [cloudflare.com](https://www.cloudflare.com/)",
          },
        ],
      },
      {
        heading: "Crédits et sources",
        id: "credits",
        blocks: [
          {
            type: "list",
            items: [
              "Carte du Cameroun et de ses régions : d'après **Natural Earth** (domaine public).",
              "Police : **Mona Sans** (GitHub, licence SIL Open Font). Icônes : **Solar**.",
              "Motifs inspirés de l'étoffe **ndop** des Grassfields, redessinés pour tiekMoi.",
              "Volumes de recherche : Google Ads via DataForSEO, et Serpstat, relevés en décembre 2026.",
              "Les marques citées dans les comparatifs et les guides appartiennent à leurs propriétaires.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "conditions",
    title: "Conditions d'utilisation",
    metaTitle: "Conditions d'utilisation",
    description:
      "Conditions d'utilisation du site, de la liste d'attente et des outils gratuits de tiekMoi avant l'ouverture du service.",
    updated: UPDATED_LEGAL,
    eyebrow: "Légal · Conditions",
    lead: "Ces conditions couvrent le site, la liste d'attente et les outils gratuits, **avant l'ouverture** des comptes tiekMoi. Des conditions propres au service seront publiées à son ouverture.",
    cta: "none",
    sections: [
      {
        heading: "Outils gratuits",
        id: "outils",
        blocks: [
          {
            type: "p",
            text: "Le générateur de QR code, la carte de visite QR et le lien WhatsApp sont gratuits et fournis en l'état. Vérifiez toujours un QR code avec un téléphone avant de l'imprimer : tiekMoi ne prend pas en charge les frais d'une réimpression.",
          },
        ],
      },
      {
        heading: "Usages interdits",
        id: "interdits",
        blocks: [
          {
            type: "list",
            items: [
              "Créer un QR code ou un lien qui trompe la personne qui le scanne (hameçonnage, fausse page de paiement).",
              "Inscrire l'email d'une autre personne sans son accord.",
              "Tenter de perturber le site ou d'en extraire massivement le contenu.",
            ],
          },
        ],
      },
      {
        heading: "Liste d'attente",
        id: "liste",
        blocks: [
          {
            type: "p",
            text: "S'inscrire à la liste d'attente n'engage à rien et ne garantit pas une date d'ouverture. Le détail des données enregistrées est dans la [politique de confidentialité](/legal/confidentialite).",
          },
        ],
      },
    ],
  },
];
