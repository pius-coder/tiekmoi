"use client";

import * as React from "react";

/*
 * Pose data-inview="true" sur le bloc la première fois qu'il entre à l'écran. Les pièces
 * animées qu'il contient (.iv-pop, .iv-draw, .iv-bar, .iv-loop) restent en pause jusque-là :
 * l'illustration commence quand on la regarde, pas avant. Aucun état React, aucun rendu en
 * plus : l'attribut est posé directement sur le nœud.
 */
export function InView({
  as: Tag = "div",
  threshold = 0.35,
  ...props
}: React.HTMLAttributes<HTMLElement> & { as?: "div" | "li" | "section" | "figure"; threshold?: number }) {
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      node.dataset.inview = "true";
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          node.dataset.inview = "true";
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return <Tag ref={ref as React.Ref<never>} {...props} />;
}
