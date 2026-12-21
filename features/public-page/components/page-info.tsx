import type * as React from "react";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { GlobeIcon } from "@solar-icons/react/linear/globe";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { PhoneCallingIcon } from "@solar-icons/react/linear/phone-calling";
import { RouteIcon } from "@solar-icons/react/linear/route";
import { StarIcon } from "@solar-icons/react/linear/star";
import { ListIcon, ListItem, ListSection } from "@/components/ui/list";
import { cn } from "@/lib/utils";
import { SocialBrandIcon } from "../brand-icons";
import type { PageModel } from "../model";
import type { PublicPage } from "../types";
import { hostFromUrl } from "../utils";
import { GalleryGrid } from "./gallery-grid";
import { HoursList } from "./hours-list";

/*
 * Les blocs d'information communs aux trois styles : à propos, contact, horaires, réseaux,
 * galerie (si le style ne l'a pas déjà montrée), localisation, avis et mention tiekMoi.
 * Chaque bloc porte une ancre (#infos, #horaires, #adresse…) pour les raccourcis du haut.
 */
export function PageInfo({
  page,
  model,
  showGallery = true,
}: {
  page: PublicPage;
  model: PageModel;
  showGallery?: boolean;
}) {
  const { telHref, mailHref, siteHref, mapsHref, embedUrl, reviewHref, socials, hasContact } = model;
  return (
    <>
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
        <ListSection id="contact" className="scroll-mt-6" header="Contact">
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
        <div id="horaires" className="scroll-mt-6">
          <HoursList hours={page.hours} timezone={page.timezone} hoursNote={page.hoursNote} />
        </div>
      ) : null}

      {/* Réseaux sociaux. */}
      {socials.length > 0 ? (
        <ListSection id="reseaux" className="scroll-mt-6" header="Réseaux">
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
      {showGallery && page.gallery.length > 0 ? (
        <GalleryGrid id="photos" photos={page.gallery} pageName={page.name} />
      ) : null}

      {/* Localisation (iframe liste blanche RG-12 + itinéraire). */}
      {embedUrl ? (
        <section id="adresse" aria-labelledby="location-heading" className="flex scroll-mt-6 flex-col gap-1.5">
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
        <ListSection id="avis" className="scroll-mt-6">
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
    </>
  );
}
