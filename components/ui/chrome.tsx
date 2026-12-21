"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { haptic } from "@/lib/haptics";

/* ---- Barre de navigation à grand titre (iOS 26/27) --------------------------------
 * Pas de barre pleine : les boutons sont des disques de 44 px qui flottent, et quand le
 * contenu passe dessous un « bord de défilement » flou et dégradé apparaît (sans verre).
 * Le grand titre se replie dans la barre en défilant : animation liée au défilement
 * (animation-timeline), sans JavaScript. Sans prise en charge, le bord reste visible.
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
          "sticky top-0 z-30 isolate grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 pt-[env(safe-area-inset-top)]",
          "nav-bar-scroll",
          className,
        )}
      >
        <div className="flex min-w-0 justify-start gap-2">{leading}</div>
        <p className={cn("truncate text-headline", large && "nav-bar-inline-title")} aria-hidden={large || undefined}>
          {title}
        </p>
        <div className="flex min-w-0 justify-end gap-2">{trailing}</div>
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
      className={cn("rounded-full p-1 material-regular shadow-raised", className)}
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
                  "flex h-14 w-full min-w-16 flex-col items-center justify-center gap-1 rounded-full px-3",
                  "text-[0.625rem] leading-none font-semibold transition-[scale,color] duration-150 ease-out pressed:scale-[0.92]",
                  "[&_svg]:size-[26px]",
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
        "relative aspect-[393/852] w-[min(100%,20rem)] shrink-0 rounded-[3.25rem] bg-[oklch(0.18_0.012_263)] p-[0.6rem]",
        "shadow-[0_0_0_1.5px_oklch(0.42_0.012_263),0_0_0_3px_oklch(0.14_0.012_263),0_30px_60px_-20px_oklch(0_0_0/0.45)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute top-[22%] -left-[3px] h-[7%] w-[3px] rounded-l bg-[oklch(0.3_0.012_263)]"
      />
      <span
        aria-hidden="true"
        className="absolute top-[31%] -left-[3px] h-[7%] w-[3px] rounded-l bg-[oklch(0.3_0.012_263)]"
      />
      <span
        aria-hidden="true"
        className="absolute top-[26%] -right-[3px] h-[11%] w-[3px] rounded-r bg-[oklch(0.3_0.012_263)]"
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
