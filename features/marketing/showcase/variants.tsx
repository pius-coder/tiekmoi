import { ChatRoundDotsIcon } from "@solar-icons/react/bold/chat-round-dots";
import { Widget4Icon } from "@solar-icons/react/bold/widget-4";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { GlobeIcon } from "@solar-icons/react/linear/globe";
import { InfoCircleIcon } from "@solar-icons/react/linear/info-circle";
import { LinkIcon } from "@solar-icons/react/linear/link";
import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { QrCodeIcon } from "@solar-icons/react/linear/qr-code";
import { RouteIcon } from "@solar-icons/react/linear/route";
import { ShareIcon } from "@solar-icons/react/linear/share";
import { SimCardIcon } from "@solar-icons/react/linear/sim-card";
import { NdopTexture } from "@/components/ui/ndop";
import { cn } from "@/lib/utils";
import type { ShowcaseIcon, ShowcaseProfile } from "./profiles";

/*
 * Les trois styles de page commerce : A Profil (la lecture de TikTok), B Vitrine (la photo
 * d'abord), C Carte Ndop (l'identité au centre). Composés à la vraie taille d'un écran iOS
 * (393 points de large : texte 17 pt, marges 16 pt, zone sûre de 54 pt), puis réduits par
 * le cadre iPhone (PhoneFrame viewport). La couleur de marque passe par --brand.
 */

const icons: Record<ShowcaseIcon, React.ReactNode> = {
  chat: <ChatRoundDotsIcon />,
  sim: <SimCardIcon />,
  globe: <GlobeIcon />,
  share: <ShareIcon />,
  phone: <PhoneIcon />,
  route: <RouteIcon />,
  clock: <ClockCircleIcon />,
};

function brandVars(profile: ShowcaseProfile) {
  return { "--brand": profile.brand, "--brand-ink": profile.brandInk } as React.CSSProperties;
}

function Photo({ src, className }: { src: string; className?: string }) {
  return (
    <>
      {/* oxlint-disable-next-line nextjs/no-img-element -- vitrine décorative, images locales légères */}
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className={cn("absolute inset-0 size-full object-cover", className)}
      />
    </>
  );
}

/** Bouton rond flottant sur la couverture (fond sombre flou, comme sur TikTok). */
function CoverButton({ children }: { children: React.ReactNode }) {
  return (
    <span className="grid size-10 place-items-center rounded-full bg-black/30 text-white backdrop-blur-md [--solar-stroke-width:1.9] [&_svg]:size-[21px]">
      {children}
    </span>
  );
}

function CoverButtons() {
  return (
    <div className="absolute inset-x-4 top-[58px] flex justify-between">
      <CoverButton>
        <QrCodeIcon />
      </CoverButton>
      <CoverButton>
        <ShareIcon />
      </CoverButton>
    </div>
  );
}

function PhotoGrid({ profile, rounded = false }: { profile: ShowcaseProfile; rounded?: boolean }) {
  return (
    <div className={cn("grid grid-cols-3", rounded ? "gap-1" : "gap-px")}>
      {profile.tiles.map((tile) => (
        <span
          key={tile.caption}
          className={cn("relative aspect-[3/4] overflow-hidden bg-bg-fill", rounded && "rounded-[10px]")}
        >
          <Photo src={tile.src} />
          <span className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/55 to-transparent" />
          <span className="absolute bottom-2 left-2.5 text-[13px] font-semibold text-white">{tile.caption}</span>
        </span>
      ))}
    </div>
  );
}

/* ---- A · Profil ------------------------------------------------------------------------ */

