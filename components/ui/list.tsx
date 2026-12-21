"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/*
 * Listes groupées en encart (Réglages iOS). Le fond du groupe est la surface, la page reste
 * ivoire. Le séparateur commence au texte, pas à l'icône. Une ligne pressée s'éclaire tout
 * de suite et s'éteint en douceur au relâchement, comme une cellule UIKit.
 */

export function ListSection({
  header,
  footer,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & { header?: React.ReactNode; footer?: React.ReactNode }) {
  const headerId = React.useId();
  return (
    <section
      data-slot="list-section"
      aria-labelledby={header ? headerId : undefined}
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    >
      {header ? (
        <h3 id={headerId} className="px-4 text-subhead font-semibold text-text-secondary">
          {header}
        </h3>
      ) : null}
      <div
        data-slot="list"
        role="list"
        className="flex flex-col overflow-hidden rounded-xl bg-bg-surface shadow-border squircle"
      >
        {children}
      </div>
      {footer ? <p className="px-4 text-footnote text-text-secondary text-pretty">{footer}</p> : null}
    </section>
  );
}

const iconTile = cva(
  "grid size-[30px] shrink-0 place-items-center rounded-[8px] text-white squircle [--solar-stroke-width:1.75] [&_svg]:size-[19px]",
  {
    variants: {
      tone: {
        accent: "bg-accent-solid",
        success: "bg-success-solid",
        warning: "bg-warning-solid text-text-primary",
        danger: "bg-danger-solid",
        gold: "bg-gold-solid text-text-primary",
        whatsapp: "bg-whatsapp-solid",
        gray: "bg-[oklch(0.55_0.012_85)]",
      },
    },
    defaultVariants: { tone: "accent" },
  },
);

export function ListIcon({
  tone,
  className,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof iconTile>) {
  return <span data-slot="list-icon" aria-hidden="true" className={cn(iconTile({ tone }), className)} {...props} />;
}

type ListItemProps = useRender.ComponentProps<"div"> & {
  leading?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Valeur grise en fin de ligne (« Français », « 3 pages »). */
  detail?: React.ReactNode;
  /** Contrôle en fin de ligne : interrupteur, badge, bouton. */
  trailing?: React.ReactNode;
  /** Chevron de navigation (HIG : chevron = aller plus loin). */
  chevron?: boolean;
  destructive?: boolean;
};

export function ListItem({
  render,
  leading,
  title,
  subtitle,
  detail,
  trailing,
  chevron,
  destructive,
  className,
  ...props
}: ListItemProps) {
  const interactive = Boolean(render) || "onClick" in props || "href" in props;
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        role: interactive ? undefined : "listitem",
        className: cn(
          "group/item relative flex min-h-11 w-full items-center gap-3 px-4 py-2 text-start",
          "[--sep-start:1rem] has-[[data-slot=list-icon]]:[--sep-start:3.625rem]",
          "after:pointer-events-none after:absolute after:end-0 after:bottom-0 after:start-(--sep-start) after:h-px after:bg-border-separator last:after:hidden",
          "[@media(min-resolution:2dppx)]:after:h-[0.5px]",
          interactive &&
            "cursor-pointer select-none transition-[background-color] duration-300 ease-out pressed:bg-bg-pressed pressed:duration-0 hover:bg-[color-mix(in_oklab,var(--color-bg-surface),var(--color-bg-pressed)_50%)] focus-visible:-outline-offset-2",
          className,
        ),
        children: (
          <>
            {leading}
            <span className="flex min-w-0 flex-1 flex-col py-0.5">
              <span className={cn("truncate text-body", destructive ? "text-danger-text" : "text-text-primary")}>
                {title}
              </span>
              {subtitle ? <span className="truncate text-footnote text-text-secondary">{subtitle}</span> : null}
            </span>
            {detail ? <span className="shrink-0 text-body text-text-secondary tabular">{detail}</span> : null}
            {trailing}
            {chevron ? (
              <AltArrowRightIcon className="-me-1 size-[18px] shrink-0 text-text-tertiary [--solar-stroke-width:2] rtl:-scale-x-100" />
            ) : null}
          </>
        ),
      },
      props,
    ),
  });
}
