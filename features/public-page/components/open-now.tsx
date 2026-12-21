"use client";

import * as React from "react";
import { Badge, StatusDot } from "@/components/ui/display";
import type { DayHours } from "../types";
import { computeOpenStatus } from "../utils";

function subscribeMinute(listener: () => void) {
  const id = window.setInterval(listener, 30_000);
  return () => window.clearInterval(id);
}

function getClientMinute(): number {
  return Math.floor(Date.now() / 60_000);
}

function getServerMinute(): null {
  return null;
}

/**
 * Îlot client « Ouvert maintenant » (docs/architecture/03-app-router.md §3).
 * Calculé côté client pour que le HTML de la page publique reste 100 % cachable,
 * sans setState dans useEffect (useSyncExternalStore).
 */
export function OpenNow({ hours, timezone }: { hours: DayHours[]; timezone: string }) {
  const minute = React.useSyncExternalStore(subscribeMinute, getClientMinute, getServerMinute);
  if (minute === null) return null;

  const status = computeOpenStatus(hours, timezone, new Date(minute * 60_000));
  return (
    <Badge tone={status.tone}>
      <StatusDot tone={status.tone} />
      {status.label}
    </Badge>
  );
}
