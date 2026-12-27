"use client";

import * as React from "react";
import { Drawer } from "@base-ui/react/drawer";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { CloseIcon } from "@solar-icons/react/linear/close";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/*
 * Feuilles (sheets) iOS, sur le Drawer de Base UI : glisser pour fermer, crans (detents)
 * moyen et grand, poignée, et l'effet « pile de cartes » : la page recule et s'arrondit
 * derrière la feuille (SheetStage). Courbe des feuilles iOS, 450 ms ; la fermeture par
 * glissement suit l'élan du doigt (--drawer-swipe-strength).
 *
 * Mobile : la feuille flotte à 8 px des bords, coins de 34 px. Tablette et ordinateur :
 * une feuille centrée de 34 rem, comme une « form sheet » d'iPad.
 */

/** À placer une fois autour de l'application : active le recul de la page. */
export function SheetStage({ children }: { children: React.ReactNode }) {
  return (
    <Drawer.Provider>
      <Drawer.IndentBackground className="fixed inset-0 -z-10 bg-black" />
      <Drawer.Indent
        className={cn(
          "relative min-h-dvh origin-[center_top] bg-bg-page",
          "[--indent-progress:calc(1-var(--drawer-swipe-progress,0))]",
          "transition-[scale,translate,border-radius] duration-400 ease-sheet",
          "data-active:motion-safe:scale-[calc(1-0.06*var(--indent-progress))]",
          "data-active:motion-safe:translate-y-[calc(env(safe-area-inset-top)+0.75rem*var(--indent-progress))]",
          "data-active:overflow-hidden data-active:rounded-t-[calc(14px*var(--indent-progress))]",
        )}
      >
        {children}
      </Drawer.Indent>
    </Drawer.Provider>
  );
}

export const Sheet = Drawer.Root;
export const SheetTrigger = Drawer.Trigger;
export const SheetClose = Drawer.Close;

/** Crans iOS : moyen (≈ la moitié de l'écran) et grand. */
export const sheetDetents = { medium: 0.52, large: 1 } as const;

export function SheetContent({
  className,
  children,
  grabber = true,
  ...props
}: Drawer.Popup.Props & { grabber?: boolean }) {
  return (
    <Drawer.Portal>
      <Drawer.Backdrop
        className={cn(
          "fixed inset-0 z-40 bg-(--color-scrim)",
          "opacity-[calc(1-var(--drawer-swipe-progress,0))] transition-opacity duration-450 ease-sheet",
          "data-starting-style:opacity-0 data-ending-style:opacity-0 data-swiping:duration-0",
          "data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)]",
        )}
      />
      <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:items-center md:p-6">
        <Drawer.Popup
          className={cn(
            "relative flex max-h-[calc(100dvh-3.5rem)] w-full flex-col overflow-hidden rounded-[2.375rem] bg-bg-raised shadow-raised outline-none squircle md:max-w-[34rem]",
            "[transform:translateY(calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)))]",
            "transition-transform duration-450 ease-sheet data-swiping:duration-0 data-swiping:select-none",
            "data-starting-style:[transform:translateY(calc(100%+1rem))] data-ending-style:[transform:translateY(calc(100%+1rem))]",
            "data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)]",
            "md:data-starting-style:[transform:translateY(1.5rem)_scale(0.98)] md:data-starting-style:opacity-0",
            "md:data-ending-style:[transform:translateY(0.75rem)_scale(0.99)] md:data-ending-style:opacity-0 md:transition-[transform,opacity]",
            className,
          )}
          {...props}
        >
          {grabber ? (
            <div aria-hidden="true" className="flex h-5 shrink-0 cursor-grab items-end justify-center md:hidden">
              <span className="h-[5px] w-9 rounded-full bg-border-default opacity-70" />
            </div>
          ) : null}
          <Drawer.Content className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
            {children}
          </Drawer.Content>
        </Drawer.Popup>
      </Drawer.Viewport>
    </Drawer.Portal>
  );
}

/**
 * Barre d'en-tête d'iOS 26/27 : fermer (croix) à gauche, titre au centre, valider (coche) à droite,
 * en boutons ronds de 44 px. Annuler reste à gauche et Valider à droite (HIG).
 */
export function SheetHeader({
  title,
  description,
  leading,
  trailing,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="sticky top-0 z-10 grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 pt-1 pb-3 material-thick">
      <div className="flex justify-start">{leading}</div>
      <div className="flex min-w-0 flex-col items-center text-center">
        <Drawer.Title className="truncate text-headline">{title}</Drawer.Title>
        {description ? (
          <Drawer.Description className="truncate text-footnote text-text-secondary">{description}</Drawer.Description>
        ) : null}
      </div>
      <div className="flex justify-end">{trailing}</div>
    </div>
  );
}

/** Boutons ronds de l'en-tête : `close` (gris) ou `confirm` (accent plein). */
export function SheetHeaderButton({
  kind,
  label,
  onClick,
}: {
  kind: "close" | "confirm";
  label?: string;
  onClick?: () => void;
}) {
  return (
    <Drawer.Close
      aria-label={label ?? (kind === "close" ? "Fermer" : "Valider")}
      onClick={() => {
        if (kind === "confirm") haptic("success");
        onClick?.();
      }}
      className={cn(
        "relative grid size-11 place-items-center rounded-full transition-[scale,background-color] duration-200 ease-out pressed:scale-[0.92]",
        "[--solar-stroke-width:2] [&_svg]:size-5",
        kind === "close"
          ? "bg-bg-fill text-text-secondary hover:bg-bg-fill-strong"
          : "btn-solid [--btn-color:var(--color-accent-solid)] [--btn-color-hover:var(--color-accent-solid-hover)]",
      )}
    >
      {kind === "close" ? <CloseIcon /> : <CheckIcon />}
    </Drawer.Close>
  );
}
