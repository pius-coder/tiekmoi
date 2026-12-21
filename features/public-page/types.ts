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
  url: string;
  alt: string;
  caption?: string;
}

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
   * Style de la page (05-merise.md, `page.layout_style`, RG-21) : « profil » (photo fondue,
   * grand nom, grille bord à bord), « vitrine » (la photo d'abord) ou « carte » (identité au
   * centre, touches Ndop). Par défaut « profil ».
   */
  style?: "profil" | "vitrine" | "carte";

  /** Exclut la page de l'indexation (RG-19). */
  seoNoindex?: boolean;
  /** Affiche la mention « Créé avec tiekMoi » (plan gratuit, D-015). */
  showBranding?: boolean;
}
