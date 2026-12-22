import { DEMO_PUBLIC_PAGES } from "../demo-pages";
import type { PublicPage } from "../types";

/*
 * Données de la page commerce, version 3 : ce que la fiche actuelle ne porte pas encore
 * (articles, repères, paiements, avis d'exemple, photos en deux tailles). Les coordonnées,
 * horaires et liens restent ceux de la fiche de démonstration : une seule source.
 */

export interface Photo {
  /** Nom du fichier, sans taille : /demo/<slug>/<file>-480.webp et -1200.webp. */
  file: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
  /** Auteur et licence, affichés dans la visionneuse (public/demo/CREDITS.md). */
  credit: string;
}

export interface Service {
  id: string;
  name: string;
  detail: string;
  price: number;
  /** Photo d'illustration, par nom de fichier. */
  photo?: string;
  minutes?: number;
}

export type LandmarkIcon = "pharmacie" | "banque" | "carrefour" | "station" | "ecole" | "marche" | "immeuble" | "arret";

/** Un repère, dit comme on l'indique vraiment : « face à », « à côté de », « après ». */
export interface Landmark {
  name: string;
  icon: LandmarkIcon;
  relation: "face" | "gauche" | "droite" | "angle";
  say: string;
}

export interface Review {
  author: string;
  text: string;
  when: string;
}

export interface PageExtra {
  photos: Photo[];
  servicesTitle: string;
  /** Verbe de la commande composée : « Commander », « Réserver ». */
  orderVerb: string;
  services: Service[];
  street: string;
  crossStreet: string;
  landmarks: Landmark[];
  directions: string[];
  payments: string[];
  goodToKnow: string[];
  reviews: Review[];
}

export interface PageV3 extends PublicPage {
  extra: PageExtra;
}

export const photoUrl = (slug: string, file: string, width: 480 | 1200) => `/demo/${slug}/${file}-${width}.webp`;

export const fcfa = (value: number) => `${value.toLocaleString("fr-FR").replace(/\s/g, "\u202f")}\u00a0FCFA`;

