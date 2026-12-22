export type SocialKey = "instagram" | "facebook" | "tiktok" | "linkedin" | "x" | "youtube";

export type DayNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

/** Une plage horaire (HH:MM), jusqu'à 2 plages par jour pour la pause de midi (RG-10). */
export interface HoursRange {
  open: string;
  close: string;
}

export interface DayHours {
  /** 1 = lundi … 7 = dimanche (ISO). */
  day: DayNumber;
  /** Liste vide = fermé toute la journée. */
  ranges: HoursRange[];
}

export interface GalleryPhoto {
  /** Grande version (1200 px au plus). */
  url: string;
  /** Petite version (480 px) : vignettes, et fond de la visionneuse pendant le chargement. */
  thumb?: string;
  /** Dimensions réelles : le cadre est juste avant que la photo n'arrive. */
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Auteur et licence, affichés dans la visionneuse. */
  credit?: string;
}

/** Un article ou une prestation, à ajouter à la commande composée (RG-22). */
export interface Service {
  id: string;
  name: string;
  detail?: string;
  /** Prix en FCFA. */
  price: number;
  /** Durée en minutes (prestations sur rendez-vous). */
  minutes?: number;
  /** Photo de la galerie qui l'illustre (son adresse). */
  photo?: string;
}

export type LandmarkIcon = "pharmacie" | "banque" | "carrefour" | "station" | "ecole" | "marche" | "immeuble" | "arret";

/** Un repère du quartier, dit comme on l'indique : « en face », « 50 m avant » (RG-23). */
export interface Landmark {
  name: string;
  icon: LandmarkIcon;
  relation: "face" | "gauche" | "droite";
  say: string;
}

export type PaymentMethod = "momo" | "orange" | "especes" | "carte";

export interface Review {
  author: string;
  text: string;
}

/** Style d'affichage de la page (RG-21, `page.layout_style`). */
export type PageStyle = "devanture" | "comptoir" | "quartier";

export type LocalBusinessSchemaType =
  "LocalBusiness" | "Bakery" | "Restaurant" | "HairSalon" | "Store" | "HealthAndBeautyBusiness" | "AutoRepair";

/**
 * Fiche publique d'un établissement (/b/[slug]).
 * Alignée sur le modèle MERISE (docs/architecture/05-merise.md) et les besoins SEO (10-seo.md §5).
 */
export interface PublicPage {
  id: string;
  slug: string;
  name: string;
  tagline?: string;
  category: string;
  schemaType?: LocalBusinessSchemaType;
  city: string;
  neighborhood?: string;
  description?: string;

  logo?: string;
  cover?: string;
  /** Couleur d'accent de la marque (#rrggbb). */
  accent: string;
  /** Graine déterministe pour les touches Ndop quand il n'y a pas de photo de couverture. */
  ndopSeed?: number;

  phone?: string;
  whatsapp?: string;
  whatsappMessage?: string;
  email?: string;
  website?: string;

  address?: string;
  mapUrl?: string;

  /** Fuseau IANA de l'établissement (par défaut Africa/Douala, Q8). */
  timezone: string;
  hours: DayHours[];
  hoursNote?: string;

  socials: Partial<Record<SocialKey, string>>;
  gallery: GalleryPhoto[];

  cta?: { label: string; url: string };
  ctaSecondary?: { label: string; url: string };
  reviewUrl?: string;

  vcard?: {
    fullName?: string;
    jobTitle?: string;
  };

  /**
   * Style de la page : « devanture » (auvent et photo fondue), « comptoir » (tuiles autour
   * d'une identité centrée) ou « quartier » (plan des repères en couverture). Par défaut
   * « devanture ».
   */
  style?: PageStyle;

  /** Titre de l'onglet des articles et verbe de la commande composée. */
  servicesTitle?: string;
  orderVerb?: "Commander" | "Réserver";
  services?: Service[];

  /** Plan des repères : la rue, celle qui la croise, ce qu'il y a autour, le chemin. */
  street?: string;
  crossStreet?: string;
  landmarks?: Landmark[];
  directions?: string[];
  /** Position de la porte : itinéraire Yango et données structurées. */
  geo?: { lat: number; lon: number };

  payments?: PaymentMethod[];
  goodToKnow?: string[];
  /** Avis d'exemple, toujours affichés avec la mention « Exemple ». */
  reviews?: Review[];

  /** Exclut la page de l'indexation (RG-19). */
  seoNoindex?: boolean;
  /** Affiche la mention « Créé avec tiekMoi » (plan gratuit, D-015). */
  showBranding?: boolean;
}
