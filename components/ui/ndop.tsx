import * as React from "react";
import { cn } from "@/lib/utils";

/*
 * Ndop — l'étoffe royale des Grassfields (Bamiléké, Bamoun). On ne la reproduit pas : on en
 * prend des touches, posées à des endroits précis, comme les annotations dessinées de
 * uizze.com (docs/ui-kit/rapport.md) :
 *
 *   NdopTexture    un coin de page ou de carte : grain de sable teinté et quelques motifs
 *                  pâles, qui s'effacent vers l'intérieur. Mat : ni flou ni verre.
 *   NdopJunction   la jonction entre deux sections ou deux chiffres.
 *   NdopArrow      une flèche cousue qui désigne un contrôle.
 *   NdopEncircle   un cercle cousu autour d'un mot ou d'un chiffre.
 *   NdopUnderline  des dents de crocodile sous un mot.
 *   NdopStamp      un motif seul, posé près d'un titre.
 *
 * Le trait est « cousu » (pointillé à bouts ronds) : le ndop naît de motifs cousus au raphia
 * avant la teinture. Tout est décor : aria-hidden, aucun événement, aucun hook (composants
 * serveur possibles), rendu identique au serveur et au client (tirages à graine).
 */

export type NdopMotif = "roue" | "croix" | "losange" | "marches" | "spirale" | "dents" | "perles" | "points" | "etoile";
type Tone = "decor" | "accent" | "muted" | "gold" | "on-accent";

/* `decor` par défaut : l'accent est réservé à l'action et à l'état actif (D-038). */
const tones: Record<Tone, string> = {
  decor: "text-decor-strong",
  accent: "text-accent-text",
  muted: "text-text-tertiary",
  gold: "text-gold-solid",
  "on-accent": "text-white",
};

const STITCH = "5.5 3.2";
const n = (v: number) => Math.round(v * 10) / 10;

/* ---- Motifs relevés, dans une boîte de -32 à 32 ------------------------------------ */

function spokes(count: number, inner: number, outer: number, wInner: number, wOuter: number) {
  let d = "";
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const [cx, cy] = [Math.cos(a), Math.sin(a)];
    const [px, py] = [-cy, cx];
    d += `M${n(cx * inner + px * wInner)} ${n(cy * inner + py * wInner)}L${n(cx * outer + px * wOuter)} ${n(cy * outer + py * wOuter)}L${n(cx * outer - px * wOuter)} ${n(cy * outer - py * wOuter)}L${n(cx * inner - px * wInner)} ${n(cy * inner - py * wInner)}Z`;
  }
  return d;
}

function stairs() {
  let d = "";
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const x = -28 + c * 15;
      const y = -28 + r * 15;
      d += (r + c) % 2 === 0 ? `M${x} ${y + 11}V${y}H${x + 11}` : `M${x} ${y}H${x + 11}V${y + 11}`;
    }
  }
  return d;
}

