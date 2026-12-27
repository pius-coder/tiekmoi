"use client";

import * as React from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { Meter as MeterPrimitive } from "@base-ui/react/meter";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* ---- Badge -------------------------------------------------------------------- */

const badgeVariants = cva(
  "inline-flex h-6 shrink-0 items-center gap-1 rounded-full px-2.5 text-footnote font-semibold whitespace-nowrap [&_svg]:size-3.5",
  {
    variants: {
      tone: {
        neutral: "bg-bg-fill text-text-secondary",
        accent: "bg-accent-subtle text-accent-text",
        success: "bg-success-subtle text-success-text",
        warning: "bg-warning-subtle text-warning-text",
        danger: "bg-danger-subtle text-danger-text",
        gold: "bg-gold-solid text-text-primary",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export function Badge({
  tone,
  className,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ tone }), className)} {...props} />;
}

/** Point de statut, toujours accompagné d'un texte : la couleur n'est jamais seule (WCAG 1.4.1). */
export function StatusDot({
  tone = "success",
  className,
}: {
  tone?: "success" | "warning" | "danger" | "neutral";
  className?: string;
}) {
  const color = {
    success: "bg-success-solid",
    warning: "bg-warning-solid",
    danger: "bg-danger-solid",
    neutral: "bg-border-strong",
  }[tone];
  return (
    <span aria-hidden="true" className={cn("relative inline-flex size-2 shrink-0", className)}>
      {tone === "success" ? (
        <span className={cn("absolute inset-0 rounded-full opacity-50 motion-safe:animate-ping", color)} />
      ) : null}
      <span className={cn("relative size-2 rounded-full", color)} />
    </span>
  );
}

/* ---- Avatar ------------------------------------------------------------------- */

const avatarTones = [
  "bg-accent-subtle text-accent-text",
  "bg-success-subtle text-success-text",
  "bg-warning-subtle text-warning-text",
  "bg-danger-subtle text-danger-text",
  "bg-bg-fill text-text-secondary",
];

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase("fr"))
    .join("");
}

/** Avatar rond ; sans image, les initiales sur une teinte stable dérivée du nom. */
export function Avatar({
  name,
  src,
  size = 40,
  className,
}: {
  name: string;
  src?: string;
  size?: number;
  className?: string;
}) {
  const tone = avatarTones[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % avatarTones.length];
  return (
    <AvatarPrimitive.Root
      className={cn(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full select-none",
        tone,
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {src ? (
        <AvatarPrimitive.Image src={src} alt={name} className="size-full object-cover img-outline rounded-full" />
      ) : null}
      <AvatarPrimitive.Fallback className="font-semibold tracking-tight" aria-label={name}>
        {initials(name)}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}

/* ---- Squelette ---------------------------------------------------------------- */

export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-[8px] bg-bg-fill",
        "motion-safe:animate-shimmer motion-safe:bg-[linear-gradient(100deg,var(--color-bg-fill)_40%,var(--color-bg-fill-strong)_50%,var(--color-bg-fill)_60%)] motion-safe:bg-size-[200%_100%]",
        className,
      )}
      {...props}
    />
  );
}

/* ---- Progression et jauge ----------------------------------------------------- */

/** Barre déterminée : HIG préfère toujours une progression mesurable à un indicateur vague. */
export function Progress({ value, label, className }: { value: number | null; label: string; className?: string }) {
  return (
    <ProgressPrimitive.Root value={value} aria-label={label} className={cn("w-full", className)}>
      <ProgressPrimitive.Track className="h-1.5 overflow-hidden rounded-full bg-bg-fill">
        <ProgressPrimitive.Indicator className="h-full rounded-full bg-accent-solid transition-[width] duration-300 ease-spring" />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}

/** Jauge de stockage, segmentée comme Réglages > Stockage sur iPhone. */
export function StorageMeter({
  segments,
  max,
  label,
}: {
  segments: { label: string; value: number; tone: "accent" | "gold" | "success" }[];
  max: number;
  label: string;
}) {
  const used = segments.reduce((sum, s) => sum + s.value, 0);
  const tone = { accent: "bg-accent-solid", gold: "bg-gold-solid", success: "bg-success-solid" };
  return (
    <MeterPrimitive.Root value={used} max={max} aria-label={label} className="flex flex-col gap-2">
      <MeterPrimitive.Track className="flex h-2.5 gap-[2px] overflow-hidden rounded-full bg-bg-fill">
        {segments.map((s) => (
          <span
            key={s.label}
            className={cn("h-full first:rounded-s-full", tone[s.tone])}
            style={{ width: `${(s.value / max) * 100}%` }}
          />
        ))}
      </MeterPrimitive.Track>
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        {segments.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-1.5 text-footnote text-text-secondary">
            <span aria-hidden="true" className={cn("size-2 rounded-full", tone[s.tone])} />
            {s.label}
          </span>
        ))}
      </div>
    </MeterPrimitive.Root>
  );
}
