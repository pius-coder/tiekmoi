import { SEARCH_SOURCE } from "./sources";
import type { Article } from "./types";

/* Offres des autres outils revérifiées ce jour. */
const UPDATED = "2026-12-22";

/* Comparatifs du lancement (seo/backlog.md §4 : rangs 1 et 2). Comparaison loyale : on ne
   décrit les autres outils que par ce qui est public et vérifiable, avec la date du relevé. */

export const comparatifs: Article[] = [
  {
    slug: "tiekmoi-vs-linktree",
    title: "tiekMoi ou Linktree : lequel pour un commerce ?",
    metaTitle: "tiekMoi ou Linktree : la comparaison pour un commerce",
    description:
      "Linktree regroupe des liens pour une bio ; tiekMoi est la page d'un commerce : horaires et statut ouvert, WhatsApp, itinéraire, photos et QR code. Comparaison point par point.",
    query: "linktree",
    updated: UPDATED,
    eyebrow: "Comparatif · Linktree",
    lead: "**Linktree** est une page de liens pensée pour la bio d'un créateur sur les réseaux sociaux. **tiekMoi** est la page d'un commerce : horaires et statut « ouvert maintenant », WhatsApp avec message prêt, appel, itinéraire, photos et QR code pour la vitrine, en français et en FCFA. Pour un commerce avec pignon sur rue, tiekMoi ; pour un créateur qui renvoie vers plusieurs réseaux et ventes en ligne, Linktree.",
    sections: [
      {
        heading: "Point par point",
        id: "comparaison",
        blocks: [
          {
            type: "table",
            head: ["", "tiekMoi", "Linktree"],
            rows: [
              ["Pensé pour", "Commerces et services locaux", "Créateurs et marques sur les réseaux"],
              ["Horaires et « ouvert maintenant »", "Oui, à l'heure de Douala", "Pas dans la liste de ses offres"],
              ["WhatsApp avec message prêt", "Oui, bouton principal", "Possible par un lien ajouté"],
              ["Itinéraire et carte", "Oui", "Possible par un lien ajouté"],
              ["QR code", "Oui, pour la vitrine et les flyers ; suivi des scans (bientôt)", "Oui, QR code de la page"],
              [
                "Prix",
                "Plan gratuit ; offres à venir en FCFA",
                "Plan gratuit, puis 7 $, 14 $ ou 30 $ par mois (paiement annuel)",
              ],
            ],
            note: "Linktree : page d'offres linktr.ee/s/pricing consultée le 22 décembre 2026. Les prix peuvent changer.",
          },
          {
            type: "demand",
            rows: [
              { query: "linktree", volume: 880 },
              { query: "linktree gratuit", volume: 10 },
              { query: "linktree c'est quoi", volume: 10 },
            ],
            note: SEARCH_SOURCE,
          },
        ],
      },
      {
        heading: "Quand choisir lequel",
        id: "choisir",
        blocks: [
          {
            type: "list",
            items: [
              "**Vous recevez des clients** (restaurant, salon, boutique, hôtel) : tiekMoi, pour les horaires, l'itinéraire et le QR de vitrine.",
              "**Vous vendez surtout en ligne** et renvoyez vers dix réseaux : Linktree fait bien ce travail.",
              "**Les deux** : rien n'empêche de mettre le lien de votre page tiekMoi dans votre Linktree.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "C'est quoi un Linktree ?",
        answer: "Une page qui regroupe plusieurs liens, faite pour être mise dans la bio Instagram ou TikTok.",
      },
      {
        question: "Linktree est-il gratuit ?",
        answer:
          "Oui, il a un plan gratuit avec des liens simples illimités. Ses offres payantes vont de 7 à 30 dollars par mois en paiement annuel (relevé du 22 décembre 2026).",
      },
      {
        question: "tiekMoi est-il gratuit ?",
        answer:
          "Oui : le plan gratuit comprend 3 pages, 250 Mo de photos, 25 liens courts et QR codes et 90 jours de statistiques.",
      },
    ],
    related: [
      { href: "/comparatifs/alternatives-linktree", label: "Les alternatives à Linktree" },
      { href: "/outils/lien-whatsapp", label: "Créer un lien WhatsApp" },
      { href: "/tarifs", label: "Tarifs de tiekMoi" },
    ],
  },
  {
    slug: "alternatives-linktree",
    title: "Les alternatives à Linktree pour un commerce au Cameroun",
    metaTitle: "Alternatives à Linktree : 6 options comparées",
    description:
      "Lien en bio, page d'entreprise, mini-site : six alternatives à Linktree et ce que chacune fait le mieux, pour un commerce au Cameroun.",
    query: "alternative linktree",
    updated: UPDATED,
    eyebrow: "Comparatif · Alternatives",
    lead: "La bonne alternative dépend de ce que vos clients doivent trouver. Pour **un commerce** : une page avec horaires, WhatsApp et itinéraire (tiekMoi) et une fiche Google. Pour **un créateur** : Beacons ou Linktree. Pour **un mini-site** : Carrd. Et Instagram accepte désormais plusieurs liens dans la bio.",
    sections: [
      {
        heading: "Six options",
        id: "options",
        blocks: [
          {
            type: "table",
            head: ["Outil", "Ce qu'il fait le mieux", "À savoir"],
            rows: [
              [
                "tiekMoi",
                "La page d'un commerce : horaires, statut ouvert, WhatsApp, itinéraire, QR de vitrine",
                "Gratuit, en français ; ouverture prochaine",
              ],
              [
                "Linktree",
                "La liste de liens d'une bio",
                "Plan gratuit, offres en dollars ([comparaison](/comparatifs/tiekmoi-vs-linktree))",
              ],
              ["Beacons", "Les créateurs : liens, boutique, emails, kit média", "Orienté créateurs de contenu"],
              ["Carrd", "Un mini-site d'une page, très personnalisable", "Demande plus de mise en page"],
              ["Liens de la bio Instagram", "Plusieurs liens directement dans le profil", "Seulement sur Instagram"],
              [
                "Fiche Google Business Profile",
                "Apparaître dans Google Maps",
                "Complète une page, ne la remplace pas ([guide](/guides/fiche-google-business-profile))",
              ],
            ],
            note: "Vérifié en décembre 2026 sur les pages publiques de ces outils et des comparatifs récents.",
          },
          {
            type: "demand",
            rows: [
              { query: "beacons ai", volume: 110 },
              { query: "alternative linktree", volume: 10 },
              { query: "lien en bio", volume: 10 },
            ],
            note: SEARCH_SOURCE,
          },
        ],
      },
      {
        heading: "Comment choisir",
        id: "choisir",
        blocks: [
          {
            type: "list",
            items: [
              "**Vos clients viennent sur place ?** Il leur faut l'heure, l'adresse et un moyen de vous écrire.",
              "**Ils paient en Mobile Money ?** Un outil facturé en dollars par carte bancaire complique tout.",
              "**Ils sont sur WhatsApp ?** Le bouton principal doit ouvrir la conversation, avec un message prêt.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        question: "Existe-t-il une alternative gratuite à Linktree ?",
        answer:
          "Oui : tiekMoi aura un plan gratuit, Linktree et Beacons ont aussi le leur, et Instagram permet plusieurs liens dans la bio.",
      },
      {
        question: "Quelle alternative pour un restaurant ?",
        answer:
          "Une page avec menu en photos, horaires, WhatsApp et itinéraire, plus une fiche Google : voir la [page restaurant](/secteurs/restaurant).",
      },
    ],
    related: [
      { href: "/comparatifs/tiekmoi-vs-linktree", label: "tiekMoi ou Linktree ?" },
      { href: "/outils/carte-de-visite-qr", label: "Carte de visite QR" },
    ],
  },
];
