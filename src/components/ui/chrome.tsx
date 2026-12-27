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
 * Un iPhone 16 Pro dessiné à l'échelle (71,5 × 149,6 mm) : cadre titane, verre noir, écran
 * aux rayons concentriques, Dynamic Island avec son objectif, boutons latéraux en relief,
 * barre d'état et barre d'accueil. Toutes les cotes sont en cqw (largeur de l'appareil) :
 * le téléphone reste juste à toutes les tailles. `island` remplace la pastille noire par
 * une île vivante (notification) ; `screenClassName` règle le fond de l'écran.
 */

const sideKey =
  "absolute w-[0.95cqw] bg-[linear-gradient(180deg,oklch(0.42_0.006_263),oklch(0.33_0.006_263)_35%,oklch(0.3_0.006_263)_50%,oklch(0.34_0.006_263)_70%,oklch(0.42_0.006_263))]";

export function PhoneFrame({
  children,
  className,
  screenClassName,
  statusBarClassName,
  island,
  viewport,
  time = "9:41",
}: {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
  /** Couleur de la barre d'état, par exemple text-white sur une couverture foncée. */
  statusBarClassName?: string;
  island?: React.ReactNode;
  /**
   * Largeur en points de l'écran simulé (393 pour un iPhone 16 Pro). Le contenu est alors
   * composé à la vraie taille iOS (texte 17 pt, marges 16 pt, zone sûre 54 pt en haut) puis
   * réduit avec zoom : il se lit comme une capture, au lieu d'un texte d'ordinateur tassé.
   * La largeur du téléphone se donne alors en pixels, sans unité, par --phone-w (304 par
   * défaut), par exemple className="[--phone-w:296] sm:[--phone-w:320]".
   */
  viewport?: number;
  time?: string;
}) {
  return (
    <div
      data-slot="phone-frame"
      className={cn(
        "relative shrink-0 [container-type:inline-size]",
        viewport ? "w-[calc(var(--phone-w,304)*1px)]" : "w-[min(100%,20rem)]",
        className,
      )}
    >
      {/* Boutons : action, volume +, volume −, à gauche ; latéral et commande d'appareil photo à droite. */}
      <span
        aria-hidden="true"
        className={cn(
          sideKey,
          "top-[17%] -left-[0.8cqw] h-[4.6%] rounded-l-[0.6cqw] shadow-[-1px_0_0_oklch(1_0_0/0.14)]",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          sideKey,
          "top-[24.5%] -left-[0.8cqw] h-[8.4%] rounded-l-[0.6cqw] shadow-[-1px_0_0_oklch(1_0_0/0.14)]",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          sideKey,
          "top-[34.6%] -left-[0.8cqw] h-[8.4%] rounded-l-[0.6cqw] shadow-[-1px_0_0_oklch(1_0_0/0.14)]",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          sideKey,
          "top-[27%] -right-[0.8cqw] h-[13%] rounded-r-[0.6cqw] shadow-[1px_0_0_oklch(1_0_0/0.14)]",
        )}
      />
      <span
        aria-hidden="true"
        className="absolute top-[57%] -right-[0.35cqw] h-[7%] w-[0.5cqw] rounded-r-[0.4cqw] bg-[oklch(0.24_0.006_263)]"
      />
      {/* Cadre titane : dégradé brossé, arête claire, ombres d'objet posé. */}
      <div
        className={cn(
          "relative aspect-[71.5/149.6] rounded-[16.6cqw] p-[0.9cqw]",
          "bg-[linear-gradient(145deg,oklch(0.46_0.006_263),oklch(0.36_0.006_263)_18%,oklch(0.31_0.006_263)_34%,oklch(0.38_0.006_263)_52%,oklch(0.45_0.006_263)_70%,oklch(0.35_0.006_263)_86%,oklch(0.29_0.006_263))]",
          "shadow-[inset_0_0_0_0.5px_oklch(1_0_0/0.3),0_0_0_0.5px_oklch(0_0_0/0.5),0_2px_4px_oklch(0_0_0/0.12),0_24px_48px_-14px_oklch(0_0_0/0.4),0_60px_100px_-40px_oklch(0.25_0.08_263/0.45)]",
        )}
      >
        {/* Verre noir autour de l'écran. */}
        <div className="relative size-full rounded-[15.7cqw] bg-[oklch(0.08_0.004_263)] p-[2.1cqw] shadow-[inset_0_0_0_0.4cqw_oklch(0.13_0.004_263)]">
          <div
            className={cn(
              "relative size-full overflow-hidden rounded-[13.6cqw] bg-bg-page text-text-primary",
              screenClassName,
            )}
          >
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-x-0 top-0 z-40 flex h-[12.4cqw] items-center justify-between px-[7.4cqw] pt-[0.6cqw] text-[4.1cqw] font-semibold tracking-[-0.01em] tabular",
                statusBarClassName,
              )}
            >
              <span className="w-[16cqw] text-center">{time}</span>
              <span className="flex items-center gap-[1.3cqw]">
                <svg viewBox="0 0 17 11" className="h-[2.9cqw] fill-current">
                  <rect x="0" y="7.2" width="3" height="3.8" rx="0.9" />
                  <rect x="4.6" y="5" width="3" height="6" rx="0.9" />
                  <rect x="9.2" y="2.6" width="3" height="8.4" rx="0.9" />
                  <rect x="13.8" y="0" width="3" height="11" rx="0.9" />
                </svg>
                <svg viewBox="0 0 16 11.5" className="h-[2.9cqw] fill-current">
                  <path d="M8 2.3c2.2 0 4.2.8 5.8 2.2.2.2.5.2.7 0l.9-1c.2-.2.2-.5 0-.7A10.6 10.6 0 0 0 8 0C5.2 0 2.6 1 .6 2.8c-.2.2-.2.5 0 .7l.9 1c.2.2.5.2.7 0A8.5 8.5 0 0 1 8 2.3Z" />
                  <path d="M8 5.8c1.2 0 2.4.4 3.3 1.2.2.2.5.2.7 0l.9-1c.2-.2.2-.5 0-.7A7.3 7.3 0 0 0 8 3.5c-1.8 0-3.6.6-5 1.8-.2.2-.2.5 0 .7l.9 1c.2.2.5.2.7 0A5 5 0 0 1 8 5.8Z" />
                  <path d="M10.4 8.3c.2-.2.2-.5 0-.7A3.6 3.6 0 0 0 8 6.8c-.9 0-1.7.3-2.4.8-.2.2-.2.5 0 .7l2 2.1c.2.2.6.2.8 0l2-2.1Z" />
                </svg>
                <svg viewBox="0 0 27 13" className="h-[3.1cqw]">
                  <rect
                    x="0.5"
                    y="0.5"
                    width="23"
                    height="12"
                    rx="3.8"
                    fill="none"
                    stroke="currentColor"
                    opacity="0.38"
                  />
                  <rect x="2" y="2" width="17" height="9" rx="2.3" fill="currentColor" />
                  <path d="M25 4.4v4.2a2.2 2.2 0 0 0 0-4.2Z" fill="currentColor" opacity="0.4" />
                </svg>
              </span>
            </div>
            {island ?? (
              <span
                aria-hidden="true"
                className="absolute top-[2.7cqw] left-1/2 z-50 flex h-[8.6cqw] w-[29cqw] -translate-x-1/2 items-center justify-end rounded-full bg-black pe-[2.6cqw]"
              >
                <PhoneLens />
              </span>
            )}
            {viewport ? (
              <div
                data-slot="phone-screen"
                className="absolute inset-0 overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-width:none]"
              >
                <div
                  className="min-h-full"
                  style={{ width: viewport, zoom: `calc(var(--phone-w, 304) * 0.94 / ${viewport})` }}
                >
                  {children}
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 overflow-y-auto overscroll-contain pt-[12.4cqw] [scrollbar-width:none]">
                {children}
              </div>
            )}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[1.9cqw] left-1/2 z-40 h-[1.25cqw] w-[33cqw] -translate-x-1/2 rounded-full bg-text-primary/85"
            />
            {/* Reflet du verre, très léger. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-40 bg-[linear-gradient(118deg,oklch(1_0_0/0.09),transparent_32%,transparent_70%,oklch(0_0_0/0.04))]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Objectif de la caméra frontale, dans la Dynamic Island. */
export function PhoneLens() {
  return (
    <span
      aria-hidden="true"
      className="size-[2.7cqw] rounded-full bg-[radial-gradient(circle_at_32%_30%,oklch(0.42_0.06_263),oklch(0.16_0.03_263)_55%,oklch(0_0_0))] shadow-[inset_0_0_1px_oklch(0.7_0.1_263/0.5)]"
    />
  );
}
