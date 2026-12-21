import type { PublicPage } from "./types";

/*
 * Fiches de démonstration réalistes (Cameroun) exposées sur /b/[slug] en attendant la mise en
 * place de Cloudflare D1 et du DAL (docs/architecture/05-merise.md).
 * Marquées seoNoindex: true pour éviter d'indexer des établissements fictifs sur Google.
 */
export const DEMO_PUBLIC_PAGES: readonly PublicPage[] = [
  {
    id: "demo-patisserie-saint-michel",
    slug: "patisserie-saint-michel",
    style: "profil",
    name: "Pâtisserie Saint-Michel",
    tagline: "Pains chauds, viennoiseries maison et gâteaux sur commande à Akwa.",
    category: "Boulangerie · Pâtisserie",
    schemaType: "Bakery",
    city: "Douala",
    neighborhood: "Akwa",
    description:
      "Chaque matin dès 6 h 30, nos boulangers sortent baguettes croustillantes, croissants au beurre et brioches dorées. Nous préparons aussi vos gâteaux d'anniversaire, mariages et pauses café d'entreprise sur mesure.\n\nCommandez directement sur WhatsApp : notre équipe confirme et répond en moins d'une heure.",
    accent: "#3047b8",
    ndopSeed: 8,
    phone: "+237 6 99 12 34 56",
    whatsapp: "+237 6 99 12 34 56",
    whatsappMessage: "Bonjour Pâtisserie Saint-Michel, je souhaite passer une commande.",
    email: "commandes@saint-michel-akwa.cm",
    website: "https://tiekmoi.com/b/patisserie-saint-michel",
    address: "Rue Joss, face Pharmacie d'Akwa",
    timezone: "Africa/Douala",
    hours: [
      { day: 1, ranges: [{ open: "06:30", close: "19:30" }] },
      { day: 2, ranges: [{ open: "06:30", close: "19:30" }] },
      { day: 3, ranges: [{ open: "06:30", close: "19:30" }] },
      { day: 4, ranges: [{ open: "06:30", close: "19:30" }] },
      { day: 5, ranges: [{ open: "06:30", close: "20:00" }] },
      { day: 6, ranges: [{ open: "06:30", close: "20:00" }] },
      { day: 7, ranges: [{ open: "07:00", close: "14:00" }] },
    ],
    hoursNote: "Commandes de gâteaux personnalisés à réserver 24 h à l'avance.",
    socials: {
      instagram: "https://instagram.com/patisserie.saintmichel.dla",
      facebook: "https://facebook.com/patisseriesaintmichelakwa",
      tiktok: "https://tiktok.com/@saintmichelakwa",
    },
    gallery: [
      {
        url: "/demo/saint-michel-1.webp",
        alt: "Croissants dorés et pains frais du matin à la Pâtisserie Saint-Michel",
        caption: "Fournée du matin · 6 h 30",
      },
      {
        url: "/demo/saint-michel-2.webp",
        alt: "Gâteau d'anniversaire mangue passion et chocolat préparé sur commande",
        caption: "Gâteau mangue-passion sur commande",
      },
      {
        url: "/demo/saint-michel-3.webp",
        alt: "Assortiment de macarons, tartelettes aux fruits et brioches",
        caption: "Plateaux sucrés pour vos événements",
      },
    ],
    cta: {
      label: "Commander un gâteau sur WhatsApp",
      url: "https://wa.me/237699123456?text=Bonjour%20P%C3%A2tisserie%20Saint-Michel%2C%20je%20souhaite%20commander%20un%20g%C3%A2teau.",
    },
    reviewUrl: "https://www.google.com/maps/search/?api=1&query=Rue+Joss+Akwa+Douala",
    vcard: {
      fullName: "Pâtisserie Saint-Michel",
      jobTitle: "Boulangerie & Pâtisserie · Akwa",
    },
    seoNoindex: true,
    showBranding: true,
  },
  {
    id: "demo-le-ndole-d-or",
    slug: "le-ndole-d-or",
    style: "vitrine",
    name: "Le Ndolé d'Or",
    tagline: "Cuisine camerounaise contemporaine, poisson braisé et terrasse à Bonapriso.",
    category: "Restaurant",
    schemaType: "Restaurant",
    city: "Douala",
    neighborhood: "Bonapriso",
    description:
      "Au cœur de Bonapriso, Le Ndolé d'Or revisite les grands classiques camerounais avec des produits frais du marché : ndolé aux crevettes de Kribi, bar braisé au feu de bois, plantains dorés et jus naturels pressés minute.\n\nSalle climatisée, terrasse ombragée et privatisation pour vos déjeuners d'affaires ou dîners en famille.",
    cover: "/demo/ndole-cover.webp",
    accent: "#b45309",
    ndopSeed: 14,
    phone: "+237 6 77 45 89 10",
    whatsapp: "+237 6 77 45 89 10",
    whatsappMessage: "Bonjour Le Ndolé d'Or, je souhaite réserver une table.",
    email: "reservation@lendole-dor.cm",
    address: "Avenue Charles de Gaulle, Bonapriso",
    timezone: "Africa/Douala",
    hours: [
      { day: 1, ranges: [] },
      {
        day: 2,
        ranges: [
          { open: "11:30", close: "15:00" },
          { open: "18:00", close: "23:00" },
        ],
      },
      {
        day: 3,
        ranges: [
          { open: "11:30", close: "15:00" },
          { open: "18:00", close: "23:00" },
        ],
      },
      {
        day: 4,
        ranges: [
          { open: "11:30", close: "15:00" },
          { open: "18:00", close: "23:00" },
        ],
      },
      {
        day: 5,
        ranges: [
          { open: "11:30", close: "15:30" },
          { open: "18:00", close: "23:30" },
        ],
      },
      { day: 6, ranges: [{ open: "12:00", close: "23:30" }] },
      { day: 7, ranges: [{ open: "12:00", close: "21:30" }] },
    ],
    hoursNote: "Service continu le week-end. Fermé le lundi.",
    socials: {
      instagram: "https://instagram.com/lendoledor.douala",
      facebook: "https://facebook.com/lendoledorbonapriso",
      youtube: "https://youtube.com/@lendoledor",
    },
    gallery: [
      {
        url: "/demo/ndole-1.webp",
        alt: "Ndolé aux crevettes et bœuf servi avec plantains frits dorés",
        caption: "Ndolé royal aux crevettes & plantains",
      },
      {
        url: "/demo/ndole-2.webp",
        alt: "Bar braisé au feu de bois accompagné de condiments frais et plantains",
        caption: "Bar braisé · braise du soir",
      },
      {
        url: "/demo/ndole-cover.webp",
        alt: "Salle contemporaine et chaleureuse du restaurant Le Ndolé d'Or à Bonapriso",
        caption: "Notre salle à Bonapriso",
      },
    ],
    cta: {
      label: "Réserver une table",
      url: "https://wa.me/237677458910?text=Bonjour%20Le%20Ndol%C3%A9%20d%27Or%2C%20je%20souhaite%20r%C3%A9server%20une%20table.",
    },
    ctaSecondary: {
      label: "Consulter le menu du jour",
      url: "https://lendole-dor.cm/menu",
    },
    reviewUrl: "https://www.google.com/maps/search/?api=1&query=Bonapriso+Douala",
    vcard: {
      fullName: "Le Ndolé d'Or",
      jobTitle: "Restaurant · Bonapriso, Douala",
    },
    seoNoindex: true,
    showBranding: true,
  },
  {
    id: "demo-atelier-coiffure-bastos",
    slug: "atelier-coiffure-bastos",
    style: "carte",
    name: "Atelier Coiffure Bastos",
    tagline: "Soins capillaires, tresses, coupes et mise en beauté sur rendez-vous à Yaoundé.",
    category: "Salon de coiffure",
    schemaType: "HairSalon",
    city: "Yaoundé",
    neighborhood: "Bastos",
    description:
      "Un espace calme et lumineux au cœur de Bastos dédié aux cheveux naturels, locks, coupes modernes et soins profonds. Nous travaillons sur rendez-vous pour zéro attente et un diagnostic personnalisé à chaque visite.",
    accent: "#059669",
    ndopSeed: 21,
    phone: "+237 6 55 21 09 84",
    whatsapp: "+237 6 55 21 09 84",
    whatsappMessage: "Bonjour Atelier Coiffure Bastos, je voudrais prendre rendez-vous.",
    email: "bonjour@atelier-bastos.cm",
    address: "Carrefour Bastos, Immeuble des Jardins",
    timezone: "Africa/Douala",
    hours: [
      { day: 1, ranges: [] },
      { day: 2, ranges: [{ open: "09:00", close: "19:00" }] },
      { day: 3, ranges: [{ open: "09:00", close: "19:00" }] },
      { day: 4, ranges: [{ open: "09:00", close: "19:00" }] },
      { day: 5, ranges: [{ open: "09:00", close: "20:00" }] },
      { day: 6, ranges: [{ open: "08:30", close: "20:00" }] },
      { day: 7, ranges: [] },
    ],
    hoursNote: "Dernier rendez-vous accepté 1 h avant la fermeture.",
    socials: {
      instagram: "https://instagram.com/ateliercoiffurebastos",
      tiktok: "https://tiktok.com/@atelierbastos",
    },
    gallery: [],
    cta: {
      label: "Prendre rendez-vous sur WhatsApp",
      url: "https://wa.me/237655210984?text=Bonjour%20Atelier%20Coiffure%20Bastos%2C%20je%20souhaite%20prendre%20rendez-vous.",
    },
    vcard: {
      fullName: "Atelier Coiffure Bastos",
      jobTitle: "Salon de coiffure · Bastos, Yaoundé",
    },
    seoNoindex: true,
    showBranding: true,
  },
];

export function getPublicPageBySlug(slug: string): PublicPage | null {
  const normalized = slug.trim().toLowerCase();
  return DEMO_PUBLIC_PAGES.find((page) => page.slug === normalized) ?? null;
}
