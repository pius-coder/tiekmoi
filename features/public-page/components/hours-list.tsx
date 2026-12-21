"use client";

import * as React from "react";
import { ListSection } from "@/components/ui/list";
import { cn } from "@/lib/utils";
import type { DayHours } from "../types";
import { DAYS, getLocalTimeParts, orderedHours } from "../utils";

function subscribeMinute(listener: () => void) {
  const id = window.setInterval(listener, 60_000);
  return () => window.clearInterval(id);
}

function getClientMinute(): number {
  return Math.floor(Date.now() / 60_000);
}

function getServerMinute(): null {
  return null;
}

/** Liste des horaires sur 7 jours (0 à 2 plages/jour, RG-10), jour courant surligné côté client. */
export function HoursList({ hours, timezone, hoursNote }: { hours: DayHours[]; timezone: string; hoursNote?: string }) {
  const minute = React.useSyncExternalStore(subscribeMinute, getClientMinute, getServerMinute);
  const todayIso = minute === null ? null : getLocalTimeParts(new Date(minute * 60_000), timezone).isoDay;
  const rows = orderedHours(hours);

  return (
    <ListSection header="Horaires" footer={hoursNote}>
      {rows.map((entry) => {
        const day = DAYS.find((d) => d.day === entry.day);
        const isToday = todayIso !== null && entry.day === todayIso;
        const closed = entry.ranges.length === 0;
        const formatted = closed ? "Fermé" : entry.ranges.map((r) => `${r.open} – ${r.close}`).join(" · ");

        return (
          <div
            key={entry.day}
            data-today={isToday || undefined}
            data-closed={closed || undefined}
            className={cn(
              "relative flex min-h-11 items-center justify-between gap-3 px-4 py-2.5 text-subhead",
              "after:pointer-events-none after:absolute after:end-0 after:bottom-0 after:start-4 after:h-px after:bg-border-separator last:after:hidden",
              "[@media(min-resolution:2dppx)]:after:h-[0.5px]",
              isToday && "bg-(--page-accent-subtle)",
            )}
          >
            <span className={cn(isToday ? "font-semibold text-(--page-accent-text)" : "text-text-primary")}>
              {day?.label}
              {isToday ? <span className="sr-only"> (aujourd&apos;hui)</span> : null}
            </span>
            <span
              className={cn(
                "text-end tabular",
                closed ? "text-text-tertiary" : isToday ? "font-medium text-text-primary" : "text-text-secondary",
              )}
            >
              {formatted}
            </span>
          </div>
        );
      })}
    </ListSection>
  );
}
