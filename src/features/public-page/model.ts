import type * as React from "react";
import { SOCIAL_META } from "./brand-icons";
import type { PageStyle, PublicPage, SocialKey } from "./types";
import {
  computePageAccentTheme,
  mapsDirectionsUrl,
  safeHttpUrl,
  safeMailtoUrl,
  safeMapEmbedUrl,
  safeTelUrl,
  safeWhatsappUrl,
  yangoRideUrl,
} from "./utils";

/*
 * Tout ce que les trois styles de page (Devanture, Comptoir, Quartier) calculent de la même
 * façon : liens filtrés (RG-12, RG-24), réseaux, thème d'accent. Une seule source, pour que
 * changer de style ne change jamais un lien ni une règle.
 */

export const PAGE_STYLES: readonly PageStyle[] = ["devanture", "comptoir", "quartier"];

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

  return {
    style: page.style ?? "devanture",
    theme,
    themeVars: {
      "--page-accent": theme.accent,
      "--page-accent-ink": theme.ink,
      /* Grands aplats (carte de visite, auvent) : moins vifs en sombre, où ils éblouiraient. */
      "--page-accent-panel": `light-dark(${theme.accent}, color-mix(in oklab, ${theme.accent} 78%, var(--color-bg-page)))`,
      "--page-accent-text": `light-dark(${theme.lightText}, ${theme.darkText})`,
      "--page-accent-subtle": `color-mix(in oklab, ${theme.accent} 12%, var(--color-bg-surface))`,
    } as React.CSSProperties,
    waHref: safeWhatsappUrl(page.whatsapp || page.phone, page.whatsappMessage ?? `Bonjour ${page.name}, `),
    telHref,
    mailHref,
    siteHref,
    mapsHref: mapsDirectionsUrl(page),
    yangoHref: yangoRideUrl(page.geo),
    embedUrl: safeMapEmbedUrl(page),
    ctaHref: safeHttpUrl(page.cta?.url),
    reviewHref: safeHttpUrl(page.reviewUrl),
    socials,
    /** « Restaurant, Bonapriso ». */
    subtitle: [
      page.category
        .replace(" · ", " et ")
        .toLowerCase()
        .replace(/^./, (c) => c.toUpperCase()),
      page.neighborhood || page.city,
    ]
      .filter(Boolean)
      .join(", "),
    place: [page.neighborhood, page.city].filter(Boolean).join(", "),
  };
}

export type PageModel = ReturnType<typeof buildPageModel>;
