"use client";

import * as React from "react";
import { StatusDot } from "@/components/ui/display";
import type { DayHours } from "@/features/public-page/types";
import { computeOpenStatus, getLocalTimeParts } from "@/features/public-page/utils";
import { cn } from "@/lib/utils";

/*
 * Cadran de 24 heures : l'arc des horaires d'ouverture, l'aiguille à l'heure réelle de
 * Douala, et le statut calculé par la même fonction que la vraie page publique. Rien
 * d'inventé : seul l'établissement est fictif. Rendu vide côté serveur (l'heure n'y a pas
 * de sens), rempli au premier rendu client, rafraîchi toutes les 30 secondes.
 */

const TIMEZONE = "Africa/Douala";
const hours: DayHours[] = [1, 2, 3, 4, 5, 6, 7].map((day) => ({
  day: day as DayHours["day"],
  ranges: day === 7 ? [{ open: "08:00", close: "13:00" }] : [{ open: "06:30", close: "19:30" }],
}));

const subscribe = (listener: () => void) => {
  const id = window.setInterval(listener, 30_000);
  return () => window.clearInterval(id);
};
const clientMinute = () => Math.floor(Date.now() / 60_000);
const serverMinute = () => null;

const C = 60;
const R = 46;
const point = (minutes: number, radius = R) => {
  const angle = (minutes / 1440) * Math.PI * 2 - Math.PI / 2;
  return [C + radius * Math.cos(angle), C + radius * Math.sin(angle)] as const;
};
const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
function arc(from: number, to: number) {
  const [x1, y1] = point(from);
  const [x2, y2] = point(to);
  const large = to - from > 720 ? 1 : 0;
  return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${R} ${R} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

export function OpenDial({ className }: { className?: string }) {
  const minute = React.useSyncExternalStore(subscribe, clientMinute, serverMinute);
  const now = minute === null ? null : new Date(minute * 60_000);
  const local = now ? getLocalTimeParts(now, TIMEZONE) : null;
  const status = now ? computeOpenStatus(hours, TIMEZONE, now) : null;
  const today = hours.find((entry) => entry.day === (local?.isoDay ?? 1))?.ranges[0];
  const hand = local ? point(local.minutes, R) : null;
  const clock = local
    ? `${String(Math.floor(local.minutes / 60)).padStart(2, "0")}:${String(local.minutes % 60).padStart(2, "0")}`
    : "--:--";

  return (
    <div className={cn("flex items-center gap-5", className)}>
      <svg viewBox="0 0 120 120" className="size-32 shrink-0 overflow-visible" aria-hidden="true">
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--color-border-separator)" strokeWidth="9" />
        {today ? (
          <path
            d={arc(toMinutes(today.open), toMinutes(today.close))}
            fill="none"
            stroke="var(--color-success-solid)"
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.85"
          />
        ) : null}
        {Array.from({ length: 24 }, (_, h) => {
          const [x1, y1] = point(h * 60, h % 6 === 0 ? 30 : 33);
          const [x2, y2] = point(h * 60, 36);
          return (
            <line
              key={h}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--color-text-tertiary)"
              strokeWidth={h % 6 === 0 ? 1.6 : 0.9}
              strokeLinecap="round"
            />
          );
        })}
        {hand ? (
          <g>
            <line
              x1={C}
              y1={C}
              x2={hand[0]}
              y2={hand[1]}
              stroke="var(--color-text-primary)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle
              cx={hand[0]}
              cy={hand[1]}
              r="6.5"
              fill="var(--color-bg-surface)"
              stroke="var(--color-text-primary)"
              strokeWidth="2.2"
            />
            <circle cx={C} cy={C} r="3" fill="var(--color-text-primary)" />
          </g>
        ) : null}
        <text
          x={C}
          y={C + 19}
          textAnchor="middle"
          className="fill-text-tertiary text-[7px] font-semibold tracking-[0.08em]"
        >
          DOUALA
        </text>
      </svg>
      <div className="flex min-w-0 flex-col gap-2">
        <span className="text-large-title tabular">{clock}</span>
        <span
          className={cn(
            "inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-footnote font-semibold",
            status?.tone === "success" && "bg-success-subtle text-success-text",
            status?.tone === "warning" && "bg-warning-subtle text-warning-text",
            (!status || status.tone === "neutral") && "bg-bg-fill text-text-secondary",
          )}
        >
          <StatusDot tone={status?.tone ?? "neutral"} />
          {status?.label ?? "Calcul de l'heure…"}
        </span>
        <span className="text-footnote text-text-tertiary">Ouvert de 06:30 à 19:30, le dimanche de 08:00 à 13:00.</span>
      </div>
    </div>
  );
}
