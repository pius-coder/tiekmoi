import { SEARCH_SOURCE } from "./sources";
import type { Article } from "./types";

/* Faits (validation Google, fonctions WhatsApp Business) revérifiés ce jour. */
const UPDATED = "2026-12-22";

/* Guides du lancement (seo/backlog.md §3 : rangs 1, 2 et 4). */

export const guides: Article[] = [
  {
    slug: "fiche-google-business-profile",
    title: "Créer sa fiche Google Business Profile (Google My Business) au Cameroun",
    metaTitle: "Créer sa fiche Google My Business au Cameroun : le guide",
    description:
      "Comment créer et valider gratuitement la fiche Google Business Profile de votre commerce au Cameroun, pour apparaître dans Google Maps : étapes, erreurs à éviter.",
    query: "google my business",
    updated: UPDATED,
    eyebrow: "Guide · Google Business Profile",
    lead: "La fiche **Google Business Profile** (l'ancien Google My Business) est **gratuite** : elle fait apparaître votre commerce dans Google Maps et dans le bloc de carte des recherches locales. Il faut un compte Google, le nom exact du commerce, une catégorie, une adresse ou une zone desservie et un numéro de téléphone, puis valider la fiche.",
    sections: [
      {
        heading: "Pourquoi c'est la première chose à faire",
        id: "pourquoi",
        blocks: [
          {
            type: "demand",
            rows: [
              { query: "google my business", volume: 22200, difficulty: 37 },
              { query: "google business profile", volume: 8100 },
              { query: "google business", volume: 1300, difficulty: 32 },
            ],
            note: SEARCH_SOURCE,
          },
          {
            type: "p",
            text: "Un bloc de carte s'affiche sur la plupart des recherches locales (« restaurant douala », « salle de sport yaoundé ») : seules les fiches Google y apparaissent.",
          },
        ],
      },
      {
        heading: "Créer la fiche, étape par étape",
        id: "etapes",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Ouvrir Google Business Profile",
                text: "Allez sur [google.com/business](https://www.google.com/business/) et connectez-vous avec un compte Google (créez-en un si besoin).",
              },
              {
                title: "Nommer le commerce",
                text: "Saisissez le **nom exact**, celui de votre enseigne, sans ajouter de ville ni de mots-clés.",
              },
              {
                title: "Choisir la catégorie principale",
                text: "La plus précise possible : « Restaurant camerounais » plutôt que « Restaurant ».",
              },
              {
                title: "Indiquer l'adresse ou la zone",
                text: "Placez le repère sur la carte au bon endroit. Si vous vous déplacez chez les clients, choisissez une **zone desservie** : l'adresse peut alors rester masquée.",
              },
              {
                title: "Ajouter téléphone et site",
                text: "Votre numéro, et en site web le lien de votre page tiekMoi ou votre [lien WhatsApp](/outils/lien-whatsapp).",
              },
              {
                title: "Valider la fiche",
                text: "Google choisit la méthode : appel ou SMS, email, vidéo du lieu, appel vidéo ou courrier. Comptez de quelques minutes (appel, email) à une ou deux semaines (vidéo examinée, courrier). Pour la vidéo, filmez au moins 30 secondes : l'enseigne, la rue, l'intérieur.",
              },
              {
                title: "Compléter",
                text: "Horaires (y compris jours fériés), photos de la façade et de l'intérieur, description, puis répondez aux avis.",
              },
            ],
          },
        ],
      },
      {
        heading: "Les erreurs qui coûtent la place",
        id: "erreurs",
        blocks: [
          {
            type: "list",
            items: [
              "**Ajouter des mots-clés au nom** (« Salon X coiffure Douala pas cher ») : contraire aux règles de Google, la fiche peut être suspendue.",
              "**Créer deux fiches** pour le même lieu : fusionnez-les ou supprimez le doublon.",
              "**Un repère mal placé** : les clients arrivent au mauvais carrefour. Vérifiez sur la carte satellite.",
              "**Des horaires faux** : un client qui trouve porte close laisse souvent un avis négatif.",
            ],
          },
        ],
      },
      {
        heading: "Fiche Google et page tiekMoi",
        id: "avec-tiekmoi",
        blocks: [
          {
            type: "p",
            text: "Les deux se complètent : la fiche vous fait trouver sur Maps, la page réunit vos photos, vos horaires, WhatsApp et vos réseaux en un lien à partager partout. Mettez le lien de la page dans le champ « site web » de la fiche.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "La fiche Google Business Profile est-elle gratuite ?",
        answer: "Oui, la création et la gestion de la fiche sont gratuites.",
      },
      {
        question: "Google My Business et Google Business Profile, c'est pareil ?",
        answer: "Oui. Google a renommé Google My Business en Google Business Profile en 2021 ; le produit est le même.",
      },
      {
        question: "Faut-il une adresse pour avoir une fiche ?",
        answer: "Non. Si vous servez vos clients chez eux, déclarez une zone desservie et masquez l'adresse.",
      },
      {
        question: "Combien de temps prend la validation ?",
        answer:
          "Selon la méthode choisie par Google : de quelques minutes (appel, SMS, email) à une ou deux semaines (vidéo examinée, courrier).",
      },
    ],
    related: [
      { href: "/outils/lien-whatsapp", label: "Créer un lien WhatsApp" },
      { href: "/guides/whatsapp-business", label: "WhatsApp ou WhatsApp Business ?" },
      { href: "/secteurs", label: "Pages par métier" },
    ],
  },
  {
    slug: "whatsapp-business",
    title: "WhatsApp ou WhatsApp Business : la différence pour un commerce",
    metaTitle: "WhatsApp ou WhatsApp Business : quelle différence ?",
    description:
      "WhatsApp Business est gratuit et ajoute un profil professionnel, un catalogue, des réponses rapides et des messages automatiques. Différences, passage d'une appli à l'autre et pièges.",
    query: "différence entre whatsapp et whatsapp business",
    updated: UPDATED,
    eyebrow: "Guide · WhatsApp Business",
    lead: "Les deux applis sont **gratuites** et éditées par Meta. **WhatsApp Business** ajoute ce qu'il faut à un commerce : un profil avec adresse, horaires et description, un **catalogue** de produits, des **réponses rapides**, des messages d'accueil et d'absence automatiques, et des étiquettes pour trier les clients.",
    sections: [
      {
        heading: "Les différences, en un tableau",
        id: "differences",
        blocks: [
          {
            type: "table",
            head: ["", "WhatsApp", "WhatsApp Business"],
            rows: [
              ["Prix de l'appli", "Gratuit", "Gratuit"],
              ["Profil", "Nom, photo, statut", "Adresse, horaires, catégorie, description, site, email"],
              ["Catalogue de produits", "Non", "Oui"],
              ["Réponses rapides", "Non", "Oui (raccourcis « / »)"],
              ["Message d'accueil et d'absence", "Non", "Oui, automatiques"],
              ["Étiquettes de clients", "Non", "Oui"],
              ["Lien wa.me et QR code", "Oui", "Oui"],
            ],
            note: "Vérifié en décembre 2026. Meta fait évoluer ses applications.",
          },
          {
            type: "demand",
            rows: [
              { query: "whatsapp business", volume: 33100, difficulty: 69 },
              { query: "catalogue whatsapp business", volume: 10 },
            ],
            note: SEARCH_SOURCE,
          },
        ],
      },
      {
        heading: "Passer à WhatsApp Business sans perdre ses conversations",
        id: "passer",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Sauvegardez",
                text: "Dans WhatsApp, faites une sauvegarde des discussions (Réglages, Discussions, Sauvegarde).",
              },
              {
                title: "Installez WhatsApp Business",
                text: "Depuis le Play Store ou l'App Store, puis indiquez le même numéro.",
              },
              {
                title: "Acceptez le transfert",
                text: "L'appli propose de reprendre le numéro et l'historique. Un même numéro ne peut pas être actif sur les deux applis en même temps.",
              },
              {
                title: "Remplissez le profil",
                text: "Adresse, horaires, catégorie, description et lien de votre page.",
              },
            ],
          },
        ],
      },
      {
        heading: "WhatsApp Business et la plateforme WhatsApp Business",
        id: "plateforme",
        blocks: [
          {
            type: "p",
            text: "À ne pas confondre : la **plateforme WhatsApp Business** (l'API) sert aux entreprises qui branchent WhatsApp à leurs logiciels, via un prestataire, et elle est payante. Pour un commerce, l'**appli** gratuite suffit.",
          },
        ],
      },
      {
        heading: "Le lien qui ouvre la conversation",
        id: "lien",
        blocks: [
          {
            type: "p",
            text: "Avec l'une ou l'autre appli, un lien wa.me ouvre la conversation avec votre numéro, et peut contenir un message prêt. [Créez le vôtre ici](/outils/lien-whatsapp), avec son QR code.",
          },
        ],
      },
    ],
    faq: [
      {
        question: "WhatsApp Business est-il payant ?",
        answer: "Non, l'application est gratuite. Seule la plateforme (API) pour les grandes intégrations est payante.",
      },
      {
        question: "Puis-je garder mon numéro ?",
        answer:
          "Oui, WhatsApp Business reprend votre numéro et vos discussions. Il n'est plus actif dans WhatsApp ensuite.",
      },
      {
        question: "Peut-on utiliser WhatsApp Business sur ordinateur ?",
        answer: "Oui, avec WhatsApp Web ou l'application de bureau, liées au téléphone.",
      },
    ],
    related: [
      { href: "/outils/lien-whatsapp", label: "Créer un lien WhatsApp" },
      { href: "/guides/fiche-google-business-profile", label: "Créer sa fiche Google" },
      { href: "/secteurs/restaurant", label: "Page pour un restaurant" },
    ],
  },
  {
    slug: "qr-code-menu-restaurant",
    title: "QR code pour le menu d'un restaurant : comment faire",
    metaTitle: "QR code menu restaurant : le guide pas à pas",
    description:
      "Mettre le menu de votre restaurant derrière un QR code : où héberger le menu, quel QR code choisir, taille d'impression, erreurs à éviter.",
    query: "qr code menu restaurant",
    updated: UPDATED,
    eyebrow: "Guide · Menu QR code",
    lead: "Mettez le menu en ligne à une adresse que **vous contrôlez** (une page, un PDF léger, des photos), créez un QR code vers cette adresse, imprimez-le en **3 cm au moins**, testez-le avec deux téléphones, puis posez-le sur chaque table. Quand les prix changent, vous mettez à jour le menu, pas le QR code.",
    sections: [
      {
        heading: "Les étapes",
        id: "etapes",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Mettre le menu en ligne",
                text: "Photos nettes des plats et des prix, ou un PDF de moins de 1 Mo : vos clients sont souvent en 3G.",
              },
              {
                title: "Choisir une adresse stable",
                text: "Votre page tiekMoi ou votre site. Évitez un lien temporaire de stockage qui peut changer.",
              },
              {
                title: "Créer le QR code",
                text: "Avec un [générateur sans expiration](/outils/generateur-qr-code) : il écrit l'adresse dans le QR, sans service intermédiaire.",
              },
              {
                title: "Imprimer et tester",
                text: "3 cm minimum sur un chevalet, sombre sur fond clair, marge blanche. Testez avec un Android et un iPhone.",
              },
              { title: "Le poser partout", text: "Tables, comptoir, vitrine, sacs et cartes de livraison." },
            ],
          },
        ],
      },
      {
        heading: "Les erreurs fréquentes",
        id: "erreurs",
        blocks: [
          {
            type: "list",
            items: [
              "**Un QR « dynamique » d'essai** : certains générateurs font passer le QR par leur serveur et le coupent à la fin de l'essai. Tous les chevalets sont alors à réimprimer.",
              "**Un PDF de 15 Mo** : il ne s'ouvre pas sur une connexion lente.",
              "**Un QR trop petit ou plastifié brillant** : le reflet empêche la lecture.",
              "**Des prix pas à jour** : le client compare avec l'addition.",
            ],
          },
        ],
      },
      {
        heading: "Ce que cherchent les restaurateurs",
        id: "recherches",
        blocks: [
          {
            type: "demand",
            rows: [
              { query: "qr code menu restaurant", volume: 10 },
              { query: "menu digital", volume: 10 },
              { query: "qr code restaurant", volume: 10 },
            ],
            note: SEARCH_SOURCE,
          },
          {
            type: "p",
            text: "La demande reste faible au Cameroun : c'est un avantage pour les premiers restaurants qui s'y mettent. Celle des clients, elle, est forte : « restaurant douala » est tapé 2 900 fois par mois ([page restaurant](/secteurs/restaurant)).",
          },
        ],
      },
    ],
    faq: [
      {
        question: "Un QR code de menu est-il payant ?",
        answer:
          "Non. Un QR code statique est gratuit et ne périme pas ; seul l'hébergement du menu peut coûter, et une page tiekMoi sera gratuite.",
      },
      {
        question: "Faut-il une appli pour scanner ?",
        answer: "Non. L'appareil photo des téléphones Android et iPhone récents lit les QR codes.",
      },
    ],
    related: [
      { href: "/outils/generateur-qr-code", label: "Générateur de QR code" },
      { href: "/secteurs/restaurant", label: "Page pour un restaurant" },
    ],
  },
];
