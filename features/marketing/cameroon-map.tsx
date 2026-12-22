"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { cameroonCities, cameroonOutline, cameroonRegions, cameroonViewBox } from "./illustrations/cameroon-data";

/*
 * Le Cameroun, ses 10 régions et leurs chefs-lieux. Frontière cousue au point Ndop, régions
 * découpées comme du papier. Survolée (ou touchée, ou choisie dans la liste), une région se
 * remplit d'un tissage en losanges et affiche son chef-lieu. Seuls des faits : les noms des
 * régions et de leurs chefs-lieux, rien sur le nombre de commerces.
 */

type RegionId = (typeof cameroonRegions)[number]["id"];

/* Du nord au sud, comme on lit la carte. */
const northToSouth: RegionId[] = [
  "CM-EN",
  "CM-NO",
  "CM-AD",
  "CM-NW",
  "CM-OU",
  "CM-SW",
  "CM-LT",
  "CM-CE",
  "CM-ES",
  "CM-SU",
];
const legend = northToSouth.map((id) => cameroonRegions.find((entry) => entry.id === id)!);

const regionAt = (target: EventTarget | null): RegionId | null => {
  if (!(target instanceof SVGElement)) return null;
  return (target.dataset.region as RegionId | undefined) ?? null;
};

export function CameroonMap({ className }: { className?: string }) {
  const [hovered, setHovered] = React.useState<RegionId | null>(null);
  const [pinned, setPinned] = React.useState<RegionId | null>("CM-LT");
  const active = hovered ?? pinned;
  const region = cameroonRegions.find((entry) => entry.id === active);

  return (
    <div className={cn("grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_14rem]", className)}>
      <figure className="relative mx-auto w-full max-w-[26rem]">
        <span
          aria-hidden="true"
          className="absolute inset-[-8%] dot-grid text-border-strong mask-[radial-gradient(closest-side,#000,transparent)]"
        />
        <svg
          viewBox={cameroonViewBox}
          className="relative block w-full touch-manipulation overflow-visible"
          role="img"
          aria-label="Carte du Cameroun et de ses dix régions"
          onPointerMove={(event) => setHovered(regionAt(event.target))}
          onPointerDown={(event) => {
            const id = regionAt(event.target);
            if (id) setPinned(id);
          }}
          onPointerLeave={() => setHovered(null)}
        >
          <defs>
            <pattern
              id="ndop-map-weave"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="10" height="10" fill="var(--color-accent-solid)" opacity="0.2" />
              <path d="M5 1.6L8.4 5L5 8.4L1.6 5Z" fill="var(--color-accent-solid)" opacity="0.7" />
            </pattern>
          </defs>
          {cameroonRegions.map((entry) => (
            <path
              key={entry.id}
              d={entry.d}
              data-region={entry.id}
              fill={entry.id === active ? "url(#ndop-map-weave)" : "var(--color-bg-fill)"}
              stroke="var(--color-border-default)"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              strokeLinejoin="round"
              className={cn(
                "cursor-pointer transition-opacity duration-300",
                active && entry.id !== active ? "opacity-60" : "opacity-100",
              )}
            />
          ))}
          <path
            d={cameroonOutline}
            fill="none"
            stroke="var(--color-decor-strong)"
            strokeWidth="1.8"
            strokeDasharray="5.5 3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pointerEvents="none"
          />
          {cameroonCities.map((city, index) => {
            const lit = city.region === active;
            return (
              <g key={city.name} pointerEvents="none">
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="4"
                  fill={lit ? "var(--color-accent-solid)" : "var(--color-decor-strong)"}
                  className="origin-center animate-pulse-ring [transform-box:fill-box]"
                  style={{ animationDelay: `${index * 260}ms` }}
                />
                <circle
                  cx={city.x}
                  cy={city.y}
                  r={lit ? 5 : 3.4}
                  fill={lit ? "var(--color-accent-solid)" : "var(--color-decor-strong)"}
                  stroke="var(--color-bg-page)"
                  strokeWidth="1.6"
                  className="transition-[r] duration-300"
                />
                {lit || city.name === "Douala" || city.name === "Yaoundé" ? (
                  <text
                    x={city.x + 9}
                    y={city.y + 4}
                    className={cn("text-[13px] font-semibold", lit ? "fill-text-primary" : "fill-text-secondary")}
                    paintOrder="stroke"
                    stroke="var(--color-bg-page)"
                    strokeWidth="4"
                  >
                    {city.name}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        <figcaption className="absolute top-2 left-0 flex flex-col gap-0.5 rounded-[16px] bg-bg-surface/90 px-3.5 py-2.5 shadow-raised backdrop-blur-md">
          <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-text-tertiary uppercase">
            Région
          </span>
          <span className="text-headline">{region?.name ?? "Cameroun"}</span>
          <span className="text-footnote text-text-secondary">
            {region ? `Chef-lieu : ${region.capital}` : "10 régions"}
          </span>
        </figcaption>
      </figure>
      <ul aria-label="Régions du Cameroun" className="flex flex-wrap gap-1.5 lg:flex-col lg:gap-0.5">
        {legend.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              aria-pressed={pinned === entry.id}
              onPointerEnter={() => setHovered(entry.id)}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setHovered(entry.id)}
              onBlur={() => setHovered(null)}
              onClick={() => setPinned(entry.id)}
              className={cn(
                "flex min-h-11 w-full items-center justify-between gap-3 rounded-full px-3.5 text-start text-subhead transition-colors duration-200",
                "max-lg:bg-bg-surface max-lg:shadow-(--shadow-border)",
                entry.id === active
                  ? "text-accent-text lg:bg-accent-subtle"
                  : "text-text-secondary hover:text-text-primary",
              )}
            >
              <span className="font-medium">{entry.name}</span>
              <span className="text-footnote text-text-tertiary max-lg:hidden">{entry.capital}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
