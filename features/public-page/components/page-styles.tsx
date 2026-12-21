import { Widget4Icon } from "@solar-icons/react/bold/widget-4";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { GlobeIcon } from "@solar-icons/react/linear/globe";
import { InfoCircleIcon } from "@solar-icons/react/linear/info-circle";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { RouteIcon } from "@solar-icons/react/linear/route";
import { StarIcon } from "@solar-icons/react/linear/star";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";
import { buttonVariants } from "@/components/ui/button-variants";
import { NdopTexture } from "@/components/ui/ndop";
import { cn } from "@/lib/utils";
import { WhatsAppBrandIcon } from "../brand-icons";
import type { PageModel } from "../model";
import type { PublicPage } from "../types";
import { initials } from "../utils";
import { GalleryGrid } from "./gallery-grid";
import { OpenNow } from "./open-now";
import { PageInfo } from "./page-info";
import { StatusRing } from "./status-ring";

/*
 * Les trois styles de la page publique, à la taille réelle d'un téléphone (texte 15 à 17 px,
 * marges 16 px), centrés sur ordinateur. Même modèle (buildPageModel), mêmes blocs
 * d'information (PageInfo) : seuls l'en-tête, les actions et la galerie changent.
 *
 * - Profil : la lecture de TikTok. Photo fondue, grand nom, logo cerclé du statut, trois
 *   faits, bouton plein + bouton gris + bouton rond, raccourcis ronds, grille bord à bord.
 * - Vitrine : la photo d'abord, le nom écrit dessus ; une feuille remonte avec les actions ;
 *   WhatsApp reste collé en bas (MobileDock primary).
 * - Carte : identité au centre comme une carte de visite, anneau cousu doré, quatre actions
 *   rondes de fiche contact, raccourcis cousus, onglets et tuiles arrondies.
 */

type Props = { page: PublicPage; model: PageModel };

function Photo({ src, className, eager = false }: { src: string; className?: string; eager?: boolean }) {
  return (
    <>
      {/* oxlint-disable-next-line nextjs/no-img-element -- couverture WebP / R2 IMAGES sans surcoût client */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn("absolute inset-0 size-full object-cover", className)}
      />
    </>
  );
}

function Logo({ page, className }: { page: PublicPage; className?: string }) {
  return (
    <span
      className={cn(
        "relative grid size-full place-items-center overflow-hidden bg-bg-surface font-bold text-(--page-accent-text)",
        className,
      )}
    >
      {page.logo ? (
        <>
          {/* oxlint-disable-next-line nextjs/no-img-element -- logo WebP / R2 IMAGES */}
          <img src={page.logo} alt={page.name} decoding="async" className="size-full object-cover" />
        </>
      ) : (
        <span aria-hidden="true">{initials(page.name)}</span>
      )}
    </span>
  );
}

