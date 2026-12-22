import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { RouteIcon } from "@solar-icons/react/linear/route";
import { StarIcon } from "@solar-icons/react/linear/star";
import { WalletIcon } from "@solar-icons/react/linear/wallet";
import type * as React from "react";
import { cn } from "@/lib/utils";
import { SocialBrandIcon } from "../brand-icons";
import type { PageModel } from "../model";
import { fcfa, type PageV3, photoUrl } from "./data";
import { LandmarkPlan, landmarkIcon } from "./landmark-plan";
import { PhotoThumb } from "./lightbox";
import { WeekBand } from "./live";
import { ShopMark } from "./marks";
import { OrderStepper } from "./order";

/*
 * Le contenu des onglets. Les données et les règles sont communes ; chaque design choisit
 * sa composition (`look`), pour que les trois pages ne soient pas trois habillages.
 */

export type Look = "rue" | "comptoir" | "quartier";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cn("text-[19px] leading-snug font-[560] tracking-[-0.015em]", className)}>{children}</h2>;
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

export function ServicesPanel({ page, look }: { page: PageV3; look: Look }) {
  const { services, servicesTitle, photos } = page.extra;
  const photoIndex = (file?: string) => photos.findIndex((photo) => photo.file === file);
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <SectionTitle>{servicesTitle}</SectionTitle>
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
                    <PhotoThumb index={index} primary={false} className="aspect-[5/4] w-full rounded-[16.5px]" />
                  ) : (
                    <span className="grid aspect-[5/4] w-full place-items-center rounded-[16.5px] bg-(--page-accent-subtle) text-(--page-accent-text)">
                      <ShopMark page={page} className="size-14 opacity-50" />
                    </span>
                  )}
                  <span className="absolute right-1.5 bottom-1.5">
                    <OrderStepper service={service} floating />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-0.5 px-2 pt-2.5 pb-1.5">
                  <h3 className="text-[15.5px] leading-snug font-[540] text-balance">{service.name}</h3>
                  <p className="text-[13px] leading-snug text-text-secondary">{service.detail}</p>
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
                {look === "rue" && index >= 0 ? (
                  <PhotoThumb
                    index={index}
                    primary={false}
                    sizes="72px"
                    className="size-[62px] shrink-0 rounded-[15px] squircle"
                  />
                ) : null}
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <h3 className="text-[16px] leading-snug font-[530] tracking-[-0.01em]">{service.name}</h3>
                  <p className="text-[14px] leading-snug text-text-secondary">{service.detail}</p>
                  <p className="text-[14.5px] text-text-primary tabular">
                    {fcfa(service.price)}
                    {service.minutes ? (
                      <span className="text-text-tertiary">
                        {" "}
                        ·{" "}
                        {service.minutes >= 60
                          ? `${Math.floor(service.minutes / 60)} h${service.minutes % 60 ? ` ${service.minutes % 60}` : ""}`
                          : `${service.minutes} min`}
                      </span>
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
        Prix d&apos;exemple. La commande part sur WhatsApp ; le commerce confirme avant tout paiement.
      </p>
    </section>
  );
}

/* ---- Images -------------------------------------------------------------------------- */

