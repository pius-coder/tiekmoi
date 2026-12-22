import { mulberry32 } from "@/components/ui/ndop";
import { cn } from "@/lib/utils";

/*
 * Un QR code décoratif : trois repères d'angle et des modules tirés au sort (graine fixe,
 * donc le même dessin au serveur et au client). Il ne se scanne pas : on ne l'annonce
 * jamais comme « scannez-moi ».
 */

const SIZE = 25;

/** Un seul tracé pour tous les modules : « M3 4h0 », un point à bout rond (bien plus léger qu'un rect chacun). */
function modules(seed: number) {
  const rand = mulberry32(seed);
  let d = "";
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x >= SIZE - 8 && y < 8) || (x < 8 && y >= SIZE - 8);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (inFinder(x, y)) continue;
      const timing = (x === 6 || y === 6) && (x + y) % 2 === 0;
      if (timing || rand() > 0.54) d += `M${x} ${y}h0`;
    }
  }
  return d;
}

function Finder({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0.5" y="0.5" width="6" height="6" rx="1.6" fill="none" stroke="currentColor" />
      <rect x="2" y="2" width="3" height="3" rx="0.8" fill="currentColor" />
    </g>
  );
}

export function QrGlyph({ seed = 7, className }: { seed?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className={cn("block", className)}
      shapeRendering="geometricPrecision"
    >
      <Finder x={0} y={0} />
      <Finder x={SIZE - 7} y={0} />
      <Finder x={0} y={SIZE - 7} />
      <path
        d={modules(seed)}
        transform="translate(.5 .5)"
        fill="none"
        stroke="currentColor"
        strokeWidth=".88"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Le QR et son faisceau de lecture qui balaie de haut en bas. */
export function QrScan({
  seed,
  className,
  loop = "always",
}: {
  seed?: number;
  className?: string;
  loop?: "always" | "in-view";
}) {
  return (
    <span className={cn("relative block overflow-hidden", className)}>
      <QrGlyph seed={seed} className="size-full" />
      <span
        aria-hidden="true"
        className={cn("absolute inset-x-0 -top-[12%] h-full animate-scan", loop === "in-view" && "iv-loop")}
      >
        <span className="block h-[12%] bg-[linear-gradient(180deg,transparent,color-mix(in_oklab,var(--color-accent-solid)_38%,transparent)_70%,var(--color-accent-solid)_96%,transparent)]" />
      </span>
    </span>
  );
}
