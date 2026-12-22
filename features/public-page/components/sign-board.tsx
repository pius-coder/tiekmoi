import { cn } from "@/lib/utils";
import "./sign-board.css";

/**
 * L'enseigne et ses deux ficelles, sans état : « Ouvert » sur la page d'un commerce, le code
 * sur une page d'erreur. `--drop` règle la longueur des ficelles.
 */
export function SignBoard({
  children,
  className,
  boardClassName,
  stringClassName = "stroke-white/80",
}: {
  children: React.ReactNode;
  className?: string;
  boardClassName?: string;
  /** Couleur des ficelles : claire sur une photo, `stroke-decor-strong` sur une surface. */
  stringClassName?: string;
}) {
  return (
    <div className={cn("tm-swing relative w-max pt-(--drop,22px)", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 22"
        preserveAspectRatio="none"
        className="absolute inset-x-6 top-0 h-[calc(var(--drop,22px)+1px)] w-[calc(100%-3rem)]"
      >
        <path
          d="M50 0 3 22M50 0 97 22"
          fill="none"
          vectorEffect="non-scaling-stroke"
          className={stringClassName}
          strokeWidth="1.5"
        />
      </svg>
      <div
        className={cn(
          "flex flex-col rounded-[13px] bg-bg-surface py-2 ps-3.5 pe-4 shadow-[0_1px_0_oklch(1_0_0/0.5)_inset,0_8px_18px_-6px_oklch(0_0_0/0.5)]",
          boardClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