export function PhotosPanel({ page, look }: { page: PageV3; look: Look }) {
  const photos = page.extra.photos;
  const layouts: Record<Look, { grid: string; tile: (i: number) => string; caption: boolean }> = {
    /* Une grande, puis des paires : comme une carte de restaurant. */
    rue: {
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
  const layout = layouts[look];
  return (
    <section className="flex flex-col gap-3">
      <SectionTitle className="sr-only">Images</SectionTitle>
      <div className={layout.grid}>
        {photos.map((photo, index) => (
          <PhotoThumb key={photo.file} index={index} className={layout.tile(index)}>
            {layout.caption ? (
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

export function HoursPanel({ page }: { page: PageV3 }) {
  return (
    <section>
      <SectionTitle className="sr-only">Horaires</SectionTitle>
      <WeekBand hours={page.hours} timezone={page.timezone} note={page.hoursNote} />
    </section>
  );
}

/* ---- Accès --------------------------------------------------------------------------- */

export function AccessPanel({ page, model, plan = true }: { page: PageV3; model: PageModel; plan?: boolean }) {
  const { extra } = page;
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <SectionTitle>{page.address}</SectionTitle>
        <p className="text-[15px] text-text-secondary">{[page.neighborhood, page.city].filter(Boolean).join(", ")}</p>
      </div>
      {plan ? (
        <LandmarkPlan
          extra={extra}
          name={page.name}
          mark={<ShopMark page={page} />}
          animated={false}
          className="aspect-[4/3] w-full rounded-[22px] shadow-(--shadow-border) squircle"
        />
      ) : null}
      <ol className="flex flex-col">
        {extra.directions.map((line, index) => (
          <li key={line} className="relative flex gap-3.5 pb-4 last:pb-0">
            {index < extra.directions.length - 1 ? (
              <span aria-hidden="true" className="absolute top-7 bottom-0 left-[12.5px] w-px bg-border-separator" />
            ) : null}
            <span
              aria-hidden="true"
              className={cn(
                "grid size-[26px] shrink-0 place-items-center rounded-full text-[13px] font-[560] tabular",
                index === extra.directions.length - 1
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
      <ul className="flex flex-col divide-y divide-border-separator border-y border-border-separator">
        {extra.landmarks.map((spot) => (
          <li key={spot.name} className="flex items-center gap-3 py-2.5 text-[15px]">
            <span className="grid size-8 place-items-center rounded-full bg-bg-fill text-text-secondary [--solar-stroke-width:1.75] [&_svg]:size-[17px]">
              {landmarkIcon(spot.icon)}
            </span>
            <span className="flex-1">{spot.name}</span>
            <span className="text-text-secondary">{spot.say}</span>
          </li>
        ))}
      </ul>
      {model.mapsHref ? (
        <a
          href={model.mapsHref}
          {...external}
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-bg-surface text-[16px] font-[540] shadow-(--shadow-border) transition-[scale,box-shadow] duration-200 ease-out hover:shadow-(--shadow-border-hover) pressed:scale-[0.98] [--solar-stroke-width:1.75] [&_svg]:size-5"
        >
          <RouteIcon />
          Ouvrir dans Google Maps
        </a>
      ) : null}
      <p className="text-[13px] text-text-tertiary">Plan de repères d&apos;exemple, dessiné sans échelle.</p>
    </section>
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
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-(--page-accent-subtle) text-(--page-accent-text) [--solar-stroke-width:1.75] [&_svg]:size-[18px]">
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

export function AboutPanel({ page, model }: { page: PageV3; model: PageModel }) {
  const { extra } = page;
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-2.5">
        <SectionTitle>La maison</SectionTitle>
        <p className="text-[16.5px] leading-[1.55] text-text-primary text-pretty whitespace-pre-line">
          {page.description}
        </p>
        <ul className="mt-1.5 flex flex-col gap-2">
          {extra.goodToKnow.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[15px] text-text-secondary">
              <CheckIcon className="size-[17px] shrink-0 text-(--page-accent-text) [--solar-stroke-width:2]" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionTitle>Paiement</SectionTitle>
        <ul className="flex flex-wrap gap-1.5">
          {extra.payments.map((item) => (
            <li
              key={item}
              className="flex h-9 items-center gap-2 rounded-full bg-bg-surface ps-2.5 pe-3.5 text-[14.5px] shadow-(--shadow-border)"
            >
              {item.includes("MoMo") || item.includes("Money") ? (
                <span
                  aria-hidden="true"
                  className={cn("size-3 rounded-full", item.includes("MoMo") ? "bg-gold-solid" : "bg-warning-solid")}
                />
              ) : (
                <WalletIcon className="size-4 text-text-secondary [--solar-stroke-width:1.75]" />
              )}
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-1">
        <SectionTitle>Contact</SectionTitle>
        <div className="flex flex-col divide-y divide-border-separator">
          {model.telHref && page.phone ? (
            <Row href={model.telHref} icon={<PhoneIcon />} title="Téléphone" value={page.phone} />
          ) : null}
          {model.mailHref && page.email ? (
            <Row href={model.mailHref} icon={<LetterIcon />} title="E-mail" value={page.email} />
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

      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <SectionTitle>Avis</SectionTitle>
          <ExampleMark />
        </div>
        <ul className="flex flex-col gap-2.5 @2xl/page:grid @2xl/page:grid-cols-2">
          {extra.reviews.map((review) => (
            <li
              key={review.text}
              className="flex flex-col gap-2 rounded-[20px] bg-bg-surface p-4 shadow-(--shadow-border)"
            >
              <p className="text-[15.5px] leading-[1.5] text-pretty">« {review.text} »</p>
              <p className="text-[13.5px] text-text-secondary">{review.author}</p>
            </li>
          ))}
        </ul>
        {model.reviewHref ? (
          <a
            href={model.reviewHref}
            {...external}
            className="flex h-11 items-center justify-center gap-2 rounded-full bg-bg-surface text-[15px] font-[540] shadow-(--shadow-border) transition-[scale,box-shadow] duration-200 hover:shadow-(--shadow-border-hover) pressed:scale-[0.98] [--solar-stroke-width:1.75] [&_svg]:size-[18px]"
          >
            <StarIcon />
            Laisser un avis sur Google
          </a>
        ) : null}
      </section>
    </div>
  );
}

/** Photo de couverture, avec la petite version tout de suite et la grande si l'écran la mérite. */
export function CoverPhoto({ page, index = 0, className }: { page: PageV3; index?: number; className?: string }) {
  const photo = page.extra.photos[index];
  if (!photo) return null;
  return (
    <>
      {/* oxlint-disable-next-line nextjs/no-img-element -- photos WebP en deux tailles, sans surcoût client */}
      <img
        src={photoUrl(page.slug, photo.file, 1200)}
        srcSet={`${photoUrl(page.slug, photo.file, 480)} 480w, ${photoUrl(page.slug, photo.file, 1200)} 1200w`}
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

export function PageFooter() {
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
