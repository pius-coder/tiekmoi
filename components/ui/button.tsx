"use client";

import * as React from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { haptic, type HapticKind } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import { Spinner } from "./spinner";

/*
 * Boutons, sur le modèle relevé sur interfaces.dev (docs/ui-kit/analyse-interfaces-dev.md) :
 *  - une échelle de cinq hauteurs, portée par des variables (--btn-h, --btn-pi, --btn-gap) ;
 *  - le centrage optique automatique : 2 à 4 px de moins du côté de l'icône, par :has() ;
 *  - les boutons pleins ont du relief (léger dégradé, reflet intérieur, anneau sombre) ;
 *  - les boutons secondaires sont des surfaces cerclées, pas des aplats gris ;
 *  - pression : 0,97 en 200 ms, jamais sur un bouton désactivé.
 * Une seule action pleine par vue (better-colors).
 */
export const buttonVariants = cva(
  [
    "group/button relative isolate inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none",
    "h-(--btn-h) min-w-16 gap-(--btn-gap) rounded-full px-(--btn-pi)",
    "has-[>svg:first-child:not(:last-child)]:ps-[calc(var(--btn-pi)-var(--btn-icon-offset))]",
    "has-[>svg:last-child:not(:first-child)]:pe-[calc(var(--btn-pi)-var(--btn-icon-offset))]",
    "font-medium [--solar-stroke-width:1.75] [&_svg]:size-[1.15em] [&_svg]:shrink-0",
    "transition-[scale,color,background-color,box-shadow,opacity] duration-200 ease-out",
    "pressed:scale-[0.97]",
    "data-disabled:opacity-40 aria-disabled:cursor-default",
  ],
  {
    variants: {
      variant: {
        filled: "btn-solid [--btn-color:var(--color-accent-solid)] [--btn-color-hover:var(--color-accent-solid-hover)]",
        whatsapp: "btn-solid [--btn-color:var(--color-whatsapp-solid)] [--btn-color-hover:var(--color-whatsapp-solid)]",
        "danger-filled":
          "btn-solid [--btn-color:var(--color-danger-solid)] [--btn-color-hover:var(--color-danger-solid)]",
        surface:
          "bg-bg-surface text-text-primary shadow-(--shadow-border) hover:shadow-(--shadow-border-hover) pressed:bg-bg-pressed",
        tinted:
          "bg-accent-subtle text-accent-text hover:bg-[color-mix(in_oklab,var(--color-accent-subtle),var(--color-accent-solid)_8%)] pressed:bg-[color-mix(in_oklab,var(--color-accent-subtle),var(--color-accent-solid)_14%)]",
        gray: "bg-bg-fill text-text-primary hover:bg-bg-fill-strong pressed:bg-bg-fill-strong",
        plain: "min-w-0 text-accent-text hover:opacity-80 pressed:opacity-55",
        danger:
          "bg-danger-subtle text-danger-text hover:bg-[color-mix(in_oklab,var(--color-danger-subtle),var(--color-danger-solid)_10%)] pressed:bg-[color-mix(in_oklab,var(--color-danger-subtle),var(--color-danger-solid)_16%)]",
      },
      size: {
        xs: "text-subhead [--btn-gap:0.375rem] [--btn-h:2rem] [--btn-icon-offset:2px] [--btn-pi:0.75rem]",
        sm: "text-subhead [--btn-gap:0.375rem] [--btn-h:2.25rem] [--btn-icon-offset:2px] [--btn-pi:0.875rem]",
        md: "text-callout [--btn-gap:0.375rem] [--btn-h:2.5rem] [--btn-icon-offset:3px] [--btn-pi:1rem]",
        lg: "text-callout [--btn-gap:0.5rem] [--btn-h:2.75rem] [--btn-icon-offset:4px] [--btn-pi:1.25rem]",
        xl: "text-body [--btn-gap:0.5rem] [--btn-h:3rem] [--btn-icon-offset:4px] [--btn-pi:1.5rem]",
      },
      block: { true: "w-full" },
    },
    defaultVariants: { variant: "surface", size: "md" },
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

/**
 * Maintenir pour confirmer (relevé sur interfaces.dev : .hold-overlay). Pendant l'appui, la
 * couleur d'alerte remplit le bouton en une seconde, linéairement ; au relâchement avant la
 * fin, elle se retire en 300 ms. À l'aboutissement : impact haptique et `onConfirm`.
 * Pour les actions qu'on ne doit pas faire par erreur, sans boîte de dialogue en plus.
 * Clavier : maintenir Espace ou Entrée fait de même.
 */
export function HoldButton({
  children,
  holdLabel,
  duration = 1000,
  onConfirm,
  className,
  size = "lg",
  block,
  disabled,
}: {
  children: React.ReactNode;
  /** Libellé affiché pendant le remplissage, par exemple « Suppression… ». */
  holdLabel?: React.ReactNode;
  duration?: number;
  onConfirm: () => void;
  className?: string;
  size?: VariantProps<typeof buttonVariants>["size"];
  block?: boolean;
  disabled?: boolean;
}) {
  const [holding, setHolding] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);
  const hintId = React.useId();

  const start = () => {
    if (disabled || holding) return;
    setHolding(true);
    haptic("light");
    timer.current = window.setTimeout(() => {
      setHolding(false);
      haptic("heavy");
      onConfirm();
    }, duration);
  };
  const stop = () => {
    window.clearTimeout(timer.current);
    setHolding(false);
  };
  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <>
      <ButtonPrimitive
        data-slot="hold-button"
        data-holding={holding || undefined}
        disabled={disabled}
        aria-describedby={hintId}
        className={cn(
          buttonVariants({ variant: "danger", size, block }),
          "overflow-hidden [--hold:100%] pressed:scale-[0.98]",
          className,
        )}
        style={{ "--hold-duration": `${duration}ms` } as React.CSSProperties}
        onPointerDown={(event) => {
          if (event.button === 0) start();
        }}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        onContextMenu={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if ((event.key === " " || event.key === "Enter") && !event.repeat) {
            event.preventDefault();
            start();
          }
        }}
        onKeyUp={(event) => {
          if (event.key === " " || event.key === "Enter") stop();
        }}
        onBlur={stop}
      >
        <span className="relative inline-flex items-center gap-(--btn-gap)">{children}</span>
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 flex items-center justify-center gap-(--btn-gap) bg-danger-solid text-text-on-accent",
            "[clip-path:inset(0_var(--hold)_0_0)] transition-[clip-path] duration-300 ease-out",
            "group-data-holding/button:[--hold:0%] group-data-holding/button:duration-(--hold-duration) group-data-holding/button:ease-linear",
            "motion-reduce:transition-none",
          )}
        >
          {holdLabel ?? children}
        </span>
      </ButtonPrimitive>
      <span id={hintId} className="sr-only">
        Maintenir appuyé une seconde pour confirmer
      </span>
    </>
  );
}

