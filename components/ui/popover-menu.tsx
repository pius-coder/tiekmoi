"use client";

import * as React from "react";
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/*
 * Menus aux proportions d'iOS 26/27 : flou givré (pas de Liquid Glass), rayon 26, lignes de
 * 48 px, icône en tête de ligne, groupes séparés par une bande et non par un trait. Entrée depuis le déclencheur (transform-origin) : échelle 0,97
 * en 200 ms ; sortie plus courte, 150 ms (better-motion).
 */

const popupClass = cn(
  "min-w-60 overflow-hidden rounded-xl p-1.5 squircle material-thick shadow-raised outline-none",
  "origin-(--transform-origin) max-h-(--available-height) overflow-y-auto overscroll-contain",
  "transition-[opacity,scale] duration-200 ease-spring",
  "data-starting-style:scale-[0.97] data-starting-style:opacity-0",
  "data-ending-style:scale-[0.99] data-ending-style:opacity-0 data-ending-style:duration-150",
);

const itemClass = cn(
  "group/menu-item relative flex min-h-12 cursor-pointer items-center gap-3 rounded-[20px] px-3.5 text-body text-text-primary outline-none select-none",
  "data-highlighted:bg-bg-fill data-disabled:cursor-default data-disabled:opacity-40",
  "[&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-text-secondary",
);

/* ---- Menu (bouton « … ») ----------------------------------------------------- */

export const Menu = MenuPrimitive.Root;
export const MenuTrigger = MenuPrimitive.Trigger;

export function MenuContent({
  className,
  align = "end",
  sideOffset = 8,
  children,
  ...props
}: MenuPrimitive.Popup.Props & Pick<MenuPrimitive.Positioner.Props, "align" | "side" | "sideOffset">) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner align={align} sideOffset={sideOffset} className="z-50 outline-none">
        <MenuPrimitive.Popup className={cn(popupClass, className)} {...props}>
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

export function MenuItem({
  className,
  icon,
  destructive,
  children,
  onClick,
  ...props
}: MenuPrimitive.Item.Props & { icon?: React.ReactNode; destructive?: boolean }) {
  return (
    <MenuPrimitive.Item
      className={cn(itemClass, destructive && "text-danger-text [&_svg]:text-danger-text", className)}
      onClick={(event) => {
        haptic("selection");
        onClick?.(event);
      }}
      {...props}
    >
      {icon}
      <span className="flex-1 truncate">{children}</span>
    </MenuPrimitive.Item>
  );
}

export function MenuGroupSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      className={cn("-mx-1.5 my-1.5 h-2 bg-[color-mix(in_oklab,var(--color-bg-fill)_70%,transparent)]", className)}
      {...props}
    />
  );
}

/* ---- Menu contextuel (appui long « Haptic Touch », clic droit) ---------------- */

export function ContextMenu({ onOpenChange, ...props }: ContextMenuPrimitive.Root.Props) {
  return (
    <ContextMenuPrimitive.Root
      onOpenChange={(open, details) => {
        if (open) haptic("medium");
        onOpenChange?.(open, details);
      }}
      {...props}
    />
  );
}

/** La cible se resserre pendant l'appui, puis le menu s'ouvre avec un impact haptique. */
export function ContextMenuTrigger({ className, ...props }: ContextMenuPrimitive.Trigger.Props) {
  return (
    <ContextMenuPrimitive.Trigger
      className={cn(
        "block touch-manipulation transition-[scale] duration-150 ease-out select-none",
        "motion-safe:active:scale-[0.97] motion-safe:active:duration-500",
        "data-popup-open:scale-[1.02] data-popup-open:duration-250",
        className,
      )}
      {...props}
    />
  );
}

export function ContextMenuContent({ className, children, ...props }: ContextMenuPrimitive.Popup.Props) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner className="z-50 outline-none">
        <ContextMenuPrimitive.Popup className={cn(popupClass, className)} {...props}>
          {children}
        </ContextMenuPrimitive.Popup>
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  );
}

export function ContextMenuItem({
  className,
  icon,
  destructive,
  children,
  ...props
}: ContextMenuPrimitive.Item.Props & { icon?: React.ReactNode; destructive?: boolean }) {
  return (
    <ContextMenuPrimitive.Item
      className={cn(itemClass, destructive && "text-danger-text [&_svg]:text-danger-text", className)}
      {...props}
    >
      {icon}
      <span className="flex-1 truncate">{children}</span>
    </ContextMenuPrimitive.Item>
  );
}

export function ContextMenuGroupSeparator({ className, ...props }: ContextMenuPrimitive.Separator.Props) {
  return (
    <ContextMenuPrimitive.Separator
      className={cn("-mx-1.5 my-1.5 h-2 bg-[color-mix(in_oklab,var(--color-bg-fill)_70%,transparent)]", className)}
      {...props}
    />
  );
}

/* ---- Sélecteur (bouton menu contextuel iOS) ------------------------------------ */

export function Select<T extends string>({
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Choisir",
  className,
  "aria-label": ariaLabel,
}: {
  items: { value: T; label: string }[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <SelectPrimitive.Root
      items={items}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        haptic("selection");
        onValueChange?.(next as T);
      }}
    >
      <SelectPrimitive.Trigger
        aria-label={ariaLabel}
        className={cn(
          "group/select inline-flex min-h-12 cursor-pointer items-center gap-1.5 rounded-full ps-4.5 pe-3 text-body",
          "bg-bg-sunken text-text-primary shadow-[inset_0_0_0_1px_var(--color-border-default)]",
          "transition-[scale,background-color] duration-150 ease-out pressed:scale-[0.98] data-popup-open:bg-bg-fill",
          className,
        )}
      >
        <SelectPrimitive.Value
          className="flex-1 truncate text-start data-placeholder:text-text-tertiary"
          placeholder={placeholder}
        />
        <SelectPrimitive.Icon className="text-text-tertiary transition-[rotate] duration-200 ease-spring group-data-popup-open/select:rotate-180">
          <AltArrowDownIcon className="size-[18px] [--solar-stroke-width:2]" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner sideOffset={8} alignItemWithTrigger={false} className="z-50 outline-none">
          <SelectPrimitive.Popup className={cn(popupClass, "min-w-(--anchor-width)")}>
            <SelectPrimitive.List>
              {items.map((item) => (
                <SelectPrimitive.Item key={item.value} value={item.value} className={cn(itemClass, "ps-2")}>
                  <span className="grid size-5 place-items-center">
                    <SelectPrimitive.ItemIndicator>
                      <CheckIcon className="size-[18px] text-accent-text! [--solar-stroke-width:2.25]" />
                    </SelectPrimitive.ItemIndicator>
                  </span>
                  <SelectPrimitive.ItemText className="flex-1 truncate">{item.label}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
