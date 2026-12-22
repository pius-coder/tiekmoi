import { create } from "qrcode";
import { cn } from "@/lib/utils";

/** Un vrai QR code, dessiné côté serveur en SVG : modules ronds, repères aux coins doux. */
export function QrMini({ url, className }: { url: string; className?: string }) {
  const { modules } = create(url, { errorCorrectionLevel: "M" });
  const size = modules.size;
  const eye = (x: number, y: number) => (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
  let d = "";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (modules.get(y, x) && !eye(x, y)) d += `M${x + 0.06} ${y + 0.5}a.44 .44 0 1 0 .88 0a.44 .44 0 1 0-.88 0`;
    }
  }
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="QR code de la page"
      className={cn("aspect-square", className)}
    >
      <path d={d} fill="currentColor" />
      {[
        [0, 0],
        [size - 7, 0],
        [0, size - 7],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <rect x="0.5" y="0.5" width="6" height="6" rx="1.9" fill="none" stroke="currentColor" />
          <rect x="2" y="2" width="3" height="3" rx="1" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
