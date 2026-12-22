"use client";

import { cn } from "@/lib/utils";
import type { DayHours } from "../types";
import { LiveDot, useLive } from "./live";

/** L'enseigne qui pend à l'auvent : elle dit la vérité à la minute, et se balance en arrivant. */
export function HangingSign({
  hours,
  timezone,
  className,
  stringClassName = "stroke-white/80",
}: {
  hours: DayHours[];
  timezone: string;
  className?: string;
  /** Couleur des ficelles : claire sur une photo, `stroke-decor-strong` sur une surface. */
  stringClassName?: string;
}) {
  const state = useLive(hours, timezone);
  return (
    <div className={className}>
      <div key={state.word} className={cn("tm-swing relative w-max pt-[22px]", !state.ready && "opacity-0")}>
        <svg
          aria-hidden="true"
          viewBox="0 0 100 22"
          preserveAspectRatio="none"
          className="absolute inset-x-6 top-0 h-[23px] w-[calc(100%-3rem)]"
        >
          <path
            d="M50 0 3 22M50 0 97 22"
            fill="none"
            vectorEffect="non-scaling-stroke"
            className={stringClassName}
            strokeWidth="1.5"
          />
        </svg>
        <div className="flex flex-col rounded-[13px] bg-bg-surface py-2 ps-3.5 pe-4 shadow-[0_1px_0_oklch(1_0_0/0.5)_inset,0_8px_18px_-6px_oklch(0_0_0/0.5)]">
          <span className="flex items-center gap-2 text-[16px] leading-tight font-[580] tracking-[-0.01em]">
            <LiveDot state={state} />
            {state.word}
          </span>
          <span className="text-[12.5px] leading-tight text-text-secondary tabular">{state.rest}</span>
        </div>
      </div>
    </div>
  );
}