export const ndopMotifs: Record<NdopMotif, { label: string; node: React.ReactNode }> = {
  roue: {
    label: "Roue aux rayons effilés",
    node: (
      <>
        <circle r="26" />
        <path d={spokes(8, 7, 22, 1, 3.2)} fill="currentColor" stroke="none" />
        <circle r="4.5" fill="currentColor" stroke="none" />
      </>
    ),
  },
  croix: {
    label: "Cercle partagé par la croix",
    node: (
      <>
        <circle r="26" />
        <path d="M0 -26V26M-26 0H26" />
        <path d="M6 -20Q20 -20 20 -6M-6 -20Q-20 -20 -20 -6M6 20Q20 20 20 6M-6 20Q-20 20 -20 6" />
      </>
    ),
  },
  losange: {
    label: "Grand losange à feuilles",
    node: (
      <>
        <path d="M0 -31L17 0L0 31L-17 0Z" />
        <path d="M0 -21L10 0L0 21L-10 0Z" />
        <path d="M0 -12C3 -4 3 4 0 12C-3 4 -3 -4 0 -12Z" fill="currentColor" stroke="none" />
      </>
    ),
  },
  marches: { label: "Marches et méandres", node: <path d={stairs()} /> },
  spirale: { label: "Spirale carrée", node: <path d="M-27 -27H27V27H-20V-20H20V20H-13V-13H13V13H-6V-6H6" /> },
  dents: {
    label: "Dents de crocodile",
    node: (
      <>
        <path d="M-32 -13H32M-32 13H32" />
        <path
          d="M-32 11L-24 -11L-16 11ZM-16 11L-8 -11L0 11ZM0 11L8 -11L16 11ZM16 11L24 -11L32 11Z"
          fill="currentColor"
          stroke="none"
        />
      </>
    ),
  },
  perles: {
    label: "Chaîne de perles",
    node: (
      <>
        <circle cx="-24" r="6" />
        <circle cx="-8" r="6" />
        <circle cx="8" r="6" />
        <circle cx="24" r="6" />
      </>
    ),
  },
  points: {
    label: "Champ de points",
    node: (
      <g fill="currentColor" stroke="none">
        {[
          [-18, -17],
          [1, -20],
          [19, -15],
          [-21, 1],
          [-1, 2],
          [17, -1],
          [-16, 19],
          [3, 18],
          [20, 17],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="2.6" />
        ))}
      </g>
    ),
  },
  etoile: {
    label: "Étoile à huit branches",
    node: (
      <>
        <path d="M0 -26V26M-26 0H26M-18 -18L18 18M18 -18L-18 18" />
        <path d="M0 -8L8 0L0 8L-8 0Z" fill="currentColor" stroke="none" />
      </>
    ),
  },
};

/** Un motif isolé : la planche de référence, et la base de NdopStamp. */
export function NdopMotifGlyph({
  motif,
  className,
  stitched = false,
}: {
  motif: NdopMotif;
  className?: string;
  stitched?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-36 -36 72 72"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={stitched ? "7 4.5" : undefined}
    >
      {ndopMotifs[motif].node}
    </svg>
  );
}

/* ---- Tirage reproductible ------------------------------------------------------------ */

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const motifOrder: NdopMotif[] = [
  "roue",
  "losange",
  "marches",
  "croix",
  "spirale",
  "points",
  "dents",
  "perles",
  "etoile",
];

/** Place quelques motifs dans un coin (boîte 300 × 300, le coin en 0,0) : denses près du coin, rares vers l'intérieur. */
export function cornerMotifs(seed: number, count = 5) {
  const rand = mulberry32(seed);
  return Array.from({ length: count }, (_, i) => {
    const radius = 40 + (i / Math.max(1, count - 1)) * 190 + (rand() - 0.5) * 30;
    const angle = (0.08 + rand() * 0.84) * (Math.PI / 2);
    return {
      motif: motifOrder[Math.floor(rand() * motifOrder.length)],
      x: n(Math.cos(angle) * radius),
      y: n(Math.sin(angle) * radius),
      rotate: n(Math.floor(rand() * 4) * 90 + (rand() - 0.5) * 14),
      scale: n(0.75 + rand() * 0.6 - i * 0.05),
    };
  });
}

/* ---- Texture de coin ----------------------------------------------------------------- */

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const cornerPlace: Record<Corner, string> = {
  "top-left": "top-0 left-0",
  "top-right": "top-0 right-0 -scale-x-100",
  "bottom-left": "bottom-0 left-0 -scale-y-100",
  "bottom-right": "right-0 bottom-0 -scale-100",
};

/**
 * Un coin de tissu : grain de sable teinté et quelques motifs pâles, qui s'effacent vers
 * l'intérieur. Le parent doit être `relative` (et `overflow-hidden` pour une carte).
 * Mat par choix : aucun flou, aucun reflet (pas de Liquid Glass).
 */
