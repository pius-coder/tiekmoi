import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { GlobeIcon } from "@solar-icons/react/linear/globe";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MapArrowRightIcon } from "@solar-icons/react/linear/map-arrow-right";
import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { StarIcon } from "@solar-icons/react/linear/star";
import type * as React from "react";
import { cn } from "@/lib/utils";
import { SocialBrandIcon } from "../brand-icons";
import type { PageModel } from "../model";
import type { PageStyle, PublicPage } from "../types";
import { fcfa, hostFromUrl, sayDuration } from "../utils";
import { LandmarkPlan, landmarkIcon } from "./landmark-plan";
import { PhotoThumb } from "./lightbox";
import { WeekBand } from "./live";
import { ShopMark } from "./marks";
import { OrderStepper } from "./order";
import type { TabDef } from "./page-tabs";
import { PaymentLogos } from "./payments";

/*
 * Le contenu des onglets. Les données et les règles sont communes ; chaque style choisit sa
 * composition (`look`), pour que les trois pages ne soient pas trois habillages. Un onglet
 * n'existe que si le commerce a de quoi le remplir (`buildTabs`).
 */

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const surfaceLink =
  "flex h-12 items-center justify-center gap-2 rounded-full bg-bg-surface px-4 text-[16px] font-[540] whitespace-nowrap shadow-(--shadow-border) transition-[scale,box-shadow] duration-200 ease-out hover:shadow-(--shadow-border-hover) pressed:scale-[0.98] [--solar-stroke-width:1.75] [&_svg]:size-5 [&_svg]:shrink-0";

/** Titre de rubrique. `plain` : du texte simple, quand la page est montrée dans un téléphone. */
export function SectionTitle({
  children,
  className,
  plain = false,
}: {
  children: React.ReactNode;
  className?: string;
  plain?: boolean;
}) {
  const Tag = plain ? "p" : "h2";
  return <Tag className={cn("text-[19px] leading-snug font-[560] tracking-[-0.015em]", className)}>{children}</Tag>;
}

export function ExampleMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "rounded-full bg-bg-fill px-2 py-[3px] text-[11.5px] leading-none font-medium text-text-secondary",
        className,
      )}
    >
      Exemple
    </span>
  );
}

/* ---- Articles, prestations ----------------------------------------------------------- */

