"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { DayHours } from "../types";
import { computeOpenStatus } from "../utils";

/*
 * Anneau autour du logo (style Profil) : vert quand c'est ouvert, ambre quand ça ferme
 * bientôt, gris quand c'est fermé. Calculé côté client à la minute, comme OpenNow : le HTML
 * servi reste cachable et montre un anneau neutre.
 */

const subscribe = (listener: () => void) => {
  const id = window.setInterval(listener, 30_000);
  return () => window.clearInterval(id);
};
const clientMinute = () => Math.floor(Date.now() / 60_000);
const serverMinute = () => null;

const tones = {
  success: "ring-success-solid",
  warning: "ring-warning-solid",
  neutral: "ring-border-strong",
} as const;

export function StatusRing({
  hours,
  timezone,
  className,
  children,
}: {
  hours: DayHours[];
  timezone: string;
  className?: string;
  children: React.ReactNode;
}) {
  const minute = React.useSyncExternalStore(subscribe, clientMinute, serverMinute);
  const tone = minute === null ? "neutral" : computeOpenStatus(hours, timezone, new Date(minute * 60_000)).tone;
  return (
    <span
      data-tone={tone}
      className={cn(
        "relative block rounded-full bg-bg-page p-[3px] ring-[3px] transition-[box-shadow] duration-300",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
