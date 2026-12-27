import { BusIcon } from "@solar-icons/react/linear/bus";
import { Buildings2Icon } from "@solar-icons/react/linear/buildings-2";
import { CardIcon } from "@solar-icons/react/linear/card";
import { GasStationIcon } from "@solar-icons/react/linear/gas-station";
import { MedicalKitIcon } from "@solar-icons/react/linear/medical-kit";
import { NotebookIcon } from "@solar-icons/react/linear/notebook";
import { Routing2Icon } from "@solar-icons/react/linear/routing-2";
import { ShopIcon } from "@solar-icons/react/linear/shop";
import type * as React from "react";
import { cn } from "@/lib/utils";
import type { Landmark, LandmarkIcon, PublicPage } from "../types";

/*
 * Le plan des repères. Au Cameroun une adresse se dit : « face pharmacie d'Akwa, après la
 * station ». Ce plan est dessiné à partir de ces relations, pas d'une carte : il se lit en
 * clair et en sombre, ne charge rien (3G) et montre ce que le client cherche des yeux.
 *
 * Repère du dessin : 400 × 300. La rue principale traverse en oblique, le commerce est en
 * haut au centre ; « face » est de l'autre côté de la rue, « gauche » et « droite » de part
 * et d'autre sur le même trottoir.
 */

const icons: Record<LandmarkIcon, React.ReactNode> = {
  pharmacie: <MedicalKitIcon />,
  banque: <CardIcon />,
  carrefour: <Routing2Icon />,
  station: <GasStationIcon />,
  ecole: <NotebookIcon />,
  marche: <ShopIcon />,
  immeuble: <Buildings2Icon />,
  arret: <BusIcon />,
};

export const landmarkIcon = (icon: LandmarkIcon) => icons[icon];

/* Point d'ancrage de chaque relation, en pourcentage du dessin. */
const spots: Record<Landmark["relation"], { x: number; y: number }> = {
  gauche: { x: 20, y: 46 },
  face: { x: 57, y: 79 },
  droite: { x: 81, y: 27 },
};

const HOME = { x: 50, y: 37 };

export function LandmarkPlan({
  page,
  mark,
  className,
  animated = true,
  labels = true,
  spacious = false,
}: {
  page: Pick<PublicPage, "name" | "street" | "crossStreet" | "landmarks">;
  /** Ce qui marque le commerce : son logo ou ses initiales. */
  mark: React.ReactNode;
  className?: string;
  animated?: boolean;
  labels?: boolean;
  /** Plan affiché en grand sur ordinateur : traits et noms de rue plus fins. */
  spacious?: boolean;
}) {
  const landmarks = page.landmarks ?? [];
  const spoken = landmarks.map((spot) => `${spot.say} : ${spot.name}`).join(", ");
  return (
    <figure
      className={cn(
        "relative isolate overflow-hidden [--block:color-mix(in_oklab,var(--color-bg-fill)_62%,var(--color-bg-surface))] [--road:light-dark(var(--color-bg-surface),color-mix(in_oklab,var(--color-bg-fill-strong)_80%,var(--color-text-tertiary)_8%))] bg-(--block)",
        className,
      )}
    >
      <figcaption className="sr-only">
        Plan des repères de {page.name}
        {page.street ? `, ${page.street}` : ""}. {spoken}.
      </figcaption>
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 -z-10 size-full"
        aria-hidden="true"
      >
        {/* Îlots bâtis : deux tons très proches, pour le relief. */}
        <g className="fill-[color-mix(in_oklab,var(--block)_88%,var(--color-text-primary)_6%)]">
          <path d="M120 -10 205 -28 226 60 141 84Z M246 -34 330 -52 352 28 262 52Z M-14 22 74 2 96 92 6 116Z" />
          <path d="M150 214 236 192 256 276 170 300Z M282 180 372 156 394 238 304 264Z M8 250 92 228 112 312 28 336Z" />
          <path d="M156 100 232 80 238 104 162 125Z M20 134 84 117 90 141 26 158Z" />
        </g>
        <path d="M372 62c18-6 40 0 46 18s-6 34-24 38-36-6-38-24 2-28 16-32Z" className="fill-success-subtle" />
        {/* Rues : la principale, la rue qui la croise, deux ruelles. */}
        <g fill="none" strokeLinecap="round" className="stroke-(--road)">
          <path d="M-20 208 420 92" strokeWidth="30" />
          <path d="M112 -20 168 320" strokeWidth="20" />
          <path d="M246 40 300 300" strokeWidth="9" />
          <path d="M-10 122 120 90" strokeWidth="9" />
        </g>
        <path
          d="M-20 208 420 92"
          fill="none"
          strokeWidth="1.2"
          strokeDasharray="7 7"
          className="stroke-border-default opacity-50"
        />
        {/* Le trajet : il arrive par la rue transversale, tourne, s'arrête à la porte. */}
        <path
          d="M160 300 143 178Q141 165 154 161L189 152Q199 149 199 139V128"
          fill="none"
          pathLength="1"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "stroke-(--page-accent-text)",
            animated && "tm-draw",
            spacious && "@3xl/page:[stroke-width:2.6]",
          )}
        />
        <circle
          cx="160"
          cy="292"
          r={spacious ? 3.6 : 5.5}
          className="fill-bg-surface stroke-(--page-accent-text)"
          strokeWidth={spacious ? 2.4 : 3.5}
        />
        <g className={cn("fill-text-tertiary text-[9.5px] font-medium", spacious && "@3xl/page:text-[5.4px]")}>
          <text transform="translate(268 143) rotate(-14.8)">{page.street}</text>
          <text transform="translate(127 22) rotate(80.6)">{page.crossStreet}</text>
        </g>
      </svg>

      {landmarks.map((spot, index) => (
        <span
          key={spot.name}
          aria-hidden="true"
          className={cn(
            "absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1",
            animated && "tm-enter",
          )}
          style={
            {
              left: `${spots[spot.relation].x}%`,
              top: `${spots[spot.relation].y}%`,
              "--i": 5 + index * 2,
            } as React.CSSProperties
          }
        >
          <span className="grid size-7 place-items-center rounded-full bg-bg-surface text-text-secondary shadow-(--shadow-border) [--solar-stroke-width:1.75] [&_svg]:size-4">
            {icons[spot.icon]}
          </span>
          {labels ? (
            <span className="max-w-[7.2rem] rounded-full bg-bg-surface/85 px-2 py-[3px] text-center text-[11.5px] leading-tight font-medium text-text-primary">
              {spot.name}
            </span>
          ) : null}
        </span>
      ))}

      <span
        aria-hidden="true"
        className={cn("absolute -translate-x-1/2 -translate-y-full", animated && "tm-enter")}
        style={{ left: `${HOME.x}%`, top: `${HOME.y + 5}%`, "--i": 3 } as React.CSSProperties}
      >
        <span className="relative block size-12 rounded-full bg-(--page-accent-panel) p-[3px] shadow-raised">
          <span className="grid size-full place-items-center overflow-hidden rounded-full bg-bg-surface text-[15px] font-semibold text-(--page-accent-text)">
            {mark}
          </span>
          <span className="absolute -bottom-[5px] left-1/2 size-3 -translate-x-1/2 rotate-45 rounded-[3px] bg-(--page-accent-panel)" />
        </span>
      </span>
    </figure>
  );
}
