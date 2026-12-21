"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/**
 * Interrupteur aux proportions d'iOS 26/27 : piste de 64 × 28, pastille en capsule de
 * 38 × 24. Pendant l'appui la pastille grossit et se soulève (sans le verre d'iOS) ; au
 * relâchement elle glisse avec la courbe ressort et un retour haptique « selection »
 * confirme la bascule. Couleur « on » : l'accent Ndop.
 * HIG : un interrupteur vit dans une ligne de liste ; ailleurs, préférer un bouton.
 */
export function Switch({ className, onCheckedChange, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "group/switch relative inline-flex h-7 w-16 shrink-0 cursor-pointer items-center rounded-full p-[2px]",
        "bg-bg-fill-strong shadow-[inset_0_0_0_1px_var(--color-border-separator)]",
        "transition-[background-color,box-shadow] duration-250 ease-out",
        "data-checked:bg-accent-solid data-checked:shadow-none",
        "data-disabled:cursor-default data-disabled:opacity-40",
        /* zone tactile de 44 px de haut */
        "after:absolute after:-inset-x-1 after:-inset-y-2",
        className,
      )}
      onCheckedChange={(checked, details) => {
        haptic("selection");
        onCheckedChange?.(checked, details);
      }}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "block h-6 w-[38px] rounded-full bg-white shadow-(--shadow-thumb)",
          "transition-[translate,scale,box-shadow] duration-300 ease-spring",
          "data-checked:translate-x-[22px]",
          "group-active/switch:scale-[1.14] group-active/switch:shadow-[0_0_0_0.5px_oklch(0_0_0/0.05),0_6px_16px_oklch(0_0_0/0.2)]",
          "group-data-disabled/switch:group-active/switch:scale-100",
        )}
      />
    </SwitchPrimitive.Root>
  );
}
