import type * as React from "react";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { GlobeIcon } from "@solar-icons/react/linear/globe";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { PhoneCallingIcon } from "@solar-icons/react/linear/phone-calling";
import { RouteIcon } from "@solar-icons/react/linear/route";
import { StarIcon } from "@solar-icons/react/linear/star";
import { buttonVariants } from "@/components/ui/button-variants";
import { ListIcon, ListItem, ListSection } from "@/components/ui/list";
import { NdopTexture } from "@/components/ui/ndop";
import { cn } from "@/lib/utils";
import { SOCIAL_META, SocialBrandIcon, WhatsAppBrandIcon } from "../brand-icons";
import type { PublicPage, SocialKey } from "../types";
import {
  computePageAccentTheme,
  hostFromUrl,
  initials,
  mapsDirectionsUrl,
  safeHttpUrl,
  safeMailtoUrl,
  safeMapEmbedUrl,
  safeTelUrl,
  safeWhatsappUrl,
} from "../utils";
import { GalleryGrid } from "./gallery-grid";
import { HoursList } from "./hours-list";
import { MobileDock } from "./mobile-dock";
import { OpenNow } from "./open-now";

const QUICK_GRID: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

/**
 * Page publique d'un établissement (/b/[slug]).
 * Réimplémentation de Sociolink sur le UI Kit tiekMoi (Ndop, formes iOS 26/27 sans Liquid Glass,
 * Server Component + îlots client ciblés, URLs et cartes filtrées RG-12).
 */
