"use client";

import * as React from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { haptic, type HapticKind } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import { Spinner } from "./spinner";

/*
 * Boutons capsule. Une seule action « filled » par vue (better-colors) ; les autres sont
 * tinted, gray ou plain. Pression : 0,96 en 150 ms ease-out, jamais sur un bouton désactivé
 * (better-motion). Survol uniquement sur les pointeurs qui survolent (hover: de Tailwind 4).
 */
export const buttonVariants = cva(
  [
    "group/button relative inline-flex shrink-0 items-center justify-center gap-[0.4em] rounded-full squircle",
    "font-semibold whitespace-nowrap select-none [--solar-stroke-width:2]",
    "transition-[scale,background-color,color,opacity] duration-150 ease-out",
    "pressed:scale-[0.96]",
    "data-disabled:opacity-40 aria-disabled:cursor-default",
    "[&_svg]:size-[1.18em] [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        filled:
          "bg-accent-solid text-text-on-accent hover:bg-accent-solid-hover pressed:bg-accent-solid-hover",
        tinted:
          "bg-accent-subtle text-accent-text hover:bg-[color-mix(in_oklab,var(--color-accent-subtle),var(--color-accent-solid)_8%)] pressed:bg-[color-mix(in_oklab,var(--color-accent-subtle),var(--color-accent-solid)_14%)]",
        gray: "bg-bg-fill text-text-primary hover:bg-bg-fill-strong pressed:bg-bg-fill-strong",
        plain: "text-accent-text hover:opacity-80 pressed:opacity-55",
        danger:
          "bg-danger-subtle text-danger-text hover:bg-[color-mix(in_oklab,var(--color-danger-subtle),var(--color-danger-solid)_10%)] pressed:bg-[color-mix(in_oklab,var(--color-danger-subtle),var(--color-danger-solid)_16%)]",
        "danger-filled":
          "bg-danger-solid text-text-on-accent hover:bg-[color-mix(in_oklab,var(--color-danger-solid),black_8%)] pressed:bg-[color-mix(in_oklab,var(--color-danger-solid),black_12%)]",
        whatsapp:
          "bg-whatsapp-solid text-text-on-accent hover:bg-[color-mix(in_oklab,var(--color-whatsapp-solid),black_8%)] pressed:bg-[color-mix(in_oklab,var(--color-whatsapp-solid),black_12%)]",
      },
      size: {
        /* Le côté icône a 2 px de moins : centrage optique (better-ui). */
        sm: "h-9 px-3.5 text-subhead has-[>[data-icon=start]]:ps-3 has-[>[data-icon=end]]:pe-3",
        md: "h-11 px-5 text-headline has-[>[data-icon=start]]:ps-4.5 has-[>[data-icon=end]]:pe-4.5",
        lg: "h-13 px-6 text-headline has-[>[data-icon=start]]:ps-5.5 has-[>[data-icon=end]]:pe-5.5",
      },
      block: { true: "w-full" },
    },
    defaultVariants: { variant: "gray", size: "md" },
  },
);

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    /** Montre l'activité à côté du libellé, garde le focus, ignore les clics répétés. */
    loading?: boolean;
    /** Libellé pendant l'activité, par exemple « Publication… ». */
    loadingLabel?: React.ReactNode;
    /** Retour haptique au clic. Rare : réservé aux validations et aux bascules. */
    haptic?: HapticKind;
  };

export function Button({
  className,
  variant,
  size,
  block,
  loading = false,
  loadingLabel,
  haptic: hapticKind,
  disabled,
  onClick,
  children,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-loading={loading || undefined}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size, block }), loading && "data-disabled:opacity-100", className)}
      onClick={(event) => {
        if (hapticKind) haptic(hapticKind);
        onClick?.(event);
      }}
      {...props}
    >
      {loading ? (
        <>
          <Spinner label="" aria-hidden="true" className="size-[1.05em]" />
          {loadingLabel ?? children}
        </>
      ) : (
        children
      )}
    </ButtonPrimitive>
  );
}

const iconButtonVariants = cva(
  [
    "relative inline-grid shrink-0 place-items-center rounded-full select-none",
    "transition-[scale,background-color,color,opacity] duration-150 ease-out pressed:scale-[0.92]",
    "data-disabled:opacity-40",
    /* Zone tactile de 44 px même quand le disque visible est plus petit (better-accessibility). */
    "after:absolute after:top-1/2 after:left-1/2 after:size-11 after:-translate-1/2",
  ],
  {
    variants: {
      variant: {
        gray: "bg-bg-fill text-text-secondary hover:bg-bg-fill-strong hover:text-text-primary pressed:bg-bg-fill-strong",
        tinted: "bg-accent-subtle text-accent-text",
        filled: "bg-accent-solid text-text-on-accent pressed:bg-accent-solid-hover",
        plain: "text-accent-text pressed:opacity-55",
        material: "material-regular text-text-primary shadow-border",
      },
      size: {
        sm: "size-7 [&_svg]:size-4",
        md: "size-9 [&_svg]:size-5",
        lg: "size-11 [&_svg]:size-6",
      },
    },
    defaultVariants: { variant: "gray", size: "md" },
  },
);

type IconButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof iconButtonVariants> & {
    /** Obligatoire : un bouton-icône sans nom n'existe pas pour un lecteur d'écran. */
    "aria-label": string;
    haptic?: HapticKind;
  };

export function IconButton({ className, variant, size, haptic: hapticKind, onClick, ...props }: IconButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="icon-button"
      className={cn(iconButtonVariants({ variant, size }), className)}
      onClick={(event) => {
        if (hapticKind) haptic(hapticKind);
        onClick?.(event);
      }}
      {...props}
    />
  );
}