/** Couverture sans photo : l'accent de la page, habillé de touches Ndop mates. */
function AccentCover({ page }: { page: PublicPage }) {
  return (
    <>
      <NdopTexture corner="top-right" size={280} seed={page.ndopSeed ?? 8} tone="on-accent" />
      <NdopTexture corner="bottom-left" size={160} seed={(page.ndopSeed ?? 8) + 3} tone="on-accent" strength={0.65} />
    </>
  );
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Action principale : WhatsApp, sinon l'appel, sinon le site. */
function primaryAction(model: PageModel) {
  if (model.waHref) return { href: model.waHref, label: "WhatsApp", icon: <WhatsAppBrandIcon />, external: true };
  if (model.telHref) return { href: model.telHref, label: "Appeler", icon: <PhoneIcon />, external: false };
  if (model.siteHref) return { href: model.siteHref, label: "Site web", icon: <GlobeIcon />, external: true };
  return null;
}

/** Raccourcis ronds (« à la une ») vers les blocs de la page. */
function shortcuts(page: PublicPage, model: PageModel) {
  return [
    page.gallery.length > 0
      ? { href: "#photos", label: "Photos", image: page.gallery[0].url, icon: <GalleryIcon /> }
      : null,
    page.hours.length > 0 ? { href: "#horaires", label: "Horaires", icon: <ClockCircleIcon /> } : null,
    model.embedUrl || page.address
      ? { href: model.embedUrl ? "#adresse" : "#contact", label: "Adresse", icon: <MapPointIcon /> }
      : null,
    model.socials.length > 0 ? { href: "#reseaux", label: "Réseaux", icon: <UsersGroupRoundedIcon /> } : null,
    model.reviewHref ? { href: "#avis", label: "Avis", icon: <StarIcon /> } : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);
}

function Ctas({ page, model }: Props) {
  if (!model.ctaHref && !model.ctaSecondaryHref) return null;
  return (
    <div className="flex flex-col gap-2">
      {model.ctaHref ? (
        <a
          href={model.ctaHref}
          {...external}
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
      {model.ctaSecondaryHref ? (
        <a
          href={model.ctaSecondaryHref}
          {...(model.ctaSecondaryHref.startsWith("https://tiekmoi.com/") ? {} : external)}
          className={buttonVariants({ variant: "surface", size: "lg", block: true })}
        >
          {page.ctaSecondary?.label || "Découvrir"}
        </a>
      ) : null}
    </div>
  );
}

const gridCols: Record<number, string> = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" };

const pressable =
  "transition-[scale,background-color] duration-200 ease-out pressed:scale-[0.97] [--solar-stroke-width:1.9]";

/* ---- A · Profil ------------------------------------------------------------------------ */

export function ProfilStyle({ page, model }: Props) {
  const primary = primaryAction(model);
  const secondary = model.telHref && primary?.label !== "Appeler" ? { href: model.telHref, label: "Appeler" } : null;
  const round = model.mapsHref ?? model.siteHref;
  const items = shortcuts(page, model);
  return (
    <>
      <div className="relative h-[300px] w-full overflow-hidden bg-(--page-accent) sm:h-[340px]">
        {model.heroImage ? <Photo src={model.heroImage} eager /> : <AccentCover page={page} />}
        <span className="absolute inset-0 bg-linear-to-b from-black/25 via-transparent via-40% to-bg-page" />
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-[32rem] flex-col">
        <header className="-mt-[118px] flex items-end justify-between gap-3 px-4">
          <div className="flex min-w-0 flex-col gap-1 pb-1">
            <h1 className="text-[34px] leading-[1.04] font-bold tracking-[-0.025em] text-balance">{page.name}</h1>
            <p className="text-[16px] text-text-secondary">@{page.slug}</p>
          </div>
          <StatusRing hours={page.hours} timezone={page.timezone} className="size-[112px] shrink-0">
            <Logo page={page} className="rounded-full text-[34px]" />
          </StatusRing>
        </header>
        <dl className="mt-5 flex gap-9 px-4">
          {model.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse">
              <dt className="text-[15px] text-text-secondary">{fact.label}</dt>
              <dd className="text-[21px] font-bold tracking-[-0.01em] tabular">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <nav aria-label="Actions rapides" className="mt-5 flex gap-2 px-4">
          {primary ? (
            <a
              href={primary.href}
              {...(primary.external ? external : {})}
              className={cn(
                "btn-solid flex h-[46px] flex-[1.35] items-center justify-center gap-2 rounded-full text-[16px] font-semibold [&_svg]:size-5",
                "[--btn-color:var(--color-whatsapp-solid)] [--btn-color-hover:var(--color-whatsapp-solid)]",
                pressable,
              )}
            >
              {primary.icon}
              {primary.label}
            </a>
          ) : null}
          {secondary ? (
            <a
              href={secondary.href}
              className={cn(
                "flex h-[46px] flex-1 items-center justify-center rounded-full bg-bg-fill text-[16px] font-semibold hover:bg-bg-fill-strong",
                pressable,
              )}
            >
              {secondary.label}
            </a>
          ) : null}
          {round ? (
            <a
              href={round}
              {...external}
              aria-label={model.mapsHref ? "Itinéraire" : "Site web"}
              className={cn(
                "grid size-[46px] shrink-0 place-items-center rounded-full bg-bg-fill hover:bg-bg-fill-strong [&_svg]:size-[21px]",
                pressable,
              )}
            >
              {model.mapsHref ? <RouteIcon /> : <GlobeIcon />}
            </a>
          ) : null}
        </nav>
        <div className="mt-4 flex flex-col gap-2 px-4">
          {page.tagline ? <p className="text-[15px] leading-[1.38] text-pretty">{page.tagline}</p> : null}
          <div className="flex flex-wrap items-center gap-2 text-[14px] text-text-secondary">
            <OpenNow hours={page.hours} timezone={page.timezone} />
            {page.address ? (
              <span className="flex items-center gap-1.5 [--solar-stroke-width:2] [&_svg]:size-4">
                <MapPointIcon />
                {page.address}
              </span>
            ) : null}
          </div>
        </div>
        {items.length > 0 ? (
          <nav aria-label="Raccourcis" className="mt-5 flex gap-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex w-[70px] shrink-0 flex-col items-center gap-1.5"
              >
                <span className="relative size-[70px] rounded-full p-[3px] ring-[1.5px] ring-border-strong transition-[scale] duration-200 ease-out group-active:scale-95">
                  <span className="relative grid size-full place-items-center overflow-hidden rounded-full bg-(--page-accent-subtle) text-(--page-accent-text) [--solar-stroke-width:1.75] [&_svg]:size-6">
                    {"image" in item && item.image ? <Photo src={item.image} /> : item.icon}
                  </span>
                </span>
                <span className="text-[12px] font-medium">{item.label}</span>
              </a>
            ))}
          </nav>
        ) : null}
        <div className="mt-4 px-4">
          <Ctas page={page} model={model} />
        </div>
        {page.gallery.length > 0 ? (
          <>
            <div className="mt-5 grid grid-cols-2 border-b border-border-separator">
              <a
                href="#photos"
                aria-current="true"
                className="relative flex h-11 items-center justify-center [&_svg]:size-6"
              >
                <Widget4Icon />
                <span className="sr-only">Photos</span>
                <span className="absolute bottom-0 h-[2px] w-16 rounded-full bg-text-primary" />
              </a>
              <a
                href="#infos"
                className="flex h-11 items-center justify-center text-text-tertiary [--solar-stroke-width:1.9] [&_svg]:size-6"
              >
                <InfoCircleIcon />
                <span className="sr-only">Infos</span>
              </a>
            </div>
            <GalleryGrid id="photos" layout="edge" title={null} photos={page.gallery} pageName={page.name} />
          </>
        ) : null}
        <div id="infos" className="mt-7 flex scroll-mt-6 flex-col gap-7 px-4">
          <PageInfo page={page} model={model} showGallery={false} />
        </div>
      </div>
    </>
  );
}

/* ---- B · Vitrine ----------------------------------------------------------------------- */

export function VitrineStyle({ page, model }: Props) {
  const quick = [
    model.telHref ? { href: model.telHref, label: "Appeler", icon: <PhoneIcon />, external: false } : null,
    model.mapsHref ? { href: model.mapsHref, label: "Itinéraire", icon: <RouteIcon />, external: true } : null,
    page.hours.length > 0 ? { href: "#horaires", label: "Horaires", icon: <ClockCircleIcon />, external: false } : null,
    model.siteHref ? { href: model.siteHref, label: "Site web", icon: <GlobeIcon />, external: true } : null,
  ]
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .slice(0, 3);
  return (
    <>
      <div className="relative h-[min(560px,68dvh)] w-full overflow-hidden bg-(--page-accent)">
        {model.heroImage ? <Photo src={model.heroImage} eager className="scale-105" /> : <AccentCover page={page} />}
        <span className="absolute inset-0 bg-linear-to-b from-black/35 via-black/5 via-30% to-black/85" />
        <header className="absolute inset-x-0 bottom-12 mx-auto flex w-full max-w-[32rem] flex-col items-start gap-2.5 px-4 text-white">
          <span className="relative size-14 overflow-hidden rounded-[16px] ring-2 ring-white/25 squircle">
            <Logo page={page} className="text-[20px]" />
          </span>
          <h1 className="text-[40px] leading-[1.02] font-bold tracking-[-0.03em] text-balance">{page.name}</h1>
          <p className="text-[15px] text-white/80">{model.categoryBadge}</p>
          <span className="rounded-full bg-black/25 p-0.5 backdrop-blur-md">
            <OpenNow hours={page.hours} timezone={page.timezone} />
          </span>
        </header>
      </div>
      <div className="relative z-10 -mt-7 rounded-t-[28px] bg-bg-page pt-3">
        <div className="mx-auto flex w-full max-w-[32rem] flex-col gap-5 px-4">
          <span aria-hidden="true" className="mx-auto block h-[5px] w-9 rounded-full bg-border-strong" />
          {quick.length > 0 ? (
            <nav aria-label="Actions rapides" className={cn("grid gap-2", gridCols[quick.length])}>
              {quick.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  {...(action.external ? external : {})}
                  className={cn(
                    "flex h-[62px] flex-col items-center justify-center gap-1 rounded-[16px] bg-bg-fill text-[13px] font-semibold text-(--page-accent-text) hover:bg-bg-fill-strong [&_svg]:size-[22px]",
                    pressable,
                  )}
                >
                  {action.icon}
                  {action.label}
                </a>
              ))}
            </nav>
          ) : null}
          {page.tagline ? <p className="text-[16px] leading-[1.38] text-pretty">{page.tagline}</p> : null}
          <Ctas page={page} model={model} />
          {page.gallery.length > 0 ? (
            <GalleryGrid id="photos" layout="masonry" title="Photos" photos={page.gallery} pageName={page.name} />
          ) : null}
          <div id="infos" className="flex scroll-mt-6 flex-col gap-7">
            <PageInfo page={page} model={model} showGallery={false} />
          </div>
        </div>
      </div>
    </>
  );
}