const iconButtonVariants = cva(
  [
    "relative inline-grid shrink-0 place-items-center rounded-full select-none",
    "transition-[scale,background-color,color,opacity,box-shadow] duration-200 ease-out pressed:scale-[0.92]",
    "data-disabled:opacity-40 [--solar-stroke-width:1.75]",
    /* Zone tactile de 44 px même quand le disque visible est plus petit (better-accessibility). */
    "after:absolute after:top-1/2 after:left-1/2 after:size-11 after:-translate-1/2",
  ],
  {
    variants: {
      variant: {
        surface:
          "bg-bg-surface text-text-secondary shadow-(--shadow-border) hover:text-text-primary hover:shadow-(--shadow-border-hover) pressed:bg-bg-pressed",
        gray: "bg-bg-fill text-text-secondary hover:bg-bg-fill-strong hover:text-text-primary pressed:bg-bg-fill-strong",
        tinted: "bg-accent-subtle text-accent-text",
        filled: "btn-solid [--btn-color:var(--color-accent-solid)] [--btn-color-hover:var(--color-accent-solid-hover)]",
        plain: "text-accent-text pressed:opacity-55",
        material: "material-regular text-text-primary shadow-(--shadow-border)",
      },
      size: {
        sm: "size-7 [&_svg]:size-4",
        md: "size-9 [&_svg]:size-5",
        lg: "size-11 [&_svg]:size-6",
      },
    },
    defaultVariants: { variant: "surface", size: "md" },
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
