"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/**
 * Case à cocher ronde, à la manière de Rappels sur iPhone : le disque se remplit d'indigo
 * et la coche se trace (stroke-dashoffset) au lieu d'apparaître d'un coup.
 * Le disque visible fait 22 px ; la zone tactile, 44 px.
 */
export function Checkbox({ className, onCheckedChange, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "group/checkbox relative inline-grid size-[22px] shrink-0 cursor-pointer place-items-center rounded-full",
        "shadow-[inset_0_0_0_1.5px_var(--color-border-strong)] transition-[background-color,box-shadow,scale] duration-200 ease-out",
        "pressed:scale-90",
        "data-checked:bg-accent-solid data-checked:shadow-none",
        "data-indeterminate:bg-accent-solid data-indeterminate:shadow-none",
        "data-disabled:cursor-default data-disabled:opacity-40",
        "after:absolute after:top-1/2 after:left-1/2 after:size-11 after:-translate-1/2",
        className,
      )}
      onCheckedChange={(checked, details) => {
        haptic("selection");
        onCheckedChange?.(checked, details);
      }}
      {...props}
    >
      <CheckboxPrimitive.Indicator keepMounted className="pointer-events-none size-[14px] text-text-on-accent">
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" className="size-full">
          <path
            d="M3 7.4 5.8 10 11 4.2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            className={cn(
              "[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-250 ease-spring",
              "group-data-checked/checkbox:[stroke-dashoffset:0]",
              "group-data-indeterminate/checkbox:hidden",
            )}
          />
          <path
            d="M3.5 7h7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="hidden group-data-indeterminate/checkbox:block"
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
