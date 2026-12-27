"use client";

import * as React from "react";
import { PhoneLens } from "@/components/ui/chrome";
import { cn } from "@/lib/utils";

/*
 * Une Dynamic Island vivante pour le téléphone de la vitrine : elle s'ouvre sur une
 * notification d'exemple pendant 4 s, se referme 2,6 s, passe à la suivante. Arrêtée si
 * l'utilisateur réduit les animations ou si l'onglet est caché.
 */

export interface IslandNote {
  icon: React.ReactNode;
  tone: string;
  title: string;
  text: string;
}

const subscribeMotion = (onChange: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function useReducedMotion() {
  return React.useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
}

export function LiveIsland({ notes }: { notes: readonly IslandNote[] }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (reduced || notes.length === 0) return;
    let step = 0;
    let timer = 0;
    const run = () => {
      if (document.hidden) {
        timer = window.setTimeout(run, 1000);
        return;
      }
      const opening = step % 2 === 0;
      setOpen(opening ? Math.floor(step / 2) % notes.length : null);
      step += 1;
      timer = window.setTimeout(run, opening ? 4000 : 2600);
    };
    timer = window.setTimeout(run, 1600);
    return () => window.clearTimeout(timer);
  }, [reduced, notes.length]);

  const note = open === null ? null : notes[open];

  return (
    <span
      aria-hidden="true"
      data-open={note ? "true" : "false"}
      className={cn(
        "absolute top-[2.7cqw] left-1/2 z-50 flex h-[8.6cqw] w-[29cqw] -translate-x-1/2 items-center overflow-hidden rounded-[4.3cqw] bg-black text-white",
        "transition-[width,height,border-radius] duration-[560ms] ease-spring",
        "data-[open=true]:h-[19cqw] data-[open=true]:w-[86cqw] data-[open=true]:rounded-[6.4cqw]",
      )}
    >
      <span
        className={cn(
          "flex min-w-[80cqw] items-center gap-[2.8cqw] ps-[3.6cqw] pe-[4cqw] transition-[opacity,filter] duration-300",
          note ? "opacity-100 blur-0 delay-150" : "opacity-0 blur-[2px]",
        )}
      >
        {note ? (
          <>
            <span
              className={cn(
                "grid size-[10.5cqw] shrink-0 place-items-center rounded-[2.8cqw] [&_svg]:size-[6cqw]",
                note.tone,
              )}
            >
              {note.icon}
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-[0.4cqw]">
              <span className="flex items-baseline justify-between gap-2">
                <span className="truncate text-[3.5cqw] font-semibold">{note.title}</span>
                <span className="shrink-0 text-[2.9cqw] text-white/55">maintenant</span>
              </span>
              <span className="line-clamp-2 text-[3.3cqw] leading-[1.25] text-white/75">{note.text}</span>
            </span>
          </>
        ) : null}
      </span>
      <span
        className={cn(
          "absolute top-1/2 right-[2.6cqw] -translate-y-1/2 transition-opacity duration-200",
          note && "opacity-0",
        )}
      >
        <PhoneLens />
      </span>
    </span>
  );
}