export function VariantProfil({ profile }: { profile: ShowcaseProfile }) {
  const [primary, secondary] = profile.actions;
  return (
    <div className="min-h-full bg-bg-page pb-10 text-text-primary" style={brandVars(profile)}>
      <div className="relative h-[300px] overflow-hidden bg-black">
        <Photo src={profile.cover} className="opacity-90" />
        <span className="absolute inset-0 bg-linear-to-b from-black/35 via-transparent via-40% to-bg-page" />
        <CoverButtons />
      </div>
      <div className="relative -mt-[118px] flex items-end justify-between gap-3 px-4">
        <div className="flex min-w-0 flex-col gap-1 pb-1">
          <h3 className="text-[34px] leading-[1.04] font-bold tracking-[-0.025em] text-balance">{profile.name}</h3>
          <p className="text-[16px] text-text-secondary">@{profile.handle}</p>
        </div>
        <span className="relative size-[112px] shrink-0 rounded-full bg-bg-page p-[3px] ring-[3px] ring-(--brand)">
          <span className="relative block size-full overflow-hidden rounded-full">
            <Photo src={profile.logo} />
          </span>
        </span>
      </div>
      <dl className="mt-5 flex gap-9 px-4">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="text-[15px] text-text-secondary">{stat.label}</dt>
            <dd className="text-[21px] font-bold tracking-[-0.01em] tabular">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 grid grid-cols-[1.35fr_1fr_auto] gap-2 px-4">
        <span className="flex h-[46px] items-center justify-center gap-2 rounded-full bg-(--brand) text-[16px] font-semibold text-(--brand-ink) [&_svg]:size-5">
          {icons[primary.icon]}
          {primary.label}
        </span>
        <span className="flex h-[46px] items-center justify-center rounded-full bg-bg-fill text-[16px] font-semibold">
          {secondary.short}
        </span>
        <span className="grid size-[46px] place-items-center rounded-full bg-bg-fill [--solar-stroke-width:1.9] [&_svg]:size-[21px]">
          <ShareIcon />
        </span>
      </div>
      <p className="mt-4 px-4 text-[15px] leading-[1.38] text-pretty">{profile.tagline}</p>
      <p className="mt-2 flex items-center gap-1.5 px-4 text-[14px] font-medium text-text-primary [--solar-stroke-width:2] [&_svg]:size-4">
        <LinkIcon />
        {profile.link}
        <span className="text-text-tertiary">·</span>
        <span className="font-normal text-text-secondary">{profile.badge}</span>
      </p>
      <div className="mt-5 flex gap-4 overflow-hidden px-4">
        {profile.highlights.map((item) => (
          <span key={item.label} className="flex w-[70px] shrink-0 flex-col items-center gap-1.5">
            <span className="relative size-[70px] rounded-full p-[3px] ring-[1.5px] ring-border-strong">
              <span className="relative block size-full overflow-hidden rounded-full">
                <Photo src={item.src} />
              </span>
            </span>
            <span className="text-[12px] font-medium">{item.label}</span>
          </span>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 border-b border-border-separator">
        <span className="relative flex h-11 items-center justify-center text-text-primary [&_svg]:size-6">
          <Widget4Icon />
          <span className="absolute bottom-0 h-[2px] w-16 rounded-full bg-text-primary" />
        </span>
        <span className="flex h-11 items-center justify-center text-text-tertiary [--solar-stroke-width:1.9] [&_svg]:size-6">
          <InfoCircleIcon />
        </span>
      </div>
      <PhotoGrid profile={profile} />
    </div>
  );
}

/* ---- B · Vitrine ----------------------------------------------------------------------- */

export function VariantVitrine({ profile }: { profile: ShowcaseProfile }) {
  const [primary, ...quick] = profile.actions;
  return (
    <div className="relative min-h-full bg-bg-page text-text-primary" style={brandVars(profile)}>
      <div className="relative h-[540px] overflow-hidden bg-black">
        <Photo src={profile.cover} className="scale-110" />
        <span className="absolute inset-0 bg-linear-to-b from-black/45 via-black/10 via-30% to-black/90" />
        <CoverButtons />
        <div className="absolute inset-x-4 bottom-12 flex flex-col items-start gap-2.5 text-white">
          <span className="relative size-14 overflow-hidden rounded-[16px] ring-2 ring-white/25">
            <Photo src={profile.logo} />
          </span>
          <h3 className="text-[40px] leading-[1.02] font-bold tracking-[-0.03em] text-balance">{profile.name}</h3>
          <p className="text-[15px] text-white/80">
            {profile.category} · {profile.place}
          </p>
          <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-semibold backdrop-blur-md">
            <span className="size-2 rounded-full bg-(--brand)" />
            {profile.badge}
          </span>
        </div>
      </div>
      <div className="relative -mt-7 rounded-t-[28px] bg-bg-page px-4 pt-3 pb-28">
        <span className="mx-auto mb-4 block h-[5px] w-9 rounded-full bg-border-strong" />
        <div className="grid grid-cols-3 gap-2">
          {quick.map((action) => (
            <span
              key={action.label}
              className="flex h-[62px] flex-col items-center justify-center gap-1 rounded-[16px] bg-bg-fill text-[13px] font-semibold [--solar-stroke-width:1.9] [&_svg]:size-[22px]"
            >
              {icons[action.icon]}
              {action.short}
            </span>
          ))}
        </div>
        <p className="mt-4 text-[15px] leading-[1.38] text-pretty">{profile.tagline}</p>
        <div className="mt-5 columns-2 gap-2 [&>*]:mb-2">
          {profile.tiles.slice(0, 6).map((tile, index) => (
            <span
              key={tile.caption}
              className={cn(
                "relative block overflow-hidden rounded-[18px] bg-bg-fill",
                index % 3 === 0 ? "aspect-[3/4]" : "aspect-square",
              )}
            >
              <Photo src={tile.src} />
              <span className="absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-black/55 to-transparent" />
              <span className="absolute bottom-2.5 left-3 text-[13px] font-semibold text-white">{tile.caption}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="sticky bottom-0 -mt-24 px-4 pt-6 pb-9 [background:linear-gradient(transparent,var(--color-bg-page)_40%)]">
        <span className="flex h-[52px] items-center justify-center gap-2 rounded-full bg-(--brand) text-[17px] font-semibold text-(--brand-ink) shadow-raised [&_svg]:size-5">
          {icons[primary.icon]}
          {primary.label}
        </span>
      </div>
    </div>
  );
}

/* ---- C · Carte Ndop -------------------------------------------------------------------- */

export function VariantCarte({ profile }: { profile: ShowcaseProfile }) {
  return (
    <div className="min-h-full bg-bg-page pb-10 text-text-primary" style={brandVars(profile)}>
      <div className="relative h-[196px] overflow-hidden bg-accent-solid">
        <NdopTexture corner="top-right" size={260} seed={8} tone="on-accent" />
        <NdopTexture corner="bottom-left" size={150} seed={11} tone="on-accent" strength={0.6} />
        <CoverButtons />
      </div>
      <div className="relative -mt-[58px] flex flex-col items-center px-4 text-center">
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
            <Photo src={profile.logo} />
          </span>
        </span>
        <h3 className="mt-3 text-[28px] leading-[1.1] font-bold tracking-[-0.02em] text-balance">{profile.name}</h3>
        <p className="mt-1 text-[15px] text-text-secondary">
          {profile.category} · {profile.place}
        </p>
        <span className="mt-3 flex items-center gap-1.5 rounded-full bg-success-subtle px-3 py-1 text-[13px] font-semibold text-success-text">
          <span className="size-2 rounded-full bg-success-solid" />
          {profile.badge}
        </span>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-2 px-4">
        {profile.actions.map((action, index) => (
          <span key={action.label} className="flex flex-col items-center gap-1.5">
            <span
              className={cn(
                "grid size-[54px] place-items-center rounded-full [--solar-stroke-width:1.9] [&_svg]:size-6",
                index === 0 ? "bg-(--brand) text-(--brand-ink)" : "bg-bg-fill text-accent-text",
              )}
            >
              {icons[action.icon]}
            </span>
            <span className="text-[12px] font-medium">{action.short}</span>
          </span>
        ))}
      </div>
      <p className="mt-5 px-6 text-center text-[15px] leading-[1.38] text-pretty">{profile.tagline}</p>
      <div className="mt-5 flex justify-center gap-4 overflow-hidden px-4">
        {profile.highlights.slice(0, 4).map((item) => (
          <span key={item.label} className="flex w-[68px] shrink-0 flex-col items-center gap-1.5">
            <span className="relative grid size-[68px] place-items-center">
              <svg viewBox="0 0 68 68" className="absolute inset-0 size-full text-accent-text" aria-hidden="true">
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
              <span className="relative block size-[58px] overflow-hidden rounded-full">
                <Photo src={item.src} />
              </span>
            </span>
            <span className="text-[12px] font-medium">{item.label}</span>
          </span>
        ))}
      </div>
      <div className="mx-4 mt-5 grid grid-cols-3 rounded-full bg-bg-fill p-[3px] text-[14px] font-semibold">
        <span className="flex h-9 items-center justify-center rounded-full bg-bg-surface shadow-raised">Photos</span>
        <span className="flex h-9 items-center justify-center text-text-secondary">Services</span>
        <span className="flex h-9 items-center justify-center text-text-secondary">Infos</span>
      </div>
      <div className="mt-3 px-1">
        <PhotoGrid profile={profile} rounded />
      </div>
    </div>
  );
}

export const showcaseVariants = [
  { key: "profil", name: "Profil", Component: VariantProfil },
  { key: "vitrine", name: "Vitrine", Component: VariantVitrine },
  { key: "carte", name: "Carte", Component: VariantCarte },
] as const;
