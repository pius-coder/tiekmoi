import type * as React from "react";
import { SOCIAL_META } from "./brand-icons";
import type { PublicPage, SocialKey } from "./types";
import {
  computePageAccentTheme,
  mapsDirectionsUrl,
  safeHttpUrl,
  safeMailtoUrl,
  safeMapEmbedUrl,
  safeTelUrl,
  safeWhatsappUrl,
} from "./utils";

/*
 * Tout ce que les trois styles de page (Profil, Vitrine, Carte) calculent de la même façon :
 * liens filtrés (RG-12), réseaux, thème d'accent, faits affichés en tête. Une seule source,
 * pour que changer de style ne change jamais un lien ni une règle.
 */

export type PageStyle = "profil" | "vitrine" | "carte";
export const PAGE_STYLES: readonly PageStyle[] = ["profil", "vitrine", "carte"];

export function buildPageModel(page: PublicPage) {
  const theme = computePageAccentTheme(page.accent);
  const socials = (Object.keys(SOCIAL_META) as SocialKey[])
    .map((key) => {
      const href = safeHttpUrl(page.socials[key]);
      if (!href) return null;
      return { key, href, ...SOCIAL_META[key] };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const telHref = safeTelUrl(page.phone);
  const mailHref = safeMailtoUrl(page.email);
  const siteHref = safeHttpUrl(page.website);
  const daysOpen = page.hours.filter((day) => day.ranges.length > 0).length;

  return {
    style: (page.style ?? "profil") as PageStyle,
    theme,
    themeVars: {
      "--page-accent": theme.accent,
      "--page-accent-ink": theme.ink,
      "--page-accent-text": `light-dark(${theme.lightText}, ${theme.darkText})`,
      "--page-accent-subtle": `color-mix(in oklab, ${theme.accent} 12%, var(--color-bg-surface))`,
    } as React.CSSProperties,
    waHref: safeWhatsappUrl(page.whatsapp || page.phone, page.whatsappMessage ?? `Bonjour ${page.name}, `),
    telHref,
    mailHref,
    siteHref,
    mapsHref: mapsDirectionsUrl(page),
    embedUrl: safeMapEmbedUrl(page),
    ctaHref: safeHttpUrl(page.cta?.url),
    ctaSecondaryHref: safeHttpUrl(page.ctaSecondary?.url),
    reviewHref: safeHttpUrl(page.reviewUrl),
    socials,
    hasContact: Boolean(page.address || telHref || mailHref || siteHref),
    categoryBadge: [page.category, page.neighborhood || page.city].filter(Boolean).join(" · "),
    place: [page.neighborhood, page.city].filter(Boolean).join(", "),
    /** Image de tête : couverture, sinon première photo de la galerie. */
    heroImage: page.cover ?? page.gallery[0]?.url,
    /** Trois faits pour la ligne de chiffres du style Profil, tirés des données de la page. */
    facts: [
      daysOpen > 0 ? { value: `${daysOpen}j/7`, label: "Ouvert" } : null,
      page.gallery.length > 0 ? { value: String(page.gallery.length), label: "Photos" } : null,
      { value: page.neighborhood || page.city, label: page.neighborhood ? "Quartier" : "Ville" },
    ].filter((fact): fact is { value: string; label: string } => fact !== null),
  };
}

export type PageModel = ReturnType<typeof buildPageModel>;