export function NdopTexture({
  corner = "top-right",
  size = 260,
  seed = 7,
  tone = "decor",
  strength = 1,
  className,
}: {
  corner?: Corner;
  size?: number;
  seed?: number;
  tone?: Tone;
  /** 0,5 = deux fois plus discret. */
  strength?: number;
  className?: string;
}) {
  /* Identifiant tiré des props, sans hook : utilisable dans un composant serveur, et le même
     au serveur et au client. Deux instances identiques partagent des définitions identiques. */
  const id = `ndop-${corner}-${seed}-${size}`;
  const motifs = cornerMotifs(seed);
  return (
    <span
      aria-hidden="true"
      data-slot="ndop-texture"
      className={cn(
        "pointer-events-none absolute block select-none",
        "[mask-image:radial-gradient(circle_at_0_0,black_0%,black_12%,transparent_66%)]",
        cornerPlace[corner],
        tones[tone],
        className,
      )}
      style={{ width: size, height: size, opacity: strength }}
    >
      <svg viewBox="0 0 300 300" className="size-full">
        <defs>
          <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} stitchTiles="stitch" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.25" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
          <filter id={`${id}-resist`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed={seed + 1} result="wobble" />
            <feDisplacementMap in="SourceGraphic" in2="wobble" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        {/* Teinte et grain : la couleur, puis le sable qui la mange. */}
        <rect width="300" height="300" fill="currentColor" opacity="0.07" />
        <rect width="300" height="300" fill="currentColor" opacity="0.2" filter={`url(#${id}-grain)`} />
        <g
          filter={`url(#${id}-resist)`}
          fill="none"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="9 3.5"
          opacity="0.55"
        >
          {motifs.map((m, i) => (
            <use
              key={i}
              href={`#${id}-m-${m.motif}`}
              transform={`translate(${m.x} ${m.y}) rotate(${m.rotate}) scale(${m.scale})`}
            />
          ))}
        </g>
        <defs>
          {[...new Set(motifs.map((m) => m.motif))].map((motif) => (
            <g key={motif} id={`${id}-m-${motif}`}>
              {ndopMotifs[motif].node}
            </g>
          ))}
        </defs>
      </svg>
    </span>
  );
}

/* ---- Jonction entre sections ----------------------------------------------------------- */

/**
 * Entre deux sections (horizontale) ou deux chiffres (verticale, comme les liaisons
 * ondulées de uizze). Un fil cousu, un motif au milieu, qui s'efface aux deux bouts.
 */
