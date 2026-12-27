"use client";

import * as React from "react";

/*
 * Le mot qui change dans le titre : « entreprise », « boutique », « maquis »… Le HTML
 * servi contient le premier mot seul (le titre lu par Google reste « La page de votre
 * entreprise »). Le mot sortant glisse vers le haut en se floutant pendant que le suivant
 * monte : les deux sont empilés dans la même cellule de grille, la largeur suit le mot
 * affiché. Arrêté si l'utilisateur réduit les animations ou si l'onglet est caché.
 */

const subscribeMotion = (onChange: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function RotatingWord({ words, interval = 2600 }: { words: readonly string[]; interval?: number }) {
  const [{ index, previous }, setState] = React.useState<{ index: number; previous: number | null }>({
    index: 0,
    previous: null,
  });
  const reduced = React.useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );

  React.useEffect(() => {
    if (reduced || words.length < 2) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setState((current) => ({ previous: current.index, index: (current.index + 1) % words.length }));
    }, interval);
    return () => window.clearInterval(timer);
  }, [reduced, words.length, interval]);

  return (
    <span className="inline-grid align-bottom [&>*]:col-start-1 [&>*]:row-start-1">
      {previous !== null && previous !== index ? (
        <span
          key={`out-${previous}-${index}`}
          aria-hidden="true"
          className="animate-word-out whitespace-nowrap"
          onAnimationEnd={() => setState((current) => ({ ...current, previous: null }))}
        >
          {words[previous]}
        </span>
      ) : null}
      <span
        key={`in-${index}`}
        className={index === 0 && previous === null ? "whitespace-nowrap" : "animate-word-in whitespace-nowrap"}
      >
        {words[index]}
      </span>
    </span>
  );
}
