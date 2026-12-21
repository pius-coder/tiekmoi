import { cn } from "@/lib/utils";

/**
 * Indicateur d'activité iOS : huit rayons dont l'opacité décroît, qui tournent par pas.
 * Mouvement continu, donc courbe linéaire (better-motion). Il reste actif en mouvement
 * réduit : un indicateur de chargement est une information, pas une décoration.
 */
export function Spinner({
  className,
  label = "Chargement",
  ...props
}: React.ComponentProps<"span"> & { label?: string }) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn("relative inline-block size-[1.1em] shrink-0 animate-spinner", className)}
      {...props}
    >
      {Array.from({ length: 8 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute top-0 left-[calc(50%-0.065em)] h-[0.3em] w-[0.13em] origin-[50%_0.55em] rounded-full bg-current"
          /* La tête tourne dans le sens horaire ; la traînée s'estompe derrière elle. */
          style={{ rotate: `${i * 45}deg`, opacity: 1 - ((8 - i) % 8) * 0.11 }}
        />
      ))}
    </span>
  );
}
