import { MapPointIcon } from "@solar-icons/react/bold/map-point";
import { CheckReadIcon } from "@solar-icons/react/linear/check-read";
import { MapArrowRightIcon } from "@solar-icons/react/linear/map-arrow-right";
import { NdopArrow } from "@/components/ui/ndop";
import { ShopMark } from "@/features/public-page/components/marks";
import { YangoLogo } from "@/features/public-page/components/payments";
import { cn } from "@/lib/utils";
import { bakery, ndole, salon } from "../showcase/pages";
import { QrScan } from "./qr";

/*
 * Les illustrations des fonctionnalités : de petites scènes faites des vrais composants
 * (bulles, boutons, listes), pas d'images. Elles jouent une fois quand elles entrent à
 * l'écran (.iv-*, dans un <InView>). Tout chiffre y est marqué « exemple ».
 */

function Delay({ ms, className, children }: { ms: number; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("iv-pop", className)} style={{ animationDelay: `${ms}ms` }}>
      {children}
    </span>
  );
}

export function ExampleTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "rounded-full bg-bg-fill px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] text-text-tertiary uppercase",
        className,
      )}
    >
      Exemple
    </span>
  );
}

/* ---- WhatsApp : la conversation commence déjà écrite ------------------------------- */

export function ChatArt() {
  return (
    <div className="relative flex flex-col gap-2.5 rounded-[22px] bg-bg-page p-3.5 shadow-(--shadow-border)">
      <div className="flex items-center gap-2.5 pb-1">
        <span className="grid size-9 place-items-center rounded-full bg-bg-surface text-text-primary shadow-(--shadow-border)">
          <ShopMark page={bakery} />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-subhead font-semibold">Pâtisserie Saint-Michel</span>
          <span className="flex items-center gap-1.5 text-caption text-text-secondary">
            <span className="size-1.5 rounded-full bg-success-solid" />
            en ligne
          </span>
        </span>
      </div>
      <Delay
        ms={250}
        className="max-w-[86%] self-end rounded-[18px] rounded-br-[6px] bg-chat-out px-3 py-2 text-subhead text-pretty"
      >
        Bonjour, je viens de votre page tiekMoi. Vous faites les gâteaux d&apos;anniversaire ?
        <span className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-text-secondary tabular">
          10:42 <CheckReadIcon aria-hidden="true" className="size-3.5 [--solar-stroke-width:2]" />
        </span>
      </Delay>
      <Delay
        ms={1100}
        className="flex w-fit items-center gap-1 rounded-[18px] rounded-bl-[6px] bg-bg-surface px-3 py-2.5 shadow-(--shadow-border)"
      >
        {[0, 160, 320].map((delay) => (
          <span
            key={delay}
            className="size-1.5 animate-typing rounded-full bg-text-tertiary iv-loop"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </Delay>
      <Delay
        ms={2100}
        className="max-w-[86%] rounded-[18px] rounded-bl-[6px] bg-bg-surface px-3 py-2 text-subhead text-pretty shadow-(--shadow-border)"
      >
        Oui ! Commandez avant jeudi midi, on livre à Akwa.
      </Delay>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-7 right-6 flex items-center gap-1 text-footnote font-medium text-text-secondary"
      >
        <span className="-rotate-3">écrit pour votre client</span>
        <NdopArrow variant="down" className="mt-5 h-9 w-4 -rotate-12" />
      </span>
    </div>
  );
}

/* ---- Itinéraire : la route se trace jusqu'à la boutique ---------------------------- */

const ROUTE = "M30 138C58 136 64 112 92 108S118 82 146 80S170 58 196 56S226 40 250 34";

export function RouteArt() {
  return (
    <div className="flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-[20px] bg-bg-page shadow-(--shadow-border)">
        <svg viewBox="0 0 280 160" className="block w-full" aria-hidden="true">
          <defs>
            <mask id="landing-route-mask">
              <path d={ROUTE} pathLength="1" className="iv-draw" stroke="white" strokeWidth="8" fill="none" />
            </mask>
          </defs>
          <g stroke="var(--color-border-separator)" strokeWidth="1.2">
            {[22, 52, 82, 112, 142].map((y) => (
              <line key={`h${y}`} x1="0" x2="280" y1={y} y2={y + 6} />
            ))}
            {[40, 90, 140, 190, 240].map((x) => (
              <line key={`v${x}`} y1="0" y2="160" x1={x} x2={x - 12} />
            ))}
          </g>
          <path
            d="M-10 64C40 58 70 96 120 92S210 128 290 104"
            fill="none"
            stroke="var(--color-bg-fill)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <text x="214" y="124" className="fill-text-tertiary text-[8px] font-semibold tracking-[0.18em]">
            WOURI
          </text>
          <path d={ROUTE} fill="none" stroke="var(--color-accent-subtle)" strokeWidth="7" strokeLinecap="round" />
          <path
            d={ROUTE}
            fill="none"
            stroke="var(--color-accent-solid)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="5.5 3.2"
            mask="url(#landing-route-mask)"
          />
          <circle
            cx="30"
            cy="138"
            r="6"
            fill="var(--color-accent-solid)"
            stroke="var(--color-bg-surface)"
            strokeWidth="2.5"
          />
        </svg>
        <span className="absolute top-[13%] right-[6%] grid place-items-center text-accent-text">
          <span className="absolute size-5 animate-pulse-ring rounded-full bg-accent-solid/40 iv-loop" />
          <MapPointIcon className="relative size-7 drop-shadow-sm" />
        </span>
        <Delay
          ms={1500}
          className="absolute top-[30%] right-[17%] rounded-full bg-bg-surface px-2.5 py-1 text-caption font-semibold shadow-raised tabular"
        >
          6 min · Rue Joss
        </Delay>
        <span className="absolute bottom-2 left-9 text-caption font-semibold text-text-primary">Vous</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "Maps", icon: <MapArrowRightIcon /> },
          { label: "Yango", icon: <YangoLogo className="size-[22px] rounded-[6px]" /> },
        ].map((item) => (
          <span
            key={item.label}
            className="flex h-10 items-center justify-center gap-1.5 rounded-full bg-bg-page text-subhead font-medium shadow-(--shadow-border) [&_svg]:size-[18px]"
          >
            {item.icon}
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---- Photos : un éventail qui s'ouvre au survol ------------------------------------ */

const shots = [
  {
    label: "Pâtisserie",
    photo: bakery.gallery[1],
    rest: "-rotate-6 -translate-x-3",
    open: "group-hover:-rotate-12 group-hover:-translate-x-14",
  },
  { label: "Coiffure", photo: salon.gallery[0], rest: "rotate-0", open: "group-hover:-translate-y-2" },
  {
    label: "Restaurant",
    photo: ndole.gallery[0],
    rest: "rotate-6 translate-x-3",
    open: "group-hover:rotate-12 group-hover:translate-x-14",
  },
];

export function PhotoFan() {
  return (
    <div className="group relative grid h-44 place-items-center">
      {shots.map((shot, index) => (
        <Delay key={shot.label} ms={150 + index * 160} className="col-start-1 row-start-1">
          <span
            className={cn(
              "relative flex h-36 w-28 items-end overflow-hidden rounded-[18px] p-2 shadow-raised ring-[3px] ring-bg-surface squircle",
              "transition-transform duration-500 ease-spring",
              shot.rest,
              shot.open,
            )}
          >
            {/* oxlint-disable-next-line nextjs/no-img-element -- vignette WebP de 480 px */}
            <img
              src={shot.photo.thumb ?? shot.photo.url}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
            <span className="relative rounded-full bg-black/55 px-2 py-0.5 text-caption font-medium text-white">
              {shot.label}
            </span>
          </span>
        </Delay>
      ))}
    </div>
  );
}

/* ---- QR suivi : deux QR, deux compteurs -------------------------------------------- */

function Ticker({ to }: { to: number }) {
  return (
    <>
      <span aria-hidden="true" className="iv-tick tabular" style={{ "--to": to } as React.CSSProperties} />
      <span className="sr-only">{to}</span>
    </>
  );
}

export function QrArt() {
  return (
    <div className="flex items-center gap-4">
      <span className="relative shrink-0 rotate-[-4deg] rounded-[18px] bg-paper p-2.5 text-text-on-paper shadow-raised">
        <QrScan seed={11} loop="in-view" className="size-24" />
        <span className="mt-1.5 block text-center text-[10px] font-semibold tracking-[0.08em]">VITRINE</span>
      </span>
      <ul className="flex min-w-0 flex-1 flex-col gap-2">
        {[
          { label: "QR vitrine", value: 97, tone: "bg-accent-solid" },
          { label: "QR flyers", value: 41, tone: "bg-decor-strong" },
        ].map((row) => (
          <li
            key={row.label}
            className="flex items-center gap-2.5 rounded-[14px] bg-bg-page px-3 py-2.5 shadow-(--shadow-border)"
          >
            <span className={cn("size-2 rounded-full", row.tone)} />
            <span className="flex-1 text-subhead font-medium">{row.label}</span>
            <span className="text-headline">
              <Ticker to={row.value} />
            </span>
          </li>
        ))}
        <li className="flex justify-end">
          <ExampleTag />
        </li>
      </ul>
    </div>
  );
}

/* ---- Chiffres : la semaine en barres ----------------------------------------------- */

const week = [
  { day: "L", value: 38 },
  { day: "M", value: 52 },
  { day: "M", value: 44 },
  { day: "J", value: 61 },
  { day: "V", value: 78 },
  { day: "S", value: 96 },
  { day: "D", value: 57 },
];

export function WeekBars() {
  const max = Math.max(...week.map((entry) => entry.value));
  const total = week.reduce((sum, entry) => sum + entry.value, 0);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-3">
        <span className="flex flex-col">
          <span className="text-footnote text-text-secondary">Clics WhatsApp, 7 jours</span>
          <span className="text-large-title">
            <Ticker to={total} />
          </span>
        </span>
        <ExampleTag />
      </div>
      <div className="flex h-32 items-end gap-2">
        {week.map((entry, index) => (
          <span
            key={`${entry.day}-${index}`}
            className="group/bar relative flex h-full flex-1 flex-col justify-end gap-1.5"
          >
            <span
              className={cn(
                "iv-bar rounded-[8px] transition-opacity duration-200 group-hover/bar:opacity-80",
                entry.value === max ? "bg-accent-solid" : "bg-decor",
              )}
              style={{ height: `${(entry.value / max) * 82}%`, animationDelay: `${index * 70}ms` }}
            />
            <span className="text-center text-caption font-medium text-text-tertiary">{entry.day}</span>
            <span className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-text-primary px-2 py-0.5 text-caption font-semibold text-bg-page opacity-0 transition-[opacity,translate] duration-200 group-hover/bar:-translate-y-1 group-hover/bar:opacity-100 tabular">
              {entry.value}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
