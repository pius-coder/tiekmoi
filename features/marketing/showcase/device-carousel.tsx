"use client";

import { AltArrowLeftIcon } from "@solar-icons/react/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import * as React from "react";
import { PhoneFrame } from "@/components/ui/chrome";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "./live-island";

/*
 * Le carrousel de téléphones : une vraie page commerce par diapositive (la même
 * implémentation que /b/[slug]), et l'écran du centre réagit au défilement de l'accueil : il
 * descend jusqu'aux onglets, puis passe d'un onglet à l'autre.
 * Défilement natif avec aimantation (le doigt glisse, la souris tire ou clique les
 * flèches), les voisins rapetissent et pâlissent selon leur distance au centre (animation
 * liée au défilement, CSS seul), et la pastille du style actif suit. Un tic haptique
 * marque chaque changement fait par l'utilisateur.
 */

export interface DeviceSlide {
  key: string;
  /** Libellé court du bouton. */
  name: string;
  title: string;
  /** Couverture claire : barre d'état foncée. */
  lightCover?: boolean;
  node: React.ReactNode;
}

/**
 * L'écran du téléphone actif suit le défilement de la page : jusqu'aux onglets d'abord, puis
 * d'un onglet à l'autre. Une lecture de mise en page par image au plus, aucune hors de vue.
 */
function useScreenScroll(track: React.RefObject<HTMLDivElement | null>, active: number, enabled: boolean) {
  React.useEffect(() => {
    const slide = track.current?.children[active] as HTMLElement | undefined;
    if (!slide || !enabled || typeof IntersectionObserver === "undefined") return;
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const screen = slide.querySelector<HTMLElement>("[data-slot=phone-screen]");
      const tabs = slide.querySelector<HTMLElement>("[role=tabpanel]")?.parentElement;
      if (!screen || !tabs) return;
      const progress = Math.max(0, Math.min(1, (window.scrollY - 40) / 720));
      const zoom = screen.clientWidth / 393;
      const down = Math.min(1, progress / 0.45);
      screen.scrollTop = Math.max(0, tabs.offsetTop - 160) * zoom * (1 - (1 - down) ** 2);
      const across = Math.max(0, (progress - 0.5) / 0.5) * 2;
      const step = Math.min(1, Math.floor(across));
      const part = across - step;
      const eased = part < 0.5 ? 4 * part ** 3 : 1 - (-2 * part + 2) ** 3 / 2;
      tabs.style.scrollSnapType = "none";
      tabs.scrollLeft = (step + eased) * tabs.clientWidth;
    };
    const onScroll = () => {
      if (visible && frame === 0) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      onScroll();
    });
    observer.observe(slide);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [track, active, enabled]);
}

export function DeviceCarousel({ slides, island }: { slides: readonly DeviceSlide[]; island?: React.ReactNode }) {
  const track = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(0);
  const reduced = useReducedMotion();
  const touched = React.useRef(false);
  const current = React.useRef(0);

  React.useEffect(() => {
    const root = track.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (index === current.current) continue;
          if (touched.current) haptic("selection");
          current.current = index;
          setActive(index);
        }
      },
      { root, threshold: 0.6 },
    );
    for (const slide of root.children) observer.observe(slide);
    return () => observer.disconnect();
  }, []);

  useScreenScroll(track, active, !reduced);

  const go = (index: number) => {
    const root = track.current;
    const slide = root?.children[index] as HTMLElement | undefined;
    if (!root || !slide) return;
    touched.current = true;
    root.scrollTo({
      left: slide.offsetLeft - (root.clientWidth - slide.clientWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex max-w-full rounded-full bg-bg-fill p-[3px]">
        {slides.map((slide, index) => (
          <button
            key={slide.key}
            type="button"
            aria-current={index === active ? "true" : undefined}
            aria-label={`${slide.name} : ${slide.title}`}
            onClick={() => go(index)}
            className={cn(
              "h-9 rounded-full px-3 text-[14px] font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-200",
              index === active
                ? "bg-bg-surface text-text-primary shadow-raised"
                : "text-text-secondary hover:text-text-primary",
            )}
          >
            {slide.name}
          </button>
        ))}
      </div>
      <div className="relative w-full">
        <div
          ref={track}
          onPointerDown={() => {
            touched.current = true;
          }}
          className={cn(
            "flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain py-4 mask-fade-x [scrollbar-width:none]",
            "px-[calc(50%-var(--phone-w)*0.5px)] [--phone-w:268] sm:[--phone-w:300]",
          )}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.key}
              data-index={index}
              data-title={slide.title}
              className="carousel-slide shrink-0 snap-center"
            >
              <div inert>
                <PhoneFrame
                  viewport={393}
                  statusBarClassName={slide.lightCover ? undefined : "text-white"}
                  island={index === 0 ? island : undefined}
                >
                  {slide.node}
                </PhoneFrame>
              </div>
            </div>
          ))}
        </div>
        {[
          { side: "left-0", label: "Page précédente", icon: <AltArrowLeftIcon />, to: active - 1 },
          { side: "right-0", label: "Page suivante", icon: <AltArrowRightIcon />, to: active + 1 },
        ].map((arrow) => (
          <button
            key={arrow.side}
            type="button"
            aria-label={arrow.label}
            disabled={arrow.to < 0 || arrow.to >= slides.length}
            onClick={() => go(arrow.to)}
            className={cn(
              "absolute top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-bg-surface text-text-primary shadow-raised transition-[opacity,scale] duration-200 pressed:scale-95 disabled:pointer-events-none disabled:opacity-0 pointer-fine:grid [&_svg]:size-5",
              arrow.side,
            )}
          >
            {arrow.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
