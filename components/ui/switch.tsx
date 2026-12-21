"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/**
 * Interrupteur iOS : 51 × 31, pastille de 27. Pendant l'appui la pastille s'étire vers le
 * centre (comme sur iPhone) ; au relâchement elle glisse avec la courbe ressort et un
 * retour haptique « selection » confirme la bascule. Couleur « on » : l'accent Ndop.
 * HIG : un interrupteur vit dans une ligne de liste ; ailleurs, préférer un bouton.
 */
export function Switch({ className, onCheckedChange, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "group/switch relative inline-flex h-[31px] w-[51px] shrink-0 cursor-pointer items-center rounded-full p-[2px]",
        "bg-bg-fill-strong shadow-[inset_0_0_0_1px_var(--color-border-separator)]",
        "transition-[background-color,box-shadow] duration-250 ease-out",
        "data-checked:bg-accent-solid data-checked:shadow-none",
        "data-disabled:cursor-default data-disabled:opacity-40",
        /* zone tactile de 44 px de haut */
        "after:absolute after:-inset-x-1 after:-inset-y-1.5",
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
          "block h-[27px] w-[27px] rounded-full bg-white shadow-(--shadow-thumb)",
          "transition-[translate,width] duration-300 ease-spring",
          "data-checked:translate-x-[20px]",
          "group-active/switch:w-[33px] group-active/switch:data-checked:translate-x-[14px]",
          "group-data-disabled/switch:group-active/switch:w-[27px] group-data-disabled/switch:group-active/switch:data-checked:translate-x-[20px]",
        )}
      />
    </SwitchPrimitive.Root>
  );
}
