import { SEARCH_SOURCE, UPDATED } from "./sources";
import type { Article } from "./types";

/* Outils gratuits (seo/backlog.md §1), dans l'ordre de priorité. Titres bilingues : le volume
   est sur les formes anglaises (« qr code generator » 720, « business card » 140). */

export const outils: Article[] = [
  {
    slug: "carte-de-visite-qr",
    title: "Carte de visite avec QR code, gratuite",
    metaTitle: "Carte de visite QR code gratuite · Business card",
    description:
      "Créez gratuitement une carte de visite avec QR code : vos clients scannent et enregistrent votre contact (nom, téléphone, WhatsApp, email) en une seconde.",
    query: "carte de visite",
    updated: UPDATED,
    eyebrow: "Outil gratuit · Carte de visite",
    lead: "Remplissez vos coordonnées : l'outil produit un **QR code de contact** (vCard) à imprimer sur votre carte de visite. Scanné avec l'appareil photo d'un téléphone, il propose d'enregistrer votre nom, votre numéro, votre WhatsApp et votre email, sans rien recopier.",
    sections: [
      {
        heading: "Ce que les gens cherchent",
        id: "recherches",
        blocks: [
          {
            type: "demand",
            rows: [
              { query: "carte de visite", volume: 720, difficulty: 38 },
              { query: "carte de visite professionnelle", volume: 260, difficulty: 37 },
              { query: "modèle carte de visite", volume: 210, difficulty: 29 },
              { query: "business card", volume: 140, difficulty: 41 },
              { query: "carte de visite design", volume: 110 },
            ],
            note: SEARCH_SOURCE,
          },
        ],
      },
      {
        heading: "Comment l'utiliser",
        id: "mode-emploi",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Saisissez vos coordonnées",
                text: "Nom, fonction, entreprise, téléphone, WhatsApp, email, site ou page tiekMoi. Seul le nom est obligatoire.",
              },
              {
                title: "Téléchargez le QR code",
                text: "En **SVG** pour l'imprimeur (net à toutes les tailles) ou en **PNG** pour un fichier rapide. Le contact .vcf peut aussi s'envoyer par WhatsApp.",
              },
              {
                title: "Faites-le imprimer",
                text: "Au moins **2,5 cm de côté** sur la carte, en sombre sur fond clair, avec une marge blanche autour. Testez avec deux téléphones avant de lancer l'impression.",
              },
            ],
          },
        ],
      },
      {
        heading: "QR de contact ou QR vers une page ?",
        id: "contact-ou-page",
        blocks: [
          {
            type: "table",
            head: ["", "QR de contact (vCard)", "QR vers votre page"],
            rows: [
              [
                "Ce que voit le client",
                "« Ajouter aux contacts »",
                "Votre page : photos, horaires, WhatsApp, itinéraire",
              ],
              ["Modifiable après impression", "Non : il faut réimprimer", "Oui : la page change, le QR reste"],
              ["Fonctionne sans Internet", "Oui", "Non"],
              ["Scans comptés", "Non", "Oui, avec un lien court tiekMoi (bientôt)"],
            ],
          },
          {
            type: "p",
            text: "Beaucoup de commerces mettent les deux : le contact au dos de la carte, la page au recto. Pour une vitrine ou un flyer, utilisez plutôt le [générateur de QR code](/outils/generateur-qr-code) vers votre page.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "La carte de visite QR est-elle gratuite ?",
        answer:
          "Oui. L'outil est gratuit, sans inscription, et le QR code ne périme pas : il contient directement vos coordonnées.",
      },
      {
        question: "Mes informations sont-elles enregistrées ?",
        answer: "Non. Tout est calculé dans votre navigateur ; rien n'est envoyé à tiekMoi.",
      },
      {
        question: "Quelle taille pour le QR code sur une carte ?",
        answer:
          "Au moins 2,5 cm de côté pour une carte au format 85 × 55 mm, avec une marge blanche d'au moins 2 mm tout autour.",
      },
    ],
    related: [
      { href: "/outils/generateur-qr-code", label: "Générateur de QR code" },
      { href: "/outils/lien-whatsapp", label: "Créer un lien WhatsApp" },
      { href: "/comparatifs/alternatives-linktree", label: "Les alternatives à Linktree" },
    ],
  },
  {
    slug: "generateur-qr-code",
    title: "Générateur de QR code gratuit · QR code generator",
    metaTitle: "Générateur de QR code gratuit · QR code generator",
    description:
      "Générez un QR code gratuit pour un lien, un texte, votre Wi-Fi ou votre WhatsApp. Téléchargement PNG et SVG, sans inscription, sans date d'expiration.",
    query: "qr code generator",
    updated: UPDATED,
    eyebrow: "Outil gratuit · QR code",
    lead: "Choisissez ce que le QR code doit ouvrir (un lien, un texte, votre Wi-Fi ou votre WhatsApp) : il s'affiche aussitôt et se télécharge en **PNG** ou en **SVG**. Gratuit, sans inscription, et il ne cesse jamais de fonctionner, car il ne passe par aucun service intermédiaire.",
    sections: [
      {
        heading: "Ce que les gens cherchent",
        id: "recherches",
        blocks: [
          {
            type: "demand",
            rows: [
              { query: "qr code", volume: 880 },
              { query: "qr code generator", volume: 720, difficulty: 50 },
              { query: "qr code gratuit", volume: 110 },
              { query: "générateur qr code gratuit", volume: 50 },
              { query: "créer un qr code", volume: 40 },
            ],
            note: SEARCH_SOURCE,
          },
        ],
      },
      {
        heading: "Quel QR code pour quel usage",
        id: "usages",
        blocks: [
          {
            type: "table",
            head: ["Type", "Exemple", "Où le poser"],
            rows: [
              ["Lien", "Votre page tiekMoi, votre fiche Google, un menu en ligne", "Vitrine, flyers, emballages"],
              ["Wi-Fi", "Le réseau du maquis ou de l'hôtel", "Tables, chambres, réception"],
              ["WhatsApp", "La conversation avec votre numéro", "Comptoir, cartes, véhicules"],
              ["Texte", "Un code promo, des horaires", "Affiches, tickets"],
            ],
          },
        ],
      },
      {
        heading: "Un QR code qui dure",
        id: "qr-qui-dure",
        blocks: [
          {
            type: "list",
            items: [
              "**Statique, donc sans fin** : ce générateur écrit le contenu dans le QR code lui-même. Certains générateurs « gratuits » créent un QR qui passe par leur serveur et cesse de marcher à la fin d'un essai.",
              "**Imprimez en SVG** : le fichier reste net sur une bâche ou une vitrine.",
              "**Contraste** : sombre sur fond clair, jamais l'inverse ; gardez une marge blanche autour.",
              "**Taille** : au moins 2,5 cm pour une carte, 10 cm pour une affiche lue à 1 mètre.",
            ],
          },
          {
            type: "callout",
            title: "QR code suivi : bientôt",
            text: "Avec un compte tiekMoi, chaque QR passera par un lien court : vous saurez combien de clients scannent la vitrine, les flyers ou les tables, et vous pourrez changer la destination sans réimprimer.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Ce QR code est-il vraiment gratuit et sans limite ?",
        answer:
          "Oui. Il est calculé dans votre navigateur et ne dépend d'aucun abonnement : il fonctionnera tant que le lien qu'il contient existe.",
      },
      {
        question: "PNG ou SVG ?",
        answer:
          "SVG pour l'impression (il s'agrandit sans flou), PNG pour l'envoyer par WhatsApp ou le mettre dans un document.",
      },
      {
        question: "Comment faire un QR code pour mon Wi-Fi ?",
        answer:
          "Choisissez « Wi-Fi », saisissez le nom du réseau et le mot de passe. Les téléphones Android et iPhone récents proposent de se connecter dès le scan.",
      },
    ],
    related: [
      { href: "/guides/qr-code-menu-restaurant", label: "QR code pour un menu de restaurant" },
      { href: "/outils/carte-de-visite-qr", label: "Carte de visite QR" },
      { href: "/outils/lien-whatsapp", label: "Créer un lien WhatsApp" },
    ],
  },
  {
    slug: "lien-whatsapp",
    title: "Créer un lien WhatsApp gratuit · WhatsApp link",
    metaTitle: "Créer un lien WhatsApp (wa.me) gratuit · WhatsApp link",
    description:
      "Créez un lien WhatsApp wa.me avec un message déjà écrit, et son QR code. Indicatif +237 inclus, gratuit et sans inscription.",
    query: "lien whatsapp",
    updated: UPDATED,
    eyebrow: "Outil gratuit · WhatsApp",
    lead: "Un lien WhatsApp a la forme **wa.me/237XXXXXXXXX** : un clic ouvre la conversation avec votre numéro, avec un message déjà écrit si vous en ajoutez un. Saisissez votre numéro : le lien et son QR code sont prêts à copier et à imprimer.",
    sections: [
      {
        heading: "Ce que les gens cherchent",
        id: "recherches",
        blocks: [
          {
            type: "demand",
            rows: [
              { query: "whatsapp link", volume: 260, difficulty: 29 },
              { query: "lien whatsapp", volume: 140, difficulty: 14 },
              { query: "qr code whatsapp", volume: 40 },
              { query: "créer un lien whatsapp", volume: 20 },
            ],
            note: SEARCH_SOURCE,
          },
        ],
      },
      {
        heading: "Où mettre votre lien",
        id: "ou-le-mettre",
        blocks: [
          {
            type: "list",
            items: [
              "Dans la **bio Instagram et TikTok** et sur votre page Facebook (bouton « Envoyer un message »).",
              "Dans votre **fiche Google Business Profile**, champ site web ou réservation ([guide](/guides/fiche-google-business-profile)).",
              "Sur vos **flyers et votre vitrine**, sous forme de QR code.",
              "Dans vos **statuts WhatsApp** et vos messages de groupe.",
            ],
          },
        ],
      },
      {
        heading: "Le message prêt : ce qui fait la différence",
        id: "message-pret",
        blocks: [
          {
            type: "p",
            text: "Un client qui ouvre une conversation vide hésite. Un message prêt (« Bonjour, je viens de votre page, je voudrais commander… ») lui donne le premier mot. Gardez-le court : il reste modifiable avant l'envoi.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Faut-il WhatsApp Business pour avoir un lien wa.me ?",
        answer:
          "Non. Le lien marche avec WhatsApp comme avec WhatsApp Business. La différence entre les deux applis est expliquée dans [ce guide](/guides/whatsapp-business).",
      },
      {
        question: "Mon numéro est-il visible ?",
        answer:
          "Oui : le lien contient votre numéro, comme une carte de visite. Utilisez un numéro professionnel si vous préférez.",
      },
      {
        question: "Le lien expire-t-il ?",
        answer: "Non. Un lien wa.me fonctionne tant que le numéro a un compte WhatsApp.",
      },
    ],
    related: [
      { href: "/guides/whatsapp-business", label: "WhatsApp ou WhatsApp Business ?" },
      { href: "/outils/generateur-qr-code", label: "Générateur de QR code" },
      { href: "/secteurs/restaurant", label: "Page pour un restaurant" },
    ],
  },
];
