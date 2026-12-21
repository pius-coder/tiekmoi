import * as React from "react";
import { cn } from "@/lib/utils";

/*
 * Coque et cellules, la composition relevée sur interfaces.dev : des cellules cerclées
 * posées dans une coque cerclée, à 4 px d'écart. Rayon de la coque = rayon des cellules
 * + 4 px (better-ui). C'est ce qui donne l'impression d'un objet usiné.
 *
 *   <Shell radius={14}>          coque : rayon 18, marge 4
 *     <ShellCell>…</ShellCell>   cellule : rayon 14
 *   </Shell>
 */

export function Shell({ radius = 14, className, style, ...props }: React.ComponentProps<"div"> & { radius?: number }) {
  return (
    <div
      data-slot="shell"
      className={cn(
        "flex flex-col gap-1 rounded-[calc(var(--shell-r)+4px)] bg-bg-page p-1 shadow-(--shadow-border) squircle",
        className,
      )}
      style={{ "--shell-r": `${radius}px`, ...style } as React.CSSProperties}
      {...props}
    />
  );
}

export function ShellCell({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="shell-cell"
      className={cn("rounded-(--shell-r) bg-bg-surface shadow-(--shadow-border) squircle", className)}
      {...props}
    />
  );
}

/** Capsule à double anneau (puce « by Jakub Krehel ») : une étiquette posée dans son écrin. */
export function Chip({
  className,
  children,
  leading,
  ...props
}: React.ComponentProps<"span"> & { leading?: React.ReactNode }) {
  return (
    <span
      data-slot="chip"
      className={cn("inline-flex w-fit rounded-full bg-bg-page p-1 shadow-(--shadow-border)", className)}
      {...props}
    >
      <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-bg-surface ps-2 pe-3 text-footnote font-medium text-text-secondary shadow-(--shadow-border) [&_svg]:size-4">
        {leading}
        {children}
      </span>
    </span>
  );
}

/** Intertitre suivi d'un filet qui court jusqu'au bord. */
export function SectionHeading({
  className,
  children,
  as: Tag = "h2",
  ...props
}: React.ComponentProps<"h2"> & { as?: "h2" | "h3" }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Tag className="shrink-0 text-headline" {...props}>
        {children}
      </Tag>
      <span aria-hidden="true" className="h-px flex-1 bg-border-separator" />
    </div>
  );
}
