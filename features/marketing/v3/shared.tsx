import type * as React from "react";
import { buttonVariants } from "@/components/ui/button-variants";
import { hero } from "@/features/marketing/content";
import { buildPageModel } from "@/features/public-page/model";
import { getPageV3 } from "@/features/public-page/v3/data";
import { type DesignKey, PageV3View } from "@/features/public-page/v3/page-v3";
import { cn } from "@/lib/utils";

/* Ce que les trois landings partagent : les mots (content.ts), les boutons, les trois commerces. */

export const shops: readonly { slug: string; design: DesignKey }[] = [
  { slug: "patisserie-saint-michel", design: "comptoir" },
  { slug: "le-ndole-d-or", design: "rue" },
  { slug: "atelier-coiffure-bastos", design: "quartier" },
];

export function shopData(slug: string) {
  const page = getPageV3(slug);
  return { page, style: buildPageModel(page).themeVars, url: `https://tiekmoi.com/b/${slug}` };
}

/** La vraie page du commerce, pour l'écran du téléphone. */
export function ShopScreen({ slug, design }: { slug: string; design: DesignKey }) {
  const { page, url } = shopData(slug);
  return <PageV3View page={page} design={design} pageUrl={url} embedded />;
}

/** Pas de deux-points en début de ligne. */
export const heroLead = hero.lead.replace(/ :/g, "\u00a0:");

export const display = "text-[clamp(2.65rem,1.75rem+3.7vw,4.7rem)] leading-[1.02] font-[570] tracking-[-0.048em]";
export const sectionTitle =
  "text-[clamp(1.85rem,1.4rem+1.7vw,2.75rem)] leading-[1.08] font-[560] tracking-[-0.038em] text-balance";
export const lead = "text-[17px] leading-[1.5] text-text-secondary text-pretty sm:text-[19px]";

export function HeroButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2.5 sm:flex-row", className)}>
      <a href="/inscription" className={buttonVariants({ variant: "filled", size: "xl" })}>
        {hero.primary}
      </a>
      <a href="#exemple" className={buttonVariants({ variant: "surface", size: "xl" })}>
        {hero.secondary}
      </a>
    </div>
  );
}

export function SectionHead({ title, text, className }: { title: React.ReactNode; text?: string; className?: string }) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-4", className)}>
      <h2 className={sectionTitle}>{title}</h2>
      {text ? <p className={lead}>{text}</p> : null}
    </div>
  );
}