export function NdopJunction({
  orientation = "horizontal",
  motif = "losange",
  tone = "muted",
  className,
}: {
  orientation?: "horizontal" | "vertical";
  motif?: NdopMotif;
  tone?: Tone;
  className?: string;
}) {
  const vertical = orientation === "vertical";
  const fade = `ndop-fade-${orientation}-${motif}`;
  return (
    <div
      aria-hidden="true"
      data-slot="ndop-junction"
      className={cn(
        "pointer-events-none relative flex items-center justify-center select-none",
        vertical ? "h-20 flex-col" : "w-full max-w-xs",
        tones[tone],
        className,
      )}
    >
      <svg
        viewBox={vertical ? "0 0 20 80" : "0 0 120 20"}
        className={vertical ? "h-full w-5 overflow-visible" : "h-5 w-full overflow-visible"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={STITCH}
      >
        <defs>
          <linearGradient id={fade} x1="0" y1="0" x2={vertical ? "0" : "1"} y2={vertical ? "1" : "0"}>
            <stop offset="0" stopColor="currentColor" stopOpacity="0" />
            <stop offset="0.3" stopColor="currentColor" stopOpacity="0.9" />
            <stop offset="0.7" stopColor="currentColor" stopOpacity="0.9" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {vertical ? (
          <path d="M10 2C3 12 17 18 10 28M10 52C3 62 17 68 10 78" stroke={`url(#${fade})`} />
        ) : (
          <path d="M2 10C14 5 26 15 40 10M80 10C94 5 106 15 118 10" stroke={`url(#${fade})`} />
        )}
      </svg>
      <NdopMotifGlyph
        motif={motif}
        className={cn("absolute size-6 opacity-70", vertical ? "rotate-0" : "rotate-90")}
        stitched
      />
    </div>
  );
}

/* ---- Marques cousues ---------------------------------------------------------------------- */

const arrows = {
  /** Courbe douce, de haut en bas à droite. */
  curve: { viewBox: "0 0 80 64", d: "M6 6C10 34 30 52 66 54", head: "M56 46L67 54L55 61" },
  /** Boucle, comme une annotation à la main. */
  loop: {
    viewBox: "0 0 80 64",
    d: "M6 52C14 18 46 6 44 26C42 42 22 36 30 24C38 12 58 16 70 34",
    head: "M62 30L71 35L66 45",
  },
  /** Pointe vers le bas, pour désigner un contrôle sous un texte. */
  down: { viewBox: "0 0 40 80", d: "M20 4C10 26 30 44 20 70", head: "M12 62L20 72L28 62" },
} as const;

/** Une flèche cousue. Le parent la place (absolute) ; elle ne capte aucun clic. */
export function NdopArrow({
  variant = "curve",
  tone = "decor",
  className,
}: {
  variant?: keyof typeof arrows;
  tone?: Tone;
  className?: string;
}) {
  const a = arrows[variant];
  return (
    <svg
      aria-hidden="true"
      data-slot="ndop-arrow"
      viewBox={a.viewBox}
      className={cn("pointer-events-none overflow-visible select-none", tones[tone], className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={a.d} strokeDasharray={STITCH} />
      <path d={a.head} />
    </svg>
  );
}

/** Un cercle cousu autour d'un mot ou d'un chiffre, un peu de travers comme à la main. */
export function NdopEncircle({
  children,
  tone = "decor",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-block px-[0.35em]", className)}>
      <svg
        aria-hidden="true"
        data-slot="ndop-encircle"
        viewBox="0 0 120 52"
        preserveAspectRatio="none"
        className={cn(
          "pointer-events-none absolute -inset-x-[0.2em] -inset-y-[0.3em] h-[calc(100%+0.6em)] w-[calc(100%+0.4em)] -rotate-2 overflow-visible",
          tones[tone],
        )}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={STITCH}
        vectorEffect="non-scaling-stroke"
      >
        <path
          d="M70 4C104 4 118 14 116 27C114 43 86 49 56 48C24 47 4 39 5 25C6 12 30 4 58 5C66 5 74 7 80 9"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

/** Dents de crocodile sous un mot : le motif de bordure du ndop, en souligné. */
export function NdopUnderline({
  children,
  tone = "gold",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-block", className)}>
      <span className="relative">{children}</span>
      <svg
        aria-hidden="true"
        data-slot="ndop-underline"
        viewBox="0 0 120 10"
        preserveAspectRatio="none"
        className={cn(
          "pointer-events-none absolute inset-x-0 -bottom-[0.16em] h-[0.24em] w-full overflow-visible",
          tones[tone],
        )}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M1 8L7 2L13 8L19 2L25 8L31 2L37 8L43 2L49 8L55 2L61 8L67 2L73 8L79 2L85 8L91 2L97 8L103 2L109 8L115 2L119 6"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

/** Un motif seul, pâle et légèrement tourné, posé près d'un titre ou dans une marge. */
export function NdopStamp({
  motif = "roue",
  tone = "decor",
  className,
}: {
  motif?: NdopMotif;
  tone?: Tone;
  className?: string;
}) {
  return (
    <NdopMotifGlyph
      motif={motif}
      stitched
      className={cn("pointer-events-none size-7 -rotate-6 opacity-50 select-none", tones[tone], className)}
    />
  );
}