/* ---- C · Carte Ndop -------------------------------------------------------------------- */

export function CarteStyle({ page, model }: Props) {
  const actions = [
    model.waHref
      ? { href: model.waHref, label: "WhatsApp", icon: <WhatsAppBrandIcon />, external: true, main: true }
      : null,
    model.telHref ? { href: model.telHref, label: "Appeler", icon: <PhoneIcon />, external: false, main: false } : null,
    model.mapsHref
      ? { href: model.mapsHref, label: "Itinéraire", icon: <RouteIcon />, external: true, main: false }
      : null,
    model.siteHref
      ? { href: model.siteHref, label: "Site", icon: <GlobeIcon />, external: true, main: false }
      : model.mailHref
        ? { href: model.mailHref, label: "Email", icon: <LetterIcon />, external: false, main: false }
        : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);
  const items = shortcuts(page, model).slice(0, 4);
  const tabs = [
    page.gallery.length > 0 ? { href: "#photos", label: "Photos" } : null,
    page.hours.length > 0 ? { href: "#horaires", label: "Horaires" } : null,
    { href: "#infos", label: "Infos" },
  ].filter((item): item is NonNullable<typeof item> => item !== null);
  return (
    <>
      <div className="relative h-[196px] w-full overflow-hidden bg-(--page-accent) sm:h-[236px]">
        {page.cover ? <Photo src={page.cover} eager /> : <AccentCover page={page} />}
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-[32rem] flex-col">
        <header className="-mt-[58px] flex flex-col items-center px-4 text-center">
          <span className="relative grid size-[116px] place-items-center">
            <svg viewBox="0 0 116 116" className="absolute inset-0 size-full text-gold-solid" aria-hidden="true">
              <rect
                x="2"
                y="2"
                width="112"
                height="112"
                rx="36"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeDasharray="6 3.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="relative size-[100px] overflow-hidden rounded-[30px] shadow-raised squircle">
              <Logo page={page} className="text-[32px]" />
            </span>
          </span>
          <h1 className="mt-3 text-[28px] leading-[1.1] font-bold tracking-[-0.02em] text-balance">{page.name}</h1>
          <p className="mt-1 text-[15px] text-text-secondary">{model.categoryBadge}</p>
          <div className="mt-3">
            <OpenNow hours={page.hours} timezone={page.timezone} />
          </div>
        </header>
        {actions.length > 0 ? (
          <nav aria-label="Actions rapides" className={cn("mt-5 grid gap-2 px-4", gridCols[actions.length])}>
            {actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                {...(action.external ? external : {})}
                className="group flex flex-col items-center gap-1.5"
              >
                <span
                  className={cn(
                    "grid size-[54px] place-items-center rounded-full transition-[scale] duration-200 ease-out group-active:scale-95 [--solar-stroke-width:1.9] [&_svg]:size-6",
                    action.main ? "bg-whatsapp-solid text-white" : "bg-bg-fill text-(--page-accent-text)",
                  )}
                >
                  {action.icon}
                </span>
                <span className="text-[12px] font-medium">{action.label}</span>
              </a>
            ))}
          </nav>
        ) : null}
        {page.tagline ? (
          <p className="mt-5 px-6 text-center text-[16px] leading-[1.38] text-pretty">{page.tagline}</p>
        ) : null}
        {items.length > 0 ? (
          <nav aria-label="Raccourcis" className="mt-5 flex justify-center gap-4 px-4">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex w-[68px] shrink-0 flex-col items-center gap-1.5"
              >
                <span className="relative grid size-[68px] place-items-center transition-[scale] duration-200 ease-out group-active:scale-95">
                  <svg
                    viewBox="0 0 68 68"
                    className="absolute inset-0 size-full text-(--page-accent-text)"
                    aria-hidden="true"
                  >
                    <circle
                      cx="34"
                      cy="34"
                      r="32.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeDasharray="4.6 3"
                    />
                  </svg>
                  <span className="relative grid size-[58px] place-items-center overflow-hidden rounded-full bg-(--page-accent-subtle) text-(--page-accent-text) [--solar-stroke-width:1.75] [&_svg]:size-6">
                    {"image" in item && item.image ? <Photo src={item.image} /> : item.icon}
                  </span>
                </span>
                <span className="text-[12px] font-medium">{item.label}</span>
              </a>
            ))}
          </nav>
        ) : null}
        <div className="mt-5 px-4">
          <Ctas page={page} model={model} />
        </div>
        <nav
          aria-label="Sections"
          className="mx-4 mt-5 grid auto-cols-fr grid-flow-col rounded-full bg-bg-fill p-[3px] text-[14px] font-semibold"
        >
          {tabs.map((tab, index) => (
            <a
              key={tab.href}
              href={tab.href}
              aria-current={index === 0 ? "true" : undefined}
              className={cn(
                "flex h-9 items-center justify-center rounded-full transition-[background-color,color] duration-200",
                index === 0 ? "bg-bg-surface shadow-raised" : "text-text-secondary hover:text-text-primary",
              )}
            >
              {tab.label}
            </a>
          ))}
        </nav>
        {page.gallery.length > 0 ? (
          <GalleryGrid
            id="photos"
            layout="rounded"
            title={null}
            photos={page.gallery}
            pageName={page.name}
            className="mt-3 px-1"
          />
        ) : null}
        <div id="infos" className="mt-7 flex scroll-mt-6 flex-col gap-7 px-4">
          <PageInfo page={page} model={model} showGallery={false} />
        </div>
      </div>
    </>
  );
}
