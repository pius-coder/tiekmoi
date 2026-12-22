"use client";

import { Tabs } from "@base-ui/react/tabs";
import * as React from "react";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/*
 * Les onglets de la page commerce. Les panneaux sont côte à côte dans une piste à
 * défilement natif : balayer au doigt suit le doigt, même sur un petit Android.
 *
 * - L'indicateur est lié à la position de la piste, pas à l'onglet choisi : il s'étire vers
 *   l'onglet visé puis se resserre. Deux lignes de libellés sont superposées, la seconde
 *   découpée au bord de la pastille : la couleur du texte change exactement là où elle passe.
 * - La hauteur change d'un coup (une seule mise en page) ; ce qui suit glisse par transform.
 * - L'ancre de l'URL suit l'onglet (#images), se lit au chargement et marche sans JavaScript.
 * - Flèches, Début et Fin au clavier (Base UI) ; les panneaux cachés sont inertes.
 */

export interface TabDef {
  id: string;
  label: string;
  icon?: React.ReactNode;
  node: React.ReactNode;
}

type Look = "pill" | "line" | "tile";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const spring = (t: number) => 1 - (1 + 9 * t) * Math.exp(-9 * t);

function scrollerOf(node: HTMLElement): HTMLElement {
  for (let el = node.parentElement; el; el = el.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight) return el;
  }
  return document.scrollingElement as HTMLElement;
}

