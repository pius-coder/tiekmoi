"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * L'auvent : rayures à la couleur du commerce, bord festonné, un pli de lumière par bande.
 * Un seul motif SVG répété, aucune image.
 */
export function Awning({
  className,
  stripe = 34,
  height = 40,
}: {
  className?: string;
  stripe?: number;
  height?: number;
}) {
  const id = `auvent-${React.useId().replace(/[^\w-]/g, "")}`;
  const r = stripe / 2;
  const lip = (x: number) => `M${x} 0H${x + stripe}V${height}a${r} ${r * 0.8} 0 0 1 -${stripe} 0Z`;
  return (
    <div aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-[calc(var(--safe-top,0px)+60px)]", className)}>
      {/* Prolongée sous la barre d'état du téléphone. */}
      <span
        className="block h-(--safe-top,0px) w-full"
        style={{
          backgroundImage: `linear-gradient(oklch(0 0 0 / 0.34), oklch(0 0 0 / 0.3)), repeating-linear-gradient(90deg, var(--page-accent) 0 ${stripe}px, oklch(0.975 0.006 263) ${stripe}px ${stripe * 2}px)`,
        }}
      />
      <svg width="100%" height="60" className="block overflow-visible drop-shadow-[0_5px_6px_oklch(0_0_0/0.28)]">
        <defs>
          <pattern
            id={id}
            width={stripe * 2}
            height="60"
            patternUnits="userSpaceOnUse"
            viewBox={`0 0 ${stripe * 2} 60`}
          >
            <path d={lip(0)} className="fill-(--page-accent)" />
            <path d={lip(stripe)} className="fill-[oklch(0.975_0.006_263)]" />
          </pattern>
          <linearGradient id={`${id}-ombre`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0.3" />
            <stop offset="0.55" stopColor="#000" stopOpacity="0.04" />
            <stop offset="0.86" stopColor="#fff" stopOpacity="0.16" />
            <stop offset="1" stopColor="#000" stopOpacity="0.16" />
          </linearGradient>
          <mask id={`${id}-forme`}>
            <rect width="100%" height="60" fill={`url(#${id}-m)`} />
          </mask>
          <pattern id={`${id}-m`} width={stripe} height="60" patternUnits="userSpaceOnUse" viewBox={`0 0 ${stripe} 60`}>
            <path d={lip(0)} fill="#fff" />
          </pattern>
        </defs>
        <rect width="100%" height="60" fill={`url(#${id})`} />
        <rect width="100%" height="60" fill={`url(#${id}-ombre)`} mask={`url(#${id}-forme)`} />
      </svg>
    </div>
  );
}