export function ServicesPanel({ page, look, plain }: { page: PublicPage; look: PageStyle; plain?: boolean }) {
  const Name = plain ? "p" : "h3";
  const services = page.services ?? [];
  const photoIndex = (url?: string) => (url ? page.gallery.findIndex((photo) => photo.url === url) : -1);
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <SectionTitle plain={plain}>{page.servicesTitle ?? "Articles"}</SectionTitle>
        <p className="text-[13.5px] text-text-tertiary">Touchez + pour composer</p>
      </div>
      {look === "comptoir" ? (
        <ul className="grid grid-cols-2 gap-2.5 @3xl/page:grid-cols-3">
          {services.map((service) => {
            const index = photoIndex(service.photo);
            return (
              <li
                key={service.id}
                className="flex flex-col overflow-hidden rounded-[22px] bg-bg-surface p-1.5 shadow-(--shadow-border)"
              >
                <div className="relative">
                  {index >= 0 ? (
                    <PhotoThumb index={index} primary={false} className="aspect-[5/4] w-full rounded-[16px]" />
                  ) : (
                    <span className="grid aspect-[5/4] w-full place-items-center rounded-[16px] bg-bg-fill text-text-tertiary">
                      <ShopMark page={page} className="size-14 opacity-60" />
                    </span>
                  )}
                  <span className="absolute right-1.5 bottom-1.5">
                    <OrderStepper service={service} floating />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-0.5 px-2 pt-2.5 pb-1.5">
                  <Name className="text-[15.5px] leading-snug font-[540] text-balance">{service.name}</Name>
                  {service.detail ? (
                    <p className="text-[13px] leading-snug text-text-secondary">{service.detail}</p>
                  ) : null}
                  <p className="mt-auto pt-1.5 text-[14.5px] font-[540] tabular">{fcfa(service.price)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="flex flex-col divide-y divide-border-separator">
          {services.map((service) => {
            const index = photoIndex(service.photo);
            return (
              <li key={service.id} className="flex items-center gap-3 py-3">
                {look === "devanture" && index >= 0 ? (
                  <PhotoThumb
                    index={index}
                    primary={false}
                    sizes="72px"
                    className="size-[62px] shrink-0 rounded-[15px] squircle"
                  />
                ) : null}
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <Name className="text-[16px] leading-snug font-[530] tracking-[-0.01em]">{service.name}</Name>
                  {service.detail ? (
                    <p className="text-[14px] leading-snug text-text-secondary">{service.detail}</p>
                  ) : null}
                  <p className="text-[14.5px] tabular">
                    {fcfa(service.price)}
                    {service.minutes ? (
                      <span className="text-text-tertiary"> · {sayDuration(service.minutes)}</span>
                    ) : null}
                  </p>
                </div>
                <OrderStepper service={service} />
              </li>
            );
          })}
        </ul>
      )}
      <p className="text-[13px] text-text-tertiary text-pretty">
        {page.seoNoindex ? "Prix d'exemple. " : ""}La demande part sur WhatsApp ; le commerce confirme avant tout
        paiement.
      </p>
    </section>
  );
}

/* ---- Images -------------------------------------------------------------------------- */

const photoLayouts: Record<PageStyle, { grid: string; tile: (i: number) => string; caption: boolean }> = {
  /* Une grande, puis des paires : comme une carte de restaurant. */
  devanture: {
    grid: "grid grid-cols-2 gap-1.5",
    tile: (i) => cn("rounded-[18px] squircle", i % 3 === 0 ? "col-span-2 aspect-[16/11]" : "aspect-[4/5]"),
    caption: true,
  },
  /* Des tirages décalés sur deux colonnes. */
  comptoir: {
    grid: "columns-2 gap-2 [&>*]:mb-2 [&>*]:w-full @3xl/page:columns-3",
    tile: (i) => cn("rounded-[20px] squircle", ["aspect-[4/5]", "aspect-square", "aspect-[5/6]"][i % 3]),
    caption: false,
  },
  /* Trois colonnes serrées, comme la photothèque. */
  quartier: {
    grid: "grid grid-cols-6 gap-1",
    tile: (i) => cn("rounded-[8px]", i < 2 ? "col-span-3 aspect-[4/5]" : "col-span-2 aspect-square"),
    caption: false,
  },
};

export function PhotosPanel({ page, look, plain }: { page: PublicPage; look: PageStyle; plain?: boolean }) {
  const layout = photoLayouts[look];
  return (
    <section className="flex flex-col gap-3">
      <SectionTitle plain={plain} className="sr-only">
        Images
      </SectionTitle>
      <div className={layout.grid}>
        {page.gallery.map((photo, index) => (
          <PhotoThumb key={photo.url} index={index} className={layout.tile(index)}>
            {layout.caption && photo.caption ? (
              <>
                <span className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/60 to-transparent" />
                <span className="absolute inset-x-3.5 bottom-3 text-start text-[14px] leading-snug font-medium text-white">
                  {photo.caption}
                </span>
              </>
            ) : null}
          </PhotoThumb>
        ))}
      </div>
    </section>
  );
}

/* ---- Horaires ------------------------------------------------------------------------ */

export function HoursPanel({ page, plain }: { page: PublicPage; plain?: boolean }) {
  return (
    <section>
      <SectionTitle plain={plain} className="sr-only">
        Horaires
      </SectionTitle>
      <WeekBand hours={page.hours} timezone={page.timezone} note={page.hoursNote} />
    </section>
  );
}

/* ---- Accès --------------------------------------------------------------------------- */

export function AccessPanel({
  page,
  model,
  plan = true,
  plain,
}: {
  page: PublicPage;
  model: PageModel;
  plan?: boolean;
  plain?: boolean;
}) {
  const directions = page.directions ?? [];
  const landmarks = page.landmarks ?? [];
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <SectionTitle plain={plain}>{page.address ?? model.place}</SectionTitle>
        {page.address ? <p className="text-[15px] text-text-secondary">{model.place}</p> : null}
      </div>
      {/* Le trajet d'abord : Yango part de la position du client et connaît déjà la porte. */}
      {model.yangoHref || model.mapsHref ? (
        <div className="flex flex-col gap-2">
          {model.yangoHref ? (
            /* Pas de nouvel onglet : Yango le déconseille, certains navigateurs bloquent alors l'application. */
            <a
              href={model.yangoHref}
              rel="noopener noreferrer"
              className={cn(surfaceLink, "justify-between ps-2 pe-4")}
            >
              <span className="flex min-w-0 items-center gap-3">
                <TaxiGlyph className="h-8! w-auto! shrink-0" />
                <span className="truncate">Y aller en Yango</span>
              </span>
              <AltArrowRightIcon className="text-text-tertiary" />
            </a>
          ) : null}
          {model.mapsHref ? (
            <a href={model.mapsHref} {...external} className={surfaceLink}>
              <MapArrowRightIcon />
              Ouvrir dans Google Maps
            </a>
          ) : null}
        </div>
      ) : null}
      {plan && landmarks.length > 0 ? (
        <LandmarkPlan
          page={page}
          mark={<ShopMark page={page} />}
          animated={false}
          className="aspect-[4/3] w-full rounded-[22px] shadow-(--shadow-border) squircle"
        />
      ) : null}
      {directions.length > 0 ? (
        <ol className="flex flex-col">
          {directions.map((line, index) => (
            <li key={line} className="relative flex gap-3.5 pb-4 last:pb-0">
              {index < directions.length - 1 ? (
                <span aria-hidden="true" className="absolute top-7 bottom-0 left-[12.5px] w-px bg-border-separator" />
              ) : null}
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-[26px] shrink-0 place-items-center rounded-full text-[13px] font-[560] tabular",
                  index === directions.length - 1
                    ? "bg-(--page-accent) text-(--page-accent-ink)"
                    : "bg-bg-fill text-text-secondary",
                )}
              >
                {index + 1}
              </span>
              <p className="pt-0.5 text-[15.5px] leading-snug text-pretty">{line}</p>
            </li>
          ))}
        </ol>
      ) : null}
      {landmarks.length > 0 ? (
        <ul className="flex flex-col divide-y divide-border-separator border-y border-border-separator">
          {landmarks.map((spot) => (
            <li key={spot.name} className="flex items-center gap-3 py-2.5 text-[15px]">
              <span className="grid size-8 place-items-center rounded-full bg-bg-fill text-text-secondary [--solar-stroke-width:1.75] [&_svg]:size-[17px]">
                {landmarkIcon(spot.icon)}
              </span>
              <span className="flex-1">{spot.name}</span>
              <span className="text-text-secondary">{spot.say}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {landmarks.length > 0 ? (
        <p className="text-[13px] text-text-tertiary">
          {page.seoNoindex ? "Repères et position d'exemple. " : ""}Plan dessiné sans échelle.
        </p>
      ) : null}
    </section>
  );
}

/** Le taxi jaune, vu de côté : il dit « course » sans emprunter le logo de Yango. */
export function TaxiGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" aria-hidden="true" className={className}>
      <rect x="25" y="3" width="12" height="5" rx="1.6" className="fill-text-primary" />
      <path
        d="M4 28C3 22 5 19 10 18L18 16.5C22 10 26 8 32 8H38C43 8 47 11 51 16.5L57 18C60 19 61 21 61 26C61 29 60 30 57 30H7C5 30 4 29.5 4 28Z"
        className="fill-gold-solid"
      />
      <path
        d="M21.5 16.5C24.5 12.5 27 11 31 11V16.5ZM34 11H37.5C41.5 11 44.5 13 47.5 16.5H34Z"
        className="fill-text-on-paper"
      />
      {[17, 48].map((x) => (
        <g key={x}>
          <circle cx={x} cy="30" r="5.5" className="fill-text-on-paper" />
          <circle cx={x} cy="30" r="2.2" className="fill-paper" />
        </g>
      ))}
    </svg>
  );
}

/* ---- À propos ------------------------------------------------------------------------ */

function Row({ href, icon, title, value }: { href: string; icon: React.ReactNode; title: string; value: string }) {
  return (
    <a
      href={href}
      {...(href.startsWith("http") ? external : {})}
      className="group/row flex min-h-13 items-center gap-3 py-2 transition-[opacity] duration-150 pressed:opacity-55"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-bg-fill text-(--page-accent-text) [--solar-stroke-width:1.75] [&_svg]:size-[18px]">
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col leading-snug">
        <span className="truncate text-[15.5px]">{value}</span>
        <span className="text-[13px] text-text-secondary">{title}</span>
      </span>
      <AltArrowRightIcon className="size-4 shrink-0 text-text-tertiary transition-[translate] duration-200 group-hover/row:translate-x-0.5" />
    </a>
  );
}

export function AboutPanel({ page, model, plain }: { page: PublicPage; model: PageModel; plain?: boolean }) {
  const reviews = page.reviews ?? [];
  const hasContact = Boolean(model.telHref || model.mailHref || model.siteHref || model.socials.length > 0);
  return (
    <div className="flex flex-col gap-8">
      {page.description ? (
        <section className="flex flex-col gap-2.5">
          <SectionTitle plain={plain}>La maison</SectionTitle>
          <p className="text-[16.5px] leading-[1.55] text-pretty whitespace-pre-line">{page.description}</p>
          {page.goodToKnow && page.goodToKnow.length > 0 ? (
            <ul className="mt-1.5 flex flex-col gap-2">
              {page.goodToKnow.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[15px] text-text-secondary">
                  <CheckIcon className="size-[17px] shrink-0 text-text-tertiary [--solar-stroke-width:2]" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      {page.payments && page.payments.length > 0 ? (
        <section className="flex flex-col gap-3">
          <SectionTitle plain={plain}>Paiement</SectionTitle>
          <PaymentLogos accepted={page.payments} />
        </section>
      ) : null}

      {hasContact ? (
        <section className="flex flex-col gap-1">
          <SectionTitle plain={plain}>Contact</SectionTitle>
          <div className="flex flex-col divide-y divide-border-separator">
            {model.telHref && page.phone ? (
              <Row href={model.telHref} icon={<PhoneIcon />} title="Téléphone" value={page.phone} />
            ) : null}
            {model.mailHref && page.email ? (
              <Row href={model.mailHref} icon={<LetterIcon />} title="E-mail" value={page.email} />
            ) : null}
            {model.siteHref ? (
              <Row href={model.siteHref} icon={<GlobeIcon />} title="Site web" value={hostFromUrl(model.siteHref)} />
            ) : null}
            {model.socials.map((social) => (
              <Row
                key={social.key}
                href={social.href}
                icon={<SocialBrandIcon name={social.key} />}
                title="Réseau"
                value={social.label}
              />
            ))}
          </div>
        </section>
      ) : null}

      {reviews.length > 0 || model.reviewHref ? (
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <SectionTitle plain={plain}>Avis</SectionTitle>
            {reviews.length > 0 ? <ExampleMark /> : null}
          </div>
          {reviews.length > 0 ? (
            <ul className="flex flex-col gap-2.5 @2xl/page:grid @2xl/page:grid-cols-2">
              {reviews.map((review) => (
                <li
                  key={review.text}
                  className="flex flex-col gap-2 rounded-[20px] bg-bg-surface p-4 shadow-(--shadow-border)"
                >
                  <p className="text-[15.5px] leading-[1.5] text-pretty">«&nbsp;{review.text}&nbsp;»</p>
                  <p className="text-[13.5px] text-text-secondary">{review.author}</p>
                </li>
              ))}
            </ul>
          ) : null}
          {model.reviewHref ? (
            <a href={model.reviewHref} {...external} className={cn(surfaceLink, "h-11 text-[15px]")}>
              <StarIcon />
              Laisser un avis sur Google
            </a>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}

/* ---- Les onglets d'une page ------------------------------------------------------------ */

export type TabIcons = Record<"articles" | "images" | "horaires" | "acces" | "a-propos", React.ReactNode>;

/** Les rubriques d'un commerce, dans l'ordre utile, sans rubrique vide. */
export function buildTabs(
  page: PublicPage,
  model: PageModel,
  look: PageStyle,
  { icons, plain }: { icons?: TabIcons; plain?: boolean } = {},
): TabDef[] {
  const hasAbout = Boolean(page.description || model.telHref || model.mailHref || model.socials.length > 0);
  return [
    page.services && page.services.length > 0
      ? {
          id: "articles",
          label: look === "comptoir" ? (page.orderVerb ?? "Commander") : look === "quartier" ? "Prestations" : "Carte",
          icon: icons?.articles,
          node: <ServicesPanel page={page} look={look} plain={plain} />,
        }
      : null,
    page.gallery.length > 0
      ? {
          id: "images",
          label: "Images",
          icon: icons?.images,
          node: <PhotosPanel page={page} look={look} plain={plain} />,
        }
      : null,
    page.hours.length > 0
      ? { id: "horaires", label: "Horaires", icon: icons?.horaires, node: <HoursPanel page={page} plain={plain} /> }
      : null,
    page.address
      ? {
          id: "acces",
          label: "Accès",
          icon: icons?.acces,
          node: <AccessPanel page={page} model={model} plan={look !== "quartier"} plain={plain} />,
        }
      : null,
    hasAbout
      ? {
          id: "a-propos",
          label: "À propos",
          icon: icons?.["a-propos"],
          node: <AboutPanel page={page} model={model} plain={plain} />,
        }
      : null,
  ].filter((tab) => tab !== null);
}

/** Photo de couverture : la petite version tout de suite, la grande si l'écran la mérite. */
export function CoverPhoto({ page, className }: { page: PublicPage; className?: string }) {
  const photo = page.gallery[0];
  const src = page.cover ?? photo?.url;
  if (!src) return null;
  return (
    <>
      {/* oxlint-disable-next-line nextjs/no-img-element -- photos WebP en deux tailles, sans surcoût client */}
      <img
        src={src}
        srcSet={!page.cover && photo?.thumb ? `${photo.thumb} 480w, ${photo.url} 1200w` : undefined}
        sizes="(min-width: 48rem) 1200px, 100vw"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className={cn("size-full object-cover", className)}
      />
    </>
  );
}

/** Mention tiekMoi (rel="nofollow", 10-seo.md §5) et crédits des photos de démonstration. */
export function PageFooter({ page }: { page: PublicPage }) {
  if (page.showBranding === false) return <div className="h-10" />;
  return (
    <footer className="py-8 text-center">
      <a
        href="/"
        rel="nofollow"
        className="inline-flex h-11 items-center gap-1.5 text-[13.5px] text-text-tertiary transition-colors duration-200 hover:text-text-secondary"
      >
        Créé avec <span className="font-[560] text-text-secondary">tiekMoi</span>
      </a>
    </footer>
  );
}