const heightOf = (track: HTMLElement | null, index: number) =>
  (track?.children[index]?.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0;

export function PageTabs({
  tabs,
  look = "pill",
  label,
  syncUrl = true,
  idPrefix = "",
  onActiveChange,
  barClassName,
  panelClassName,
  children,
}: {
  tabs: readonly TabDef[];
  look?: Look;
  label: string;
  /** Écrit l'onglet dans l'URL. À couper dans un téléphone de démonstration. */
  syncUrl?: boolean;
  idPrefix?: string;
  onActiveChange?: (id: string) => void;
  barClassName?: string;
  panelClassName?: string;
  /** Ce qui suit les panneaux (pied de page) : il glisse quand la hauteur change. */
  children?: React.ReactNode;
}) {
  const track = React.useRef<HTMLDivElement>(null);
  const bar = React.useRef<HTMLDivElement>(null);
  const after = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(0);
  const current = React.useRef(0);
  const height = React.useRef(0);
  const glide = React.useRef(0);
  const count = tabs.length;

  /* Position de l'indicateur pour une position p de la piste (0, 0.4, 1…). */
  const paint = React.useCallback(() => {
    const root = track.current;
    const list = bar.current;
    if (!root || !list || root.clientWidth === 0) return;
    const p = Math.max(0, Math.min(count - 1, root.scrollLeft / root.clientWidth));
    const cells = [...list.querySelectorAll<HTMLElement>("[data-cell]")].slice(0, count);
    const i = Math.floor(p);
    const f = p - i;
    const a = cells[i];
    const b = cells[Math.min(count - 1, i + 1)];
    if (!a || !b) return;
    /* Le bord de tête part avant, le bord de queue arrive après : la pastille s'étire. */
    const left = a.offsetLeft + (b.offsetLeft - a.offsetLeft) * f ** 1.7;
    const endA = a.offsetLeft + a.offsetWidth;
    const endB = b.offsetLeft + b.offsetWidth;
    const right = endA + (endB - endA) * (1 - (1 - f) ** 1.7);
    const total = a.offsetParent instanceof HTMLElement ? a.offsetParent.offsetWidth : list.offsetWidth;
    list.style.setProperty("--l", `${left}px`);
    list.style.setProperty("--r", `${total - right}px`);
  }, [count]);

  /* Une seule mise en page, puis la suite rejoint sa place par transform. */
  const setHeight = React.useCallback((next: number) => {
    const root = track.current;
    if (!root || next <= 0) return;
    const previous = height.current;
    height.current = next;
    root.style.height = `${next}px`;
    if (previous === 0 || Math.abs(previous - next) < 2 || reducedMotion()) return;
    after.current?.animate?.([{ transform: `translateY(${previous - next}px)` }, { transform: "none" }], {
      duration: 520,
      easing: "cubic-bezier(0.32, 0.72, 0, 1)",
    });
  }, []);

  const settle = React.useCallback(() => {
    const root = track.current;
    if (!root || root.clientWidth === 0) return;
    const index = Math.round(root.scrollLeft / root.clientWidth);
    setHeight(heightOf(track.current, index));
    if (index === current.current) return;
    current.current = index;
    setActive(index);
    /* Ligne plus large que l'écran : l'onglet choisi revient au centre. */
    const list = bar.current;
    const chosen = list?.querySelectorAll<HTMLElement>("[data-cell]")[index];
    if (list && chosen && list.scrollWidth > list.clientWidth) {
      list.scrollTo({
        left: chosen.offsetLeft - (list.clientWidth - chosen.offsetWidth) / 2,
        behavior: reducedMotion() ? "auto" : "smooth",
      });
    }
    onActiveChange?.(tabs[index].id);
    if (syncUrl) {
      const url = index === 0 ? window.location.pathname + window.location.search : `#${tabs[index].id}`;
      window.history.replaceState(window.history.state, "", url);
    }
  }, [onActiveChange, setHeight, syncUrl, tabs]);

  const go = React.useCallback(
    (index: number, animate = true) => {
      const root = track.current;
      if (!root) return;
      cancelAnimationFrame(glide.current);
      const from = root.scrollLeft;
      const to = index * root.clientWidth;
      setHeight(Math.max(height.current, heightOf(track.current, index)));

      /* Barre collée en haut : le nouveau panneau commence à son début. */
      const list = bar.current;
      if (list && animate) {
        const scroller = scrollerOf(list);
        const offset = root.getBoundingClientRect().top - list.getBoundingClientRect().bottom;
        if (offset < -8) scroller.scrollTop += offset;
      }
      if (!animate || reducedMotion() || Math.abs(to - from) < 2) {
        root.scrollLeft = to;
        paint();
        settle();
        return;
      }
      root.style.scrollSnapType = "none";
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 460);
        root.scrollLeft = from + (to - from) * (t === 1 ? 1 : spring(t));
        if (t < 1) {
          glide.current = requestAnimationFrame(step);
          return;
        }
        root.style.scrollSnapType = "";
        settle();
      };
      glide.current = requestAnimationFrame(step);
    },
    [paint, setHeight, settle],
  );

  React.useEffect(() => {
    const root = track.current;
    if (!root) return;
    let timer = 0;
    const onScroll = () => {
      paint();
      /* Pendant le geste, la piste prend la hauteur du plus grand des deux panneaux. */
      const p = root.scrollLeft / Math.max(1, root.clientWidth);
      if (Math.abs(p - Math.round(p)) > 0.02) {
        const tallest = Math.max(heightOf(track.current, Math.floor(p)), heightOf(track.current, Math.ceil(p)));
        if (tallest > height.current) {
          height.current = tallest;
          root.style.height = `${tallest}px`;
        }
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 110);
    };
    const stop = () => {
      cancelAnimationFrame(glide.current);
      root.style.scrollSnapType = "";
    };
    root.addEventListener("scroll", onScroll, { passive: true });
    root.addEventListener("pointerdown", stop, { passive: true });

    const readHash = (animate: boolean) => {
      const index = tabs.findIndex((tab) => `#${tab.id}` === window.location.hash);
      if (index >= 0) go(index, animate);
    };
    const onHash = () => readHash(true);
    if (syncUrl) {
      readHash(false);
      window.addEventListener("hashchange", onHash);
    }

    /* Les liens de la page vers une rubrique (« #horaires ») glissent jusqu'à elle. */
    const page = root.closest<HTMLElement>("[data-page-v3]");
    const onLink = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const index = tabs.findIndex((tab) => link?.getAttribute("href") === `#${tab.id}`);
      if (index < 0 || !bar.current) return;
      event.preventDefault();
      go(index);
      bar.current.parentElement?.scrollIntoView({
        behavior: reducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    };
    page?.addEventListener("click", onLink);

    let width = root.clientWidth;
    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => {
            if (root.clientWidth !== width) {
              width = root.clientWidth;
              root.scrollLeft = current.current * width;
            }
            const next = heightOf(track.current, current.current);
            if (next > 0) {
              height.current = next;
              root.style.height = `${next}px`;
            }
            paint();
          });
    observer?.observe(root);
    for (const panel of root.children) if (panel.firstElementChild) observer?.observe(panel.firstElementChild);
    if (height.current === 0) setHeight(heightOf(track.current, current.current));
    paint();
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(glide.current);
      root.removeEventListener("scroll", onScroll);
      root.removeEventListener("pointerdown", stop);
      window.removeEventListener("hashchange", onHash);
      page?.removeEventListener("click", onLink);
      observer?.disconnect();
    };
  }, [go, paint, setHeight, settle, syncUrl, tabs]);

  const cell = cn(
    "flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none [&_svg]:shrink-0",
    look === "pill" &&
      "h-9 flex-1 rounded-full px-2 text-[14px] tracking-[-0.01em] [&_svg]:hidden @md/page:px-3 @md/page:text-[14.5px]",
    look === "line" && "h-12 px-0.5 text-[15.5px] [&_svg]:hidden",
    look === "tile" &&
      "h-[58px] flex-1 flex-col gap-[5px] rounded-[15px] px-1 text-[11.5px] leading-none [&_svg]:size-[21px]",
  );
  const row = cn("flex", look === "line" ? "gap-6" : look === "tile" ? "gap-0.5" : "");

  return (
    <Tabs.Root
      value={tabs[active]?.id}
      onValueChange={(value) => {
        haptic("selection");
        go(tabs.findIndex((tab) => tab.id === value));
      }}
    >
      <div className={cn("sticky z-20", barClassName)}>
        <div
          ref={bar}
          className={cn(
            "relative [scrollbar-width:none]",
            look === "pill" && "overflow-x-auto rounded-full bg-bg-fill p-[3px]",
            look === "tile" && "rounded-[18px] bg-bg-surface p-[3px] shadow-(--shadow-border)",
            look === "line" && "overflow-x-auto border-b border-border-separator",
          )}
        >
          <div className="relative w-max min-w-full">
            <Tabs.List
              aria-label={label}
              activateOnFocus
              className={cn(row, "text-text-secondary", look === "line" ? "font-[480]" : "font-medium")}
            >
              {tabs.map((tab) => (
                <Tabs.Tab
                  key={tab.id}
                  data-cell=""
                  id={`${idPrefix}${tab.id}-onglet`}
                  value={tab.id}
                  aria-controls={`${idPrefix}${tab.id}`}
                  className={cn(
                    cell,
                    "transition-[color,opacity] duration-150 hover:text-text-primary pressed:opacity-55",
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {/* La même ligne, active, découpée au bord de la pastille. */}
            <div
              aria-hidden="true"
              className={cn(
                "v3-tabs-clip pointer-events-none absolute inset-0 font-medium",
                row,
                look === "pill" && "bg-bg-control text-text-primary",
                look === "tile" && "bg-(--page-accent-subtle) text-(--page-accent-text) [--clip-round:15px]",
                look === "line" && "text-text-primary [--clip-round:0px]",
              )}
            >
              {tabs.map((tab) => (
                <span key={tab.id} className={cell}>
                  {tab.icon}
                  {tab.label}
                </span>
              ))}
              {look === "line" ? (
                <span className="absolute inset-x-0 bottom-0 h-[2.5px] bg-(--page-accent-text)" />
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div
        ref={track}
        className="relative flex snap-x snap-mandatory items-start overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none]"
      >
        {tabs.map((tab, index) => (
          <div
            key={tab.id}
            id={`${idPrefix}${tab.id}`}
            role="tabpanel"
            aria-labelledby={`${idPrefix}${tab.id}-onglet`}
            inert={index !== active}
            className="w-full shrink-0 snap-start snap-always scroll-mt-32"
          >
            <div className={panelClassName}>{tab.node}</div>
          </div>
        ))}
      </div>
      <div ref={after}>{children}</div>
    </Tabs.Root>
  );
}
