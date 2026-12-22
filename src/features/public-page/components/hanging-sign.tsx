"use client";

import type { DayHours } from "../types";
import { LiveDot, useLive } from "./live";
import { SignBoard } from "./sign-board";

/** L'enseigne qui pend à l'auvent : elle dit la vérité à la minute, et se balance en arrivant. */
export function HangingSign({
  hours,
  timezone,
  className,
  stringClassName,
}: {
  hours: DayHours[];
  timezone: string;
  className?: string;
  stringClassName?: string;
}) {
  const state = useLive(hours, timezone);
  return (
    <div className={className}>
      <SignBoard key={state.word} className={state.ready ? undefined : "opacity-0"} stringClassName={stringClassName}>
        <span className="flex items-center gap-2 text-[16px] leading-tight font-[580] tracking-[-0.01em]">
          <LiveDot state={state} />
          {state.word}
        </span>
        <span className="text-[12.5px] leading-tight text-text-secondary tabular">{state.rest}</span>
      </SignBoard>
    </div>
  );
}
