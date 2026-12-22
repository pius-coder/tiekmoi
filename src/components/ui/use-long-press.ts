"use client";

import * as React from "react";
import { haptic } from "@/lib/haptics";

type Options = {
  /** Durée d'appui avant déclenchement, en ms. iOS « Haptic Touch » ≈ 450–500 ms. */
  delay?: number;
  /** Déplacement toléré pendant l'appui, en px, avant d'annuler (l'utilisateur fait défiler). */
  moveTolerance?: number;
};

/**
 * Appui long façon iOS : pendant l'appui, `holding` passe à vrai (le composant se resserre
 * doucement), puis à l'échéance un impact haptique et `onLongPress`. Le clic qui suit est
 * absorbé, le menu contextuel natif est bloqué, et le clavier a son équivalent
 * (touche Menu ou Maj+F10), car un geste n'est jamais le seul chemin (WCAG 2.5.1).
 */
export function useLongPress<T extends HTMLElement = HTMLElement>(
  onLongPress: (event: React.SyntheticEvent<T>) => void,
  { delay = 480, moveTolerance = 10 }: Options = {},
) {
  const [holding, setHolding] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);
  const origin = React.useRef<{ x: number; y: number } | null>(null);
  const fired = React.useRef(false);
  const callback = React.useRef(onLongPress);
  React.useEffect(() => {
    callback.current = onLongPress;
  }, [onLongPress]);

  const cancel = React.useCallback(() => {
    window.clearTimeout(timer.current);
    origin.current = null;
    setHolding(false);
  }, []);

  React.useEffect(() => cancel, [cancel]);

  const handlers = {
    onPointerDown(event: React.PointerEvent<T>) {
      if (event.button !== 0) return;
      fired.current = false;
      origin.current = { x: event.clientX, y: event.clientY };
      setHolding(true);
      event.persist?.();
      timer.current = window.setTimeout(() => {
        fired.current = true;
        setHolding(false);
        haptic("medium");
        callback.current(event);
      }, delay);
    },
    onPointerMove(event: React.PointerEvent<T>) {
      if (!origin.current) return;
      const dx = event.clientX - origin.current.x;
      const dy = event.clientY - origin.current.y;
      if (Math.hypot(dx, dy) > moveTolerance) cancel();
    },
    onPointerUp: cancel,
    onPointerCancel: cancel,
    onPointerLeave: cancel,
    onContextMenu(event: React.MouseEvent<T>) {
      event.preventDefault();
    },
    onClickCapture(event: React.MouseEvent<T>) {
      if (fired.current) {
        event.preventDefault();
        event.stopPropagation();
        fired.current = false;
      }
    },
    onKeyDown(event: React.KeyboardEvent<T>) {
      if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {
        event.preventDefault();
        callback.current(event);
      }
    },
  };

  return { holding, handlers };
}
