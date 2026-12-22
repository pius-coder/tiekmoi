"use client";

import * as React from "react";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import { Taxi } from "./storefront";

/*
 * La rue : trois devantures, et le téléphone devant. Choisir une devanture change la page
 * affichée dans le téléphone. Un seul écran est monté à la fois.
 */

export interface Shop {
  key: string;
  name: string;
  /** Couleurs du commerce, posées sur la devanture. */
  style: React.CSSProperties;
  front: React.ReactNode;
  phone: React.ReactNode;
}

function center(list: HTMLElement | null, index: number, smooth: boolean) {
  const item = list?.children[index] as HTMLElement | undefined;
  if (!list || !item) return;
  list.scrollTo({
    left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
    behavior: smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto",
  });
}

export function Street({ shops, start = 0 }: { shops: readonly Shop[]; start?: number }) {
  const [active, setActive] = React.useState(start);
  const row = React.useRef<HTMLUListElement>(null);
  const pick = (index: number) => {
    if (index !== active) haptic("selection");
    setActive(index);
    center(row.current, index, true);
  };

  /* Sur téléphone, la rue se balaie : la devanture qui s'arrête au centre ouvre sa page. */
  React.useEffect(() => {
    const list = row.current;
    if (!list) return;
    center(list, start, false);
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (list.scrollWidth <= list.clientWidth + 4) return;
        const middle = list.scrollLeft + list.clientWidth / 2;
        const index = [...list.children].findIndex((node) => {
          const item = node as HTMLElement;
          return middle >= item.offsetLeft && middle <= item.offsetLeft + item.offsetWidth;
        });
        if (index >= 0) setActive(index);
      }, 140);
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      list.removeEventListener("scroll", onScroll);
    };
  }, [start]);
  return (
    <div className="relative">
      <ul
        ref={row}
        aria-label="Choisir un commerce"
        className="relative z-10 flex snap-x snap-mandatory items-end gap-3 overflow-x-auto px-[calc(50%-9.5rem)] pt-6 [scrollbar-width:none] lg:justify-center lg:gap-0 lg:overflow-visible lg:px-0 lg:pe-[25rem]"
      >
        {shops.map((shop, index) => (
          <li key={shop.key} className="w-[19rem] shrink-0 snap-center lg:w-[19.5rem]" style={shop.style}>
            <button
              type="button"
              aria-pressed={index === active}
              aria-label={`Voir la page de ${shop.name}`}
              onClick={() => pick(index)}
              className={cn(
                "group relative block w-full origin-bottom text-start transition-[translate,filter] duration-500 ease-spring pressed:translate-y-px",
                index === active
                  ? "z-10"
                  : "brightness-[0.97] saturate-[0.7] hover:saturate-100 dark:brightness-[0.62] dark:hover:brightness-90",
              )}
            >
              {shop.front}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -bottom-3 left-1/2 z-20 h-1.5 w-16 -translate-x-1/2 rounded-full bg-(--page-accent) transition-[scale,opacity] duration-400 ease-spring",
                  index === active ? "scale-100 opacity-100" : "scale-x-0 opacity-0",
                )}
              />
            </button>
          </li>
        ))}
      </ul>
      {/* Trottoir et chaussée. */}
      <div aria-hidden="true" className="relative h-28 overflow-hidden lg:h-32">
        <span className="absolute inset-x-0 top-0 h-7 bg-[light-dark(oklch(0.885_0.008_263),oklch(0.29_0.016_268))] shadow-[inset_0_2px_0_light-dark(oklch(1_0_0/0.7),oklch(1_0_0/0.08)),inset_0_-5px_0_light-dark(oklch(0_0_0/0.07),oklch(0_0_0/0.3))]" />
        <span className="absolute inset-x-0 top-7 bottom-0 bg-[light-dark(oklch(0.76_0.012_263),oklch(0.21_0.012_268))]" />
        <span className="absolute inset-x-0 top-[4.4rem] h-[3px] bg-[repeating-linear-gradient(90deg,oklch(1_0_0/0.65)_0_34px,transparent_34px_66px)] dark:opacity-40" />
        <Taxi className="taxi absolute top-[1.35rem] left-0 w-[168px]" />
      </div>
      <div className="relative z-20 mx-auto -mt-6 flex w-full max-w-6xl justify-center px-4 lg:absolute lg:inset-x-0 lg:bottom-5 lg:mt-0 lg:justify-end">
        <div key={active} className="v3-phone-in">
          {shops[active].phone}
        </div>
      </div>
    </div>
  );
}
