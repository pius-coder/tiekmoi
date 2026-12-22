"use client";

import * as React from "react";
import { PhoneFrame } from "@/components/ui/chrome";
import { cn } from "@/lib/utils";

/*
 * Le téléphone de la landing. Son écran est la vraie page commerce (393 points, réduite par
 * zoom), et il réagit au défilement de la page : il descend jusqu'aux onglets, puis passe
 * d'un onglet à l'autre. Une seule lecture de mise en page par image, aucune si l'écran est
 * hors de vue. Décor : inerte pour le clavier et les lecteurs d'écran.
 */
export function PhoneStage({
  children,
  className,
  island,
  statusBarClassName,
  distance = 900,
  tabsShown = 2,
}: {
  children: React.ReactNode;
  className?: string;
  island?: React.ReactNode;
  statusBarClassName?: string;
  /** Pixels de défilement de la page pour parcourir toute la séquence. */
  distance?: number;
  /** Nombre d'onglets que l'écran fait défiler. */
  tabsShown?: number;
}) {
  const root = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const node = root.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let visible = true;
    const update = () => {
      frame = 0;
      const screen = node.querySelector<HTMLElement>("[data-page-v3]")?.parentElement?.parentElement;
      const track = node.querySelector<HTMLElement>("[role=tabpanel]")?.parentElement;
      if (!screen || !track) return;
      const p = Math.max(0, Math.min(1, window.scrollY / distance));
      const zoom = screen.clientWidth / 393;
      const target = (track.offsetTop - 150) * zoom;
      const down = Math.min(1, p / 0.42);
      screen.scrollTop = target * (1 - (1 - down) ** 2);
      const across = Math.max(0, (p - 0.5) / 0.5);
      const slot = across * tabsShown;
      const i = Math.floor(slot);
      const f = slot - i;
      const eased = f < 0.5 ? 4 * f ** 3 : 1 - (-2 * f + 2) ** 3 / 2;
      track.style.scrollSnapType = "none";
      track.scrollLeft = (i + eased) * track.clientWidth;
    };
    const onScroll = () => {
      if (visible && frame === 0) frame = requestAnimationFrame(update);
    };
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            onScroll();
          });
    observer?.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [distance, tabsShown]);

  return (
    <div ref={root} inert className={cn("relative", className)}>
      <PhoneFrame viewport={393} island={island} statusBarClassName={statusBarClassName}>
        {children}
      </PhoneFrame>
    </div>
  );
}
