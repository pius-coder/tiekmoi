"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { DayHours } from "../types";
import { computeOpenStatus, DAYS, getLocalTimeParts, orderedHours } from "../utils";

/*
 * L'état réel du commerce, à l'heure de sa ville : ouvert ou fermé, jusqu'à quand, part de
 * la journée écoulée. Calculé côté client à la minute (03-app-router.md §3) : le HTML servi
 * reste le même pour tous et montre un état neutre.
 */

const subscribe = (listener: () => void) => {
  const id = window.setInterval(listener, 20_000);
  return () => window.clearInterval(id);
};
const clientMinute = () => Math.floor(Date.now() / 60_000);
const serverMinute = () => null;

const toMinutes = (value: string) => {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
};

/** « 6 h 30 », « 9 h » : l'heure comme on la dit. */
export const sayTime = (value: string) => {
  const [h, m] = value.split(":").map(Number);
  return m === 0 ? `${h}\u00a0h` : `${h}\u00a0h\u00a0${String(m).padStart(2, "0")}`;
};

export interface LiveState {
  ready: boolean;
  open: boolean;
  soon: boolean;
  /** « Ouvert jusqu'à 19 h 30 », « Ferme dans 20 min », « Ouvre demain à 9 h ». */
  label: string;
  /** « Ouvert », « Fermé », « Ferme bientôt ». */
  word: string;
  /** Ce qui suit le mot : « jusqu'à 19 h 30 », « ouvre demain à 9 h ». */
  rest: string;
  /** Part de la plage du moment déjà écoulée, de 0 à 1. */
  progress: number;
  day: number | null;
  minutes: number | null;
}

export function readLiveState(hours: DayHours[], timezone: string, now: Date): LiveState {
  const status = computeOpenStatus(hours, timezone, now);
  const { isoDay, minutes } = getLocalTimeParts(now, timezone);
  const today = orderedHours(hours).find((entry) => entry.day === isoDay);
  const range = today?.ranges.find((r) => minutes >= toMinutes(r.open) && minutes < toMinutes(r.close));
  const spoken = status.label.replace(/\d{2}:\d{2}/g, sayTime).replace(/(\w{3})\. à/, (_, short: string) => {
    const day = DAYS.find((entry) => entry.short.toLowerCase() === short);
    return `${day ? day.label.toLowerCase() : short} à`;
  });
  const soon = status.tone === "warning";
  const rest = spoken.replace(/^Fermé · /, "").replace(/^Ouvert /, "");
  return {
    ready: true,
    open: status.open,
    soon,
    label: spoken,
    word: status.open ? (soon ? "Ferme bientôt" : "Ouvert") : "Fermé",
    rest: soon ? spoken.replace(/^Ferme /, "") : rest.charAt(0).toLowerCase() + rest.slice(1),
    progress: range
      ? (minutes - toMinutes(range.open)) / Math.max(1, toMinutes(range.close) - toMinutes(range.open))
      : 0,
    day: isoDay,
    minutes,
  };
}

const idle: LiveState = {
  ready: false,
  open: false,
  soon: false,
  label: "Horaires",
  word: "Horaires",
  rest: "",
  progress: 0,
  day: null,
  minutes: null,
};

export function useLive(hours: DayHours[], timezone: string): LiveState {
  const minute = React.useSyncExternalStore(subscribe, clientMinute, serverMinute);
  return React.useMemo(
    () => (minute === null ? idle : readLiveState(hours, timezone, new Date(minute * 60_000))),
    [minute, hours, timezone],
  );
}

type HoursProps = { hours: DayHours[]; timezone: string };

export function LiveDot({ state, className }: { state: LiveState; className?: string }) {
  const tone = !state.open ? "bg-text-tertiary" : state.soon ? "bg-warning-solid" : "bg-success-solid";
  return (
    <span aria-hidden="true" className={cn("relative grid size-2 shrink-0 place-items-center", className)}>
      {state.open ? <span className={cn("v3-breathe absolute inset-0 rounded-full", tone)} /> : null}
      <span className={cn("size-full rounded-full transition-[background-color] duration-300", tone)} />
    </span>
  );
}

/** « Ouvert jusqu'à 19 h 30 » : le mot porte la couleur, la suite reste grise. */
export function LiveLine({ hours, timezone, className }: HoursProps & { className?: string }) {
  const state = useLive(hours, timezone);
  const tone = !state.open ? "text-text-primary" : state.soon ? "text-warning-text" : "text-success-text";
  return (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap", !state.ready && "opacity-0", className)}>
      <LiveDot state={state} />
      <span className="tabular">
        <span className={cn("font-[550]", tone)}>{state.word}</span>
        {state.open ? " " : ", "}
        {state.rest}
      </span>
    </span>
  );
}

