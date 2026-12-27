import { create } from "qrcode";
import { cn } from "@/lib/utils";

/**
 * Un vrai QR code en SVG : modules ronds, repères aux coins doux. Chaque module est un trait
 * de longueur nulle à bout rond (« M10 0h0 ») : dix fois moins d'octets que des cercles
 * tracés, ce qui compte quand la page part en 3G.
 */
export function QrMini({ url, className }: { url: string; className?: string }) {
  const { modules } = create(url, { errorCorrectionLevel: "M" });
  const size = modules.size;
  const eye = (x: number, y: number) => (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
  let d = "";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (modules.get(y, x) && !eye(x, y)) d += `M${x} ${y}h0`;
    }
  }
  return (
    <svg
      viewBox={`-.5 -.5 ${size} ${size}`}
      role="img"
      aria-label="QR code de la page"
      fill="none"
      stroke="currentColor"
      className={cn("aspect-square", className)}
    >
      <path d={d} strokeWidth=".88" strokeLinecap="round" />
      {[
        [0, 0],
        [size - 7, 0],
        [0, size - 7],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <rect width="6" height="6" rx="1.9" />
          <rect x="1.5" y="1.5" width="3" height="3" rx="1" fill="currentColor" stroke="none" />
        </g>
      ))}
    </svg>
  );
}
