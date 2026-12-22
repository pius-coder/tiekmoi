import { cva } from "class-variance-authority";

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
