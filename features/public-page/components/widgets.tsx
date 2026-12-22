"use client";

import { PhoneIcon } from "@solar-icons/react/linear/phone";
import * as React from "react";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import type { DayHours } from "../types";
import { orderedHours } from "../utils";
import { LiveDot, useLive } from "./live";
import { tile } from "./tile";

/*
 * Les tuiles du design « Le comptoir » : des widgets d'iPhone, chacun avec un état réel.
 */

const toMinutes = (value: string) => {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
};

/** Un cadran de 24 h : l'arc coloré est la journée d'ouverture, l'aiguille est maintenant. */
export function DialTile({ hours, timezone, className }: { hours: DayHours[]; timezone: string; className?: string }) {
  const state = useLive(hours, timezone);
  const today = orderedHours(hours).find((entry) => entry.day === (state.day ?? 1));
  const angle = ((state.minutes ?? 0) / 1440) * 360;
  return (
    <a href="#horaires" className={cn(tile, "flex flex-col justify-between p-3.5 pressed:scale-[0.98]", className)}>
      <span className="flex items-start justify-between">
        <svg viewBox="0 0 80 80" className="size-[74px]" aria-hidden="true">
          <circle cx="40" cy="40" r="33" fill="none" strokeWidth="7" className="stroke-bg-fill" />
          {today?.ranges.map((range) => {
            const from = toMinutes(range.open) / 1440;
            const to = toMinutes(range.close) / 1440;
            return (
              <circle
                key={range.open}
                cx="40"
                cy="40"
                r="33"
                fill="none"
                strokeWidth="7"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray={`${to - from} 1`}
                transform={`rotate(${from * 360 - 90} 40 40)`}
                className={state.open ? "stroke-success-solid" : "stroke-border-default"}
              />
            );
          })}
          {[0, 6, 12, 18].map((h) => (
            <circle
              key={h}
              cx="40"
              cy="18"
              r="1.1"
              transform={`rotate(${h * 15} 40 40)`}
              className="fill-text-tertiary"
            />
          ))}
          <g
            className={cn(
              "origin-center transition-[rotate,opacity] duration-1000 ease-spring",
              !state.ready && "opacity-0",
            )}
            style={{ rotate: `${angle}deg` }}
          >
            <path d="M40 40V14" strokeWidth="2.6" strokeLinecap="round" className="stroke-text-primary" />
            <circle cx="40" cy="7" r="4.6" strokeWidth="2.6" className="fill-bg-surface stroke-text-primary" />
          </g>
          <circle cx="40" cy="40" r="2.6" className="fill-text-primary" />
        </svg>
        <LiveDot state={state} className="mt-1 size-2.5" />
      </span>
      <span className="flex flex-col">
        <span className="text-[18px] leading-tight font-[560] tracking-[-0.02em]">{state.word}</span>
        <span className="text-[13.5px] leading-snug text-text-secondary tabular">{state.rest || "\u00a0"}</span>
      </span>
    </a>
  );
}

/**
 * La carte de visite : on la retourne pour lire le QR code. Deux faces, une rotation 3D ;
 * la face cachée est inerte.
 */
export function FlipCard({
  front,
  back,
  className,
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
}) {
  const [flipped, setFlipped] = React.useState(false);
  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={flipped ? "Revoir la carte" : "Retourner la carte pour voir le QR code"}
      onClick={() => {
        haptic("light");
        setFlipped((value) => !value);
      }}
      className={cn("group/flip relative text-start [perspective:900px]", className)}
    >
      <span
        className={cn(
          "absolute inset-0 transition-transform duration-700 ease-(--spring) [transform-style:preserve-3d] group-active/flip:[transform:rotateY(var(--turn))_scale(0.98)]",
          "[transform:rotateY(var(--turn))]",
        )}
        style={{ "--turn": flipped ? "180deg" : "0deg" } as React.CSSProperties}
      >
        <span className="absolute inset-0 overflow-hidden rounded-[26px] squircle [backface-visibility:hidden]">
          {front}
        </span>
        <span
          aria-hidden={!flipped}
          className="absolute inset-0 overflow-hidden rounded-[26px] squircle [backface-visibility:hidden] [transform:rotateY(180deg)]"
        >
          {back}
        </span>
      </span>
    </button>
  );
}

export function CallTile({ href, phone, className }: { href: string; phone: string; className?: string }) {
  return (
    <a href={href} className={cn(tile, "flex flex-col justify-between p-3.5 pressed:scale-[0.98]", className)}>
      <span className="grid size-10 place-items-center rounded-full bg-(--page-accent-subtle) text-(--page-accent-text) [--solar-stroke-width:1.75] [&_svg]:size-5">
        <PhoneIcon />
      </span>
      <span className="flex flex-col">
        <span className="text-[16px] font-[550]">Appeler</span>
        <span className="truncate text-[13px] text-text-secondary tabular">{phone}</span>
      </span>
    </a>
  );
}