/** Anneau du logo : la part de la plage d'ouverture déjà passée, comme un cadran. */
export function LiveRing({
  hours,
  timezone,
  className,
  children,
}: HoursProps & { className?: string; children: React.ReactNode }) {
  const state = useLive(hours, timezone);
  const tone = !state.open ? "text-border-default" : state.soon ? "text-warning-solid" : "text-success-solid";
  return (
    <span className={cn("relative block rounded-full bg-bg-page p-[6px]", className)}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
        <circle cx="50" cy="50" r="48.2" fill="none" strokeWidth="2.4" className="stroke-border-separator" />
        <circle
          cx="50"
          cy="50"
          r="48.2"
          fill="none"
          strokeWidth="2.4"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="1 1"
          strokeDashoffset={state.open ? Math.min(0.98, state.progress) : 0}
          className={cn("transition-[stroke-dashoffset,color] duration-1000 ease-spring", tone)}
          stroke="currentColor"
        />
      </svg>
      {children}
    </span>
  );
}

/* ---- La semaine ------------------------------------------------------------------- */

const START = 6 * 60;
const END = 24 * 60;
const at = (minutes: number) => `${Math.max(0, Math.min(100, ((minutes - START) / (END - START)) * 100))}%`;

/**
 * La semaine en barres : chaque jour est une bande de 6 h à minuit, les heures ouvertes
 * sont pleines, une aiguille marque maintenant. Le jour courant passe en tête, en grand.
 */
export function WeekBand({ hours, timezone, note }: HoursProps & { note?: string }) {
  const state = useLive(hours, timezone);
  const week = orderedHours(hours);
  const first = state.day ?? 1;
  const rows = [...week.slice(first - 1), ...week.slice(0, first - 1)];
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <p className="flex items-center gap-2.5 text-[26px] leading-tight font-[560] tracking-[-0.025em]">
            <LiveDot state={state} className="size-2.5" />
            {state.word}
          </p>
          <p className="text-[15px] text-text-secondary tabular first-letter:uppercase">{state.rest || "\u00a0"}</p>
        </div>
        {state.minutes === null ? null : (
          <p className="text-end text-[13px] leading-snug text-text-tertiary">
            <span className="block text-[17px] font-[520] text-text-primary tabular">
              {String(Math.floor(state.minutes / 60)).padStart(2, "0")}:{String(state.minutes % 60).padStart(2, "0")}
            </span>
            sur place
          </p>
        )}
      </div>
      <ol className="relative flex flex-col">
        {rows.map((entry, index) => {
          const today = state.day !== null && index === 0;
          const label = DAYS.find((day) => day.day === entry.day)?.label;
          return (
            <li
              key={entry.day}
              aria-current={today ? "date" : undefined}
              className={cn(
                "grid grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-x-3 py-2.5",
                today && "-mx-3.5 mb-1 rounded-[16px] bg-(--page-accent-subtle) px-3.5 py-3",
              )}
            >
              <span className={cn("text-[15px]", today ? "font-[550] text-(--page-accent-text)" : "text-text-primary")}>
                {today ? "Aujourd'hui" : label}
              </span>
              <span className="flex flex-col gap-1.5">
                <span
                  aria-hidden="true"
                  className={cn("relative h-1.5 rounded-full", today ? "bg-bg-surface" : "bg-bg-fill")}
                >
                  {entry.ranges.map((range) => (
                    <span
                      key={range.open}
                      className={cn(
                        "absolute inset-y-0 rounded-full",
                        today ? "bg-(--page-accent-text)" : "bg-border-default opacity-70",
                      )}
                      style={{
                        left: at(toMinutes(range.open)),
                        right: `calc(100% - ${at(toMinutes(range.close))})`,
                      }}
                    />
                  ))}
                  {today && state.minutes !== null ? (
                    <span
                      className="absolute -inset-y-[5px] w-[3px] -translate-x-1/2 rounded-full bg-text-primary ring-2 ring-(--page-accent-subtle)"
                      style={{ left: at(state.minutes) }}
                    />
                  ) : null}
                </span>
                <span className="flex justify-between text-[13px] text-text-secondary tabular">
                  {entry.ranges.length === 0
                    ? "Fermé"
                    : entry.ranges.map((range) => `${sayTime(range.open)} à ${sayTime(range.close)}`).join(", ")}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      {note ? <p className="text-[14px] text-text-secondary text-pretty">{note}</p> : null}
    </div>
  );
}
