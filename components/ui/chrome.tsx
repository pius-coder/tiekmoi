"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { haptic } from "@/lib/haptics";

/* ---- Barre de navigation à grand titre ------------------------------------------
 * Le grand titre se replie dans la barre en défilant, comme sur iPhone : animation liée
 * au défilement (animation-timeline), sans JavaScript. Sans prise en charge, la barre reste
 * simplement fixe avec son titre. La barre devient translucide quand le contenu passe dessous.
 */

export function NavBar({
  title,
  leading,
  trailing,
  large = true,
  className,
}: {
  title: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  large?: boolean;
  className?: string;
}) {
  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-30 grid h-11 grid-cols-[1fr_auto_1fr] items-center gap-2 px-2 pt-[env(safe-area-inset-top)]",
          "nav-bar-scroll",
          className,
        )}
      >
        <div className="flex min-w-0 justify-start">{leading}</div>
        <p className={cn("truncate text-headline", large && "nav-bar-inline-title")} aria-hidden={large || undefined}>
          {title}
        </p>
        <div className="flex min-w-0 justify-end">{trailing}</div>
      </header>
      {large ? <h1 className="nav-bar-large-title px-4 pt-0.5 pb-2 text-large-title text-balance">{title}</h1> : null}
    </>
  );
}

/* ---- Barre d'onglets flottante ----------------------------------------------------
 * Une capsule de matière qui flotte au-dessus du contenu (iOS 26). La pastille de l'onglet
 * actif glisse d'un onglet à l'autre : position calculée par la grille, pas de mesure.
 * Onglet actif : icône pleine et teinte accent ; les autres : icône au trait.
 */

type Tab = {
  value: string;
  label: string;
  icon: React.ReactNode;
  activeIcon: React.ReactNode;
  href?: string;
};

export function TabBar({
  tabs,
  value,
  onValueChange,
  className,
  "aria-label": ariaLabel,
}: {
  tabs: Tab[];
  value: string;
  onValueChange?: (value: string) => void;
  className?: string;
  "aria-label": string;
}) {
  const index = Math.max(
    0,
    tabs.findIndex((tab) => tab.value === value),
  );
  return (
    <nav
      aria-label={ariaLabel}
      className={cn("rounded-full p-1 squircle material-regular shadow-raised", className)}
      style={{ "--tab-count": tabs.length, "--tab-index": index } as React.CSSProperties}
    >
      <ul className="relative grid auto-cols-fr grid-flow-col">
        <li
          aria-hidden="true"
          className={cn(
            "absolute inset-y-0 left-0 w-[calc(100%/var(--tab-count))] rounded-full bg-bg-fill",
            "translate-x-[calc(100%*var(--tab-index))] transition-[translate] duration-400 ease-spring",
          )}
        />
        {tabs.map((tab) => {
          const active = tab.value === value;
          const Element = tab.href ? "a" : "button";
          return (
            <li key={tab.value} className="relative">
              <Element
                {...(tab.href ? { href: tab.href } : { type: "button" as const })}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  if (!active) haptic("selection");
                  onValueChange?.(tab.value);
                }}
                className={cn(
                  "flex h-[3.25rem] w-full min-w-16 flex-col items-center justify-center gap-0.5 rounded-full px-3",
                  "text-[0.625rem] leading-none font-semibold transition-[scale,color] duration-150 ease-out pressed:scale-[0.92]",
                  "[&_svg]:size-6",
                  active ? "text-accent-text" : "text-text-secondary",
                )}
              >
                {active ? tab.activeIcon : tab.icon}
                <span>{tab.label}</span>
              </Element>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ---- Cadre iPhone -----------------------------------------------------------------
 * Pour l'aperçu en direct dans l'éditeur et la vitrine. Proportions d'un iPhone récent,
 * Dynamic Island, barre d'état. Le contenu défile à l'intérieur de l'écran.
 */

export function PhoneFrame({
  children,
  className,
  time = "9:41",
}: {
  children: React.ReactNode;
  className?: string;
  time?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[393/852] w-[min(100%,20rem)] shrink-0 rounded-[3.25rem] bg-[oklch(0.18_0.01_85)] p-[0.6rem]",
        "shadow-[0_0_0_1.5px_oklch(0.42_0.01_85),0_0_0_3px_oklch(0.14_0.01_85),0_30px_60px_-20px_oklch(0_0_0/0.45)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute top-[22%] -left-[3px] h-[7%] w-[3px] rounded-l bg-[oklch(0.3_0.01_85)]"
      />
      <span
        aria-hidden="true"
        className="absolute top-[31%] -left-[3px] h-[7%] w-[3px] rounded-l bg-[oklch(0.3_0.01_85)]"
      />
      <span
        aria-hidden="true"
        className="absolute top-[26%] -right-[3px] h-[11%] w-[3px] rounded-r bg-[oklch(0.3_0.01_85)]"
      />
      <div className="relative size-full overflow-hidden rounded-[2.7rem] bg-bg-page [container-type:size]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-40 flex h-12 items-center justify-between px-7 pt-1 text-subhead font-semibold tabular"
        >
          <span>{time}</span>
          <span className="flex items-center gap-1">
            <svg viewBox="0 0 18 12" className="h-2.5 w-4 fill-current">
              <rect x="0" y="8" width="3" height="4" rx="1" />
              <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
              <rect x="10" y="3" width="3" height="9" rx="1" />
              <rect x="15" y="0" width="3" height="12" rx="1" />
            </svg>
            <svg viewBox="0 0 27 13" className="h-3 w-6 fill-current">
              <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity="0.4" />
              <rect x="2" y="2" width="18" height="9" rx="2" />
              <rect x="24.5" y="4" width="1.8" height="5" rx="0.9" opacity="0.4" />
            </svg>
          </span>
        </div>
        <span
          aria-hidden="true"
          className="absolute top-[0.6rem] left-1/2 z-50 h-[1.85rem] w-[6.6rem] -translate-x-1/2 rounded-full bg-black"
        />
        <div className="absolute inset-0 overflow-y-auto overscroll-contain pt-12 [scrollbar-width:none]">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ---- Motif Ndop ---------------------------------------------------------------------
 * L'étoffe royale des Grassfields : indigo réservé, motifs blancs géométriques (losanges
 * concentriques, bandes en dents, points). Décor pur : aria-hidden, aucun événement.
 */

export function NdopPattern({ className, opacity = 0.12 }: { className?: string; opacity?: number }) {
  const id = React.useId().replace(/:/g, "");
  return (
    <svg aria-hidden="true" className={cn("pointer-events-none absolute inset-0 size-full", className)}>
      <defs>
        <pattern id={`ndop-${id}`} width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" opacity={opacity}>
            <path d="M28 6 50 28 28 50 6 28Z" />
            <path d="M28 14 42 28 28 42 14 28Z" />
            <path d="M0 0l7 7-7 7M56 0l-7 7 7 7M0 42l7 7-7 7M56 42l-7 7 7 7" />
          </g>
          <circle cx="28" cy="28" r="2.5" fill="currentColor" opacity={opacity * 1.4} />
          <circle cx="0" cy="28" r="1.5" fill="currentColor" opacity={opacity} />
          <circle cx="56" cy="28" r="1.5" fill="currentColor" opacity={opacity} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#ndop-${id})`} />
    </svg>
  );
}
