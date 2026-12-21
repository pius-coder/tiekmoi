"use client";

import * as React from "react";
import { Tabs } from "@base-ui/react/tabs";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

type Option<T extends string> = { value: T; label: React.ReactNode; "aria-label"?: string };

/**
 * Contrôle segmenté iOS. La pastille glisse avec la courbe ressort (400 ms, valeur
 * better-motion pour un indicateur d'onglet) ; si l'on appuie sur le segment actif, elle se
 * resserre légèrement, comme sur iPhone. HIG : 2 à 5 segments, des noms, jamais pour
 * naviguer entre des sections de l'app (c'est le rôle de la barre d'onglets).
 */
export function Segmented<T extends string>({
  options,
  value,
  defaultValue,
  onValueChange,
  className,
  size = "md",
  "aria-label": ariaLabel,
}: {
  options: Option<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  className?: string;
  size?: "sm" | "md";
  "aria-label": string;
}) {
  /* Pas d'animation au premier affichage : la pastille ne glisse qu'après un geste
     (better-motion : initial={false}). */
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <Tabs.Root
      value={value}
      defaultValue={defaultValue ?? options[0]?.value}
      onValueChange={(next) => {
        haptic("selection");
        onValueChange?.(next as T);
      }}
      className={className}
    >
      <Tabs.List
        aria-label={ariaLabel}
        className={cn(
          "group/segmented relative isolate grid auto-cols-fr grid-flow-col rounded-full bg-bg-fill p-[3px]",
          size === "md" ? "h-10" : "h-9",
        )}
      >
        {options.map((option) => (
          <Tabs.Tab
            key={option.value}
            value={option.value}
            aria-label={option["aria-label"]}
            className={cn(
              "relative z-10 flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 select-none",
              "font-medium text-text-primary transition-opacity duration-150",
              "data-active:font-semibold [&_svg]:size-[1.1em]",
              "not-data-active:pressed:opacity-55",
              size === "md" ? "text-subhead" : "text-footnote",
            )}
          >
            <span className="truncate">{option.label}</span>
          </Tabs.Tab>
        ))}
        <Tabs.Indicator
          className={cn(
            "absolute top-[3px] left-0 z-0 h-[calc(100%-6px)] w-(--active-tab-width) translate-x-(--active-tab-left)",
            "rounded-full bg-bg-control",
            "shadow-[0_0_0_0.5px_oklch(0_0_0/0.04),0_3px_8px_oklch(0_0_0/0.12),0_3px_1px_oklch(0_0_0/0.04)]",
            ready && "transition-[translate,width,scale] duration-400 ease-spring",
            "group-has-[[data-active]:active]/segmented:scale-[0.95]",
          )}
        />
      </Tabs.List>
    </Tabs.Root>
  );
}