const extras: Record<string, PageExtra> = {
  "patisserie-saint-michel": {
    photos: [
      {
        file: "fournee",
        w: 1200,
        h: 768,
        alt: "Croissants dorés sur la plaque, dans le four encore allumé",
        caption: "La fournée de 6 h 30",
        credit: "W.carter, CC BY 4.0",
      },
      {
        file: "tarte",
        w: 1200,
        h: 1190,
        alt: "Tarte aux fruits frais vue de dessus, mangue, kiwi et fraises",
        caption: "Tarte aux fruits du marché",
        credit: "Crisco 1492, CC BY-SA 4.0",
      },
      {
        file: "croissants",
        w: 1200,
        h: 969,
        alt: "Pile de croissants au beurre tout juste sortis du four",
        caption: "Croissants au beurre",
        credit: "Raysonho @ Open Grid Scheduler, CC0",
      },
      {
        file: "gateau",
        w: 1200,
        h: 937,
        alt: "Gâteau au chocolat marbré entouré de fraises",
        caption: "Gâteau d'anniversaire",
        credit: "Kgbo, CC BY-SA 4.0",
      },
      {
        file: "mignardises",
        w: 1200,
        h: 800,
        alt: "Petits fours, macarons et bouchées aux fruits rouges",
        caption: "Mignardises pour vos événements",
        credit: "EU2017EE Estonian Presidency, CC BY 2.0",
      },
      {
        file: "baguette",
        w: 1200,
        h: 1178,
        alt: "Baguette de tradition ouverte, mie alvéolée et croûte dorée",
        caption: "Baguette tradition",
        credit: "DocteurCosmos, CC BY-SA 3.0",
      },
      {
        file: "petit-dejeuner",
        w: 1200,
        h: 1053,
        alt: "Croissants et café servis sur une table en bois",
        caption: "Petit-déjeuner sur place",
        credit: "Alisa Anton alisaanton, CC0",
      },
      {
        file: "galette",
        w: 1127,
        h: 793,
        alt: "Galette feuilletée dorée, posée sur un plat de service",
        caption: "Galette sur commande",
        credit: "Benh LIEU SONG (Flickr), CC BY-SA 4.0",
      },
    ],
    servicesTitle: "À la carte",
    orderVerb: "Commander",
    services: [
      {
        id: "croissant",
        name: "Croissant au beurre",
        detail: "Sorti du four à 6 h 30",
        price: 500,
        photo: "croissants",
      },
      { id: "baguette", name: "Baguette tradition", detail: "Trois fournées par jour", price: 200, photo: "baguette" },
      { id: "tarte", name: "Tarte aux fruits", detail: "La part, fruits du marché", price: 1500, photo: "tarte" },
      {
        id: "gateau",
        name: "Gâteau d'anniversaire",
        detail: "Dix parts, 24 h à l'avance",
        price: 15000,
        photo: "gateau",
      },
      {
        id: "plateau",
        name: "Plateau de viennoiseries",
        detail: "Vingt pièces, pour le bureau",
        price: 9000,
        photo: "mignardises",
      },
    ],
    street: "Rue Joss",
    crossStreet: "Bd de la Liberté",
    landmarks: [
      { name: "Pharmacie d'Akwa", icon: "pharmacie", relation: "face", say: "En face" },
      { name: "Station-service", icon: "station", relation: "gauche", say: "50 m avant" },
      { name: "Agence bancaire", icon: "banque", relation: "droite", say: "Juste après" },
    ],
    directions: [
      "Prenez le boulevard de la Liberté jusqu'à la rue Joss.",
      "Dépassez la station-service, à votre gauche.",
      "C'est la porte bleue, en face de la pharmacie d'Akwa.",
    ],
    payments: ["MTN MoMo", "Orange Money", "Espèces"],
    goodToKnow: ["Livraison à Akwa et Bonapriso", "Gâteaux 24 h à l'avance", "Stationnement devant la porte"],
    reviews: [
      {
        author: "Cliente d'exemple",
        text: "Le pain est encore chaud à 7 h, et on me répond vite sur WhatsApp.",
        when: "",
      },
      { author: "Client d'exemple", text: "Gâteau prêt à l'heure, exactement comme sur la photo.", when: "" },
    ],
  },
  "le-ndole-d-or": {
    photos: [
      {
        file: "ndole",
        w: 1200,
        h: 800,
        alt: "Ndolé aux crevettes et au crabe, servi dans un bol en bois avec des plantains",
        caption: "Ndolé royal, plantains mûrs",
        credit: "BACHELOR45, CC BY-SA 4.0",
      },
      {
        file: "braise-entier",
        w: 1200,
        h: 846,
        alt: "Poisson entier braisé, citron et accompagnement, sur un pagne",
        caption: "Poisson braisé entier",
        credit: "AGRIPO, CC BY-SA 4.0",
      },
      {
        file: "crevettes",
        w: 1178,
        h: 853,
        alt: "Crevettes entières dressées sur une feuille de bananier",
        caption: "Crevettes de Kribi",
        credit: "BACHELOR45, CC BY-SA 4.0",
      },
      {
        file: "beignets",
        w: 1200,
        h: 736,
        alt: "Beignets, haricots rouges et bouillie sur une planche en bois",
        caption: "Beignets, haricots, bouillie",
        credit: "Minette Lontsie, CC BY-SA 4.0",
      },
      {
        file: "plantain",
        w: 1200,
        h: 1440,
        alt: "Tranches de plantain mûr frites et dorées",
        caption: "Plantains mûrs frits",
        credit: "Setor33, CC0",
      },
      {
        file: "folere",
        w: 1200,
        h: 1541,
        alt: "Grand verre de jus de foléré rouge sur une nappe fleurie",
        caption: "Jus de foléré",
        credit: "claralieu, CC BY 2.0",
      },
      {
        file: "braise",
        w: 1200,
        h: 900,
        alt: "Poissons en papillote sur un barbecue fumant, le soir",
        caption: "La braise du soir",
        credit: "Ansgar Koreng, CC BY-SA 3.0 de",
      },
    ],
    servicesTitle: "La carte",
    orderVerb: "Réserver",
    services: [
      { id: "ndole", name: "Ndolé aux crevettes", detail: "Plantains mûrs ou miondo", price: 4500, photo: "ndole" },
      {
        id: "poisson",
        name: "Poisson braisé",
        detail: "Au feu de bois, sauce verte",
        price: 6000,
        photo: "braise-entier",
      },
      {
        id: "beignets",
        name: "Beignets, haricots, bouillie",
        detail: "Le matin, le week-end",
        price: 1500,
        photo: "beignets",
      },
      { id: "plantain", name: "Plantains frits", detail: "En accompagnement", price: 1000, photo: "plantain" },
      { id: "jus", name: "Jus de foléré", detail: "Pressé minute, 50 cl", price: 1000, photo: "folere" },
    ],
    street: "Av. Charles de Gaulle",
    crossStreet: "Rue Njo-Njo",
    landmarks: [
      { name: "École primaire", icon: "ecole", relation: "face", say: "En face" },
      { name: "Carrefour Njo-Njo", icon: "carrefour", relation: "gauche", say: "100 m avant" },
      { name: "Marché des fleurs", icon: "marche", relation: "droite", say: "À côté" },
    ],
    directions: [
      "Depuis le carrefour Njo-Njo, prenez l'avenue Charles de Gaulle.",
      "Continuez sur 100 mètres, le long du mur de l'école.",
      "La terrasse aux lampions est à droite, avant le marché des fleurs.",
    ],
    payments: ["MTN MoMo", "Orange Money", "Carte", "Espèces"],
    goodToKnow: ["Terrasse ombragée", "Salle climatisée", "Privatisation possible"],
    reviews: [
      {
        author: "Client d'exemple",
        text: "Le poisson braisé vaut le détour, et la terrasse est calme le soir.",
        when: "",
      },
      { author: "Cliente d'exemple", text: "Table réservée en deux messages. Service attentif.", when: "" },
    ],
  },
  "atelier-coiffure-bastos": {
    photos: [
      {
        file: "nattes",
        w: 1152,
        h: 1366,
        alt: "Nattes collées en chevrons, vues de dos",
        caption: "Nattes en chevrons",
        credit: "Hauwasysy, CC BY-SA 4.0",
      },
      {
        file: "salon",
        w: 1200,
        h: 800,
        alt: "Salon de coiffure lumineux, fauteuils noirs et mur végétal",
        caption: "Le salon",
        credit: "Owa Colors, CC BY-SA 4.0",
      },
      {
        file: "tressage",
        w: 1080,
        h: 810,
        alt: "Mains qui divisent les cheveux avant le tressage",
        caption: "Le geste, mèche par mèche",
        credit: "Meritkosy, CC BY-SA 4.0",
      },
      {
        file: "tresses",
        w: 793,
        h: 853,
        alt: "Longues tresses fines attachées, vues de dos",
        caption: "Tresses longues",
        credit: "Umshushima, CC BY-SA 4.0",
      },
      {
        file: "fauteuils",
        w: 1200,
        h: 800,
        alt: "Fauteuils alignés face aux grands miroirs du salon",
        caption: "Six fauteuils, sur rendez-vous",
        credit: "Owa Colors, CC BY-SA 4.0",
      },
    ],
    servicesTitle: "Prestations",
    orderVerb: "Réserver",
    services: [
      { id: "nattes", name: "Nattes collées", detail: "Modèle au choix", price: 8000, minutes: 90, photo: "nattes" },
      {
        id: "tresses",
        name: "Tresses longues",
        detail: "Mèches comprises",
        price: 25000,
        minutes: 240,
        photo: "tresses",
      },
      { id: "soin", name: "Soin profond", detail: "Diagnostic, bain, massage", price: 10000, minutes: 60 },
      { id: "coupe", name: "Coupe et contours", detail: "Homme, femme ou enfant", price: 4000, minutes: 40 },
      { id: "locks", name: "Reprise de locks", detail: "Racines et finition", price: 12000, minutes: 120 },
    ],
    street: "Rue de Bastos",
    crossStreet: "Rue 1.810",
    landmarks: [
      { name: "Immeuble des Jardins", icon: "immeuble", relation: "droite", say: "Au rez-de-chaussée" },
      { name: "Carrefour Bastos", icon: "carrefour", relation: "gauche", say: "30 m avant" },
      { name: "Arrêt de taxi", icon: "arret", relation: "face", say: "En face" },
    ],
    directions: [
      "Dites au taxi : « Carrefour Bastos, immeuble des Jardins ».",
      "Descendez à l'arrêt, puis traversez la rue.",
      "Le salon est au rez-de-chaussée, porte verte.",
    ],
    payments: ["MTN MoMo", "Orange Money", "Espèces"],
    goodToKnow: ["Sur rendez-vous", "Enfants bienvenus", "Wi-Fi et boissons"],
    reviews: [
      { author: "Cliente d'exemple", text: "Aucune attente, et un vrai conseil pour mes cheveux.", when: "" },
      { author: "Cliente d'exemple", text: "Nattes nettes, qui tiennent trois semaines.", when: "" },
    ],
  },
};

export const PAGES_V3: readonly PageV3[] = DEMO_PUBLIC_PAGES.map((page) => ({ ...page, extra: extras[page.slug] }));

export function getPageV3(slug: string): PageV3 {
  const page = PAGES_V3.find((entry) => entry.slug === slug);
  if (!page) throw new Error(`Page de démonstration inconnue : ${slug}`);
  return page;
}