export function PublicPageView({ page, pageUrl }: { page: PublicPage; pageUrl: string }) {
  const theme = computePageAccentTheme(page.accent);

  const waHref = safeWhatsappUrl(page.whatsapp || page.phone, page.whatsappMessage ?? `Bonjour ${page.name}, `);
  const telHref = safeTelUrl(page.phone);
  const mailHref = safeMailtoUrl(page.email);
  const siteHref = safeHttpUrl(page.website);
  const mapsHref = mapsDirectionsUrl(page);
  const embedUrl = safeMapEmbedUrl(page);
  const ctaHref = safeHttpUrl(page.cta?.url);
  const ctaSecondaryHref = safeHttpUrl(page.ctaSecondary?.url);
  const reviewHref = safeHttpUrl(page.reviewUrl);

  const quickActions = [
    waHref && { key: "whatsapp", label: "WhatsApp", href: waHref, external: true },
    telHref && { key: "tel", label: "Appeler", href: telHref, external: false },
    mapsHref && { key: "maps", label: "Itinéraire", href: mapsHref, external: true },
    siteHref && { key: "site", label: "Site web", href: siteHref, external: true },
  ].filter(Boolean) as { key: "whatsapp" | "tel" | "maps" | "site"; label: string; href: string; external: boolean }[];

  const socials = (Object.keys(SOCIAL_META) as SocialKey[])
    .map((key) => {
      const href = safeHttpUrl(page.socials[key]);
      if (!href) return null;
      return { key, href, ...SOCIAL_META[key] };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const hasContact = Boolean(page.address || telHref || mailHref || siteHref);
  const categoryBadge = [page.category, page.neighborhood || page.city].filter(Boolean).join(" · ");

  const pageThemeVars = {
    "--page-accent": theme.accent,
    "--page-accent-ink": theme.ink,
    "--page-accent-text": `light-dark(${theme.lightText}, ${theme.darkText})`,
    "--page-accent-subtle": `color-mix(in oklab, ${theme.accent} 12%, var(--color-bg-surface))`,
  } as React.CSSProperties;

  return (
    <main className="relative min-h-dvh overflow-x-clip pb-32" style={pageThemeVars}>
      {/* Couverture : photo de l'établissement ou teinte d'accent habillée de touches Ndop mates. */}
      <div className="relative h-[176px] w-full overflow-hidden bg-(--page-accent) sm:h-[236px]">
        {page.cover ? (
          <>
            {/* oxlint-disable-next-line nextjs/no-img-element -- couverture WebP / R2 IMAGES sans surcoût client */}
            <img src={page.cover} alt="" aria-hidden="true" decoding="async" className="size-full object-cover" />
          </>
        ) : (
          <>
            <NdopTexture corner="top-right" size={280} seed={page.ndopSeed ?? 8} tone="on-accent" />
            <NdopTexture
              corner="bottom-left"
              size={150}
              seed={(page.ndopSeed ?? 8) + 3}
              tone="on-accent"
              strength={0.65}
            />
          </>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-page via-bg-page/45 to-transparent"
        />
      </div>

      {/* Colonne principale centrée (560 px max, rythme iOS groupé). */}
      <div className="relative z-10 mx-auto flex w-full max-w-[35rem] flex-col gap-7 px-4">
        {/* En-tête : logo chevauchant + identité + catégorie + statut ouvert. */}
        <header className="flex flex-col">
          <div className="-mt-[46px] grid size-[92px] place-items-center overflow-hidden rounded-[26px] bg-bg-surface text-title-1 font-semibold text-(--page-accent-text) ring-4 ring-bg-page shadow-raised squircle sm:-mt-[52px] sm:size-[104px] sm:rounded-[30px]">
            {page.logo ? (
              <>
                {/* oxlint-disable-next-line nextjs/no-img-element -- logo WebP / R2 IMAGES sans surcoût client */}
                <img src={page.logo} alt={page.name} decoding="async" className="size-full object-cover" />
              </>
            ) : (
              <span aria-hidden="true">{initials(page.name)}</span>
            )}
          </div>

          <h1 className="mt-3.5 text-large-title text-balance">{page.name}</h1>

          {page.tagline ? <p className="mt-1.5 text-callout text-text-secondary text-pretty">{page.tagline}</p> : null}

          <div className="mt-3 flex min-h-6 flex-wrap items-center gap-2">
            {categoryBadge ? (
              <span className="inline-flex h-6 items-center rounded-full bg-(--page-accent-subtle) px-2.5 text-footnote font-semibold text-(--page-accent-text)">
                {categoryBadge}
              </span>
            ) : null}
            <OpenNow hours={page.hours} timezone={page.timezone} />
          </div>
        </header>

        {/* Actions rapides + CTA optionnels. */}
        {quickActions.length > 0 || ctaHref || ctaSecondaryHref ? (
          <div className="flex flex-col gap-2.5">
            {quickActions.length > 0 ? (
              <nav aria-label="Actions rapides" className={cn("grid gap-2", QUICK_GRID[quickActions.length])}>
                {quickActions.map((action) => (
                  <a
                    key={action.key}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noopener noreferrer" : undefined}
                    className={cn(
                      "flex min-h-[84px] flex-col items-center justify-center gap-2 rounded-xl bg-bg-surface px-2 py-3 text-footnote font-semibold text-text-primary shadow-border squircle",
                      "transition-[scale,background-color,box-shadow] duration-200 ease-out hover:shadow-(--shadow-border-hover) pressed:scale-[0.97] pressed:bg-bg-pressed",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-10 place-items-center rounded-full [--solar-stroke-width:1.75] [&_svg]:size-5",
                        action.key === "whatsapp"
                          ? "bg-success-subtle text-success-text"
                          : "bg-(--page-accent-subtle) text-(--page-accent-text)",
                      )}
                    >
                      {action.key === "whatsapp" ? (
                        <WhatsAppBrandIcon className="size-5" />
                      ) : action.key === "tel" ? (
                        <PhoneCallingIcon />
                      ) : action.key === "maps" ? (
                        <RouteIcon />
                      ) : (
                        <GlobeIcon />
                      )}
                    </span>
                    <span className="truncate">{action.label}</span>
                  </a>
                ))}
              </nav>
            ) : null}

            {ctaHref ? (
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                style={
                  {
                    "--btn-color": "var(--page-accent)",
                    "--btn-color-hover": "var(--page-accent)",
                    "--color-text-on-accent": "var(--page-accent-ink)",
                  } as React.CSSProperties
                }
                className={buttonVariants({ variant: "filled", size: "xl", block: true })}
              >
                {page.cta?.label || "En savoir plus"}
              </a>
            ) : null}

            {ctaSecondaryHref ? (
              <a
                href={ctaSecondaryHref}
                target={ctaSecondaryHref.startsWith("https://tiekmoi.com/") ? undefined : "_blank"}
                rel={ctaSecondaryHref.startsWith("https://tiekmoi.com/") ? undefined : "noopener noreferrer"}
                className={buttonVariants({ variant: "surface", size: "lg", block: true })}
              >
                {page.ctaSecondary?.label || "Découvrir"}
              </a>
            ) : null}
          </div>
        ) : null}

        {/* À propos. */}
        {page.description ? (
          <section aria-labelledby="about-heading" className="flex flex-col gap-1.5">
            <h2 id="about-heading" className="px-4 text-subhead font-semibold text-text-secondary">
              À propos
            </h2>
            <p className="px-4 text-callout leading-relaxed text-text-primary text-pretty whitespace-pre-line">
              {page.description}
            </p>
          </section>
        ) : null}

        {/* Contact. */}
        {hasContact ? (
          <ListSection header="Contact">
            {page.address ? (
              mapsHref ? (
                <ListItem
                  render={<a href={mapsHref} target="_blank" rel="noopener noreferrer" />}
                  leading={
                    <ListIcon tone="danger">
                      <MapPointIcon />
                    </ListIcon>
                  }
                  title={page.address}
                  subtitle={`${page.city} · Itinéraire`}
                  chevron
                />
              ) : (
                <ListItem
                  leading={
                    <ListIcon tone="danger">
                      <MapPointIcon />
                    </ListIcon>
                  }
                  title={page.address}
                  subtitle={page.city}
                />
              )
            ) : null}

            {telHref && page.phone ? (
              <ListItem
                render={<a href={telHref} />}
                leading={
                  <ListIcon tone="success">
                    <PhoneCallingIcon />
                  </ListIcon>
                }
                title={page.phone}
                subtitle="Téléphone"
                chevron
              />
            ) : null}

            {mailHref && page.email ? (
              <ListItem
                render={<a href={mailHref} />}
                leading={
                  <ListIcon tone="accent">
                    <LetterIcon />
                  </ListIcon>
                }
                title={page.email}
                subtitle="Email"
                chevron
              />
            ) : null}

            {siteHref ? (
              <ListItem
                render={<a href={siteHref} target="_blank" rel="noopener noreferrer" />}
                leading={
                  <ListIcon tone="gray">
                    <GlobeIcon />
                  </ListIcon>
                }
                title={hostFromUrl(siteHref)}
                subtitle="Site web"
                chevron
              />
            ) : null}
          </ListSection>
        ) : null}

        {/* Horaires (7 jours, 0 à 2 plages/jour). */}
        {page.hours.length > 0 ? (
          <HoursList hours={page.hours} timezone={page.timezone} hoursNote={page.hoursNote} />
        ) : null}

        {/* Réseaux sociaux. */}
        {socials.length > 0 ? (
          <ListSection header="Réseaux">
            {socials.map(({ key, href, label, brandHex, darkBrandHex }) => (
              <ListItem
                key={key}
                render={<a href={href} target="_blank" rel="noopener noreferrer" />}
                leading={
                  <span
                    data-slot="list-icon"
                    aria-hidden="true"
                    style={
                      {
                        color: `light-dark(${brandHex}, ${darkBrandHex})`,
                        backgroundColor: `color-mix(in oklab, light-dark(${brandHex}, ${darkBrandHex}) 14%, var(--color-bg-surface))`,
                      } as React.CSSProperties
                    }
                    className="grid size-[30px] shrink-0 place-items-center rounded-[8px] squircle"
                  >
                    <SocialBrandIcon name={key} className="size-4" />
                  </span>
                }
                title={label}
                chevron
              />
            ))}
          </ListSection>
        ) : null}

        {/* Galerie photos avec visionneuse Sheet. */}
        {page.gallery.length > 0 ? <GalleryGrid photos={page.gallery} pageName={page.name} /> : null}

        {/* Localisation (iframe liste blanche RG-12 + itinéraire). */}
        {embedUrl ? (
          <section aria-labelledby="location-heading" className="flex flex-col gap-1.5">
            <h2 id="location-heading" className="px-4 text-subhead font-semibold text-text-secondary">
              Localisation
            </h2>
            <div className="overflow-hidden rounded-xl bg-bg-surface shadow-border squircle">
              {/* oxlint-disable-next-line react/iframe-missing-sandbox -- hôte carte strictement filtré par safeMapEmbedUrl (RG-12) ; Google Maps exige same-origin */}
              <iframe
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Localisation de ${page.name}`}
                className="block h-[220px] w-full border-0 bg-bg-sunken"
              />
              {mapsHref ? (
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "flex min-h-13 items-center gap-3 border-t border-border-separator px-4 py-2.5 text-subhead font-semibold text-(--page-accent-text)",
                    "transition-[background-color] duration-200 ease-out hover:bg-[color-mix(in_oklab,var(--color-bg-surface),var(--color-bg-pressed)_50%)] pressed:bg-bg-pressed",
                  )}
                >
                  <RouteIcon className="size-5 shrink-0 [--solar-stroke-width:1.75]" />
                  <span className="flex-1">Ouvrir l&apos;itinéraire</span>
                  <AltArrowRightIcon className="-me-1 size-[18px] shrink-0 text-text-tertiary [--solar-stroke-width:2]" />
                </a>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Laisser un avis. */}
        {reviewHref ? (
          <ListSection>
            <ListItem
              render={<a href={reviewHref} target="_blank" rel="noopener noreferrer" />}
              leading={
                <ListIcon tone="gold">
                  <StarIcon />
                </ListIcon>
              }
              title="Laisser un avis"
              subtitle="Votre retour nous aide beaucoup"
              chevron
            />
          </ListSection>
        ) : null}

        {/* Pied de page (rel="nofollow", 10-seo.md §5). */}
        {page.showBranding !== false ? (
          <footer className="pt-2 pb-4 text-center">
            <a
              href="/"
              rel="nofollow"
              className="inline-flex items-center gap-1.5 text-footnote text-text-tertiary transition-[color] duration-200 hover:text-text-secondary"
            >
              <span>Créé avec</span>
              <span className="font-semibold text-text-secondary">tiekMoi</span>
            </a>
          </footer>
        ) : null}
      </div>

      {/* Dock flottant fixe : Contact (.vcf), QR code, Partager. */}
      <MobileDock page={page} pageUrl={pageUrl} qrInk={theme.qrInk} />
    </main>
  );
}
