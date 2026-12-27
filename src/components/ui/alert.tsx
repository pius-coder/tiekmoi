"use client";

import * as React from "react";
import { AlertDialog as AlertPrimitive } from "@base-ui/react/alert-dialog";
import { cn } from "@/lib/utils";
import { Button } from "./button";

/*
 * Alerte iOS : titre sur deux lignes au plus, message court, trois boutons au plus.
 * HIG : « Annuler » à gauche ou en bas, l'action par défaut à droite ou en haut ; le style
 * destructif seulement pour une action qu'on n'a pas voulue au départ. Pas de « OK »,
 * des verbes. Entrée depuis 0,98 en 250 ms, sortie en 150 ms (better-motion).
 */

export const Alert = AlertPrimitive.Root;
export const AlertTrigger = AlertPrimitive.Trigger;

export function AlertContent({
  title,
  description,
  cancelLabel = "Annuler",
  actionLabel,
  destructive = false,
  onAction,
  pending = false,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  cancelLabel?: string;
  actionLabel: string;
  destructive?: boolean;
  onAction?: () => void | Promise<void>;
  pending?: boolean;
}) {
  return (
    <AlertPrimitive.Portal>
      <AlertPrimitive.Backdrop
        className={cn(
          "fixed inset-0 z-50 bg-(--color-scrim) transition-opacity duration-250 ease-out",
          "data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-150",
        )}
      />
      <AlertPrimitive.Viewport className="fixed inset-0 z-50 grid place-items-center p-6">
        <AlertPrimitive.Popup
          className={cn(
            "w-full max-w-[19rem] rounded-2xl p-5 text-center squircle material-thick shadow-raised outline-none",
            "transition-[opacity,scale] duration-250 ease-spring",
            "data-starting-style:scale-[0.98] data-starting-style:opacity-0",
            "data-ending-style:scale-[0.99] data-ending-style:opacity-0 data-ending-style:duration-150",
          )}
        >
          <AlertPrimitive.Title className="text-headline text-balance">{title}</AlertPrimitive.Title>
          {description ? (
            <AlertPrimitive.Description className="mt-1.5 text-subhead text-text-secondary text-pretty">
              {description}
            </AlertPrimitive.Description>
          ) : null}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <AlertPrimitive.Close render={<Button variant="gray" block />}>{cancelLabel}</AlertPrimitive.Close>
            <Button
              variant={destructive ? "danger-filled" : "filled"}
              block
              loading={pending}
              haptic={destructive ? "warning" : "success"}
              onClick={() => void onAction?.()}
            >
              {actionLabel}
            </Button>
          </div>
        </AlertPrimitive.Popup>
      </AlertPrimitive.Viewport>
    </AlertPrimitive.Portal>
  );
}
