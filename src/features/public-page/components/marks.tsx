import type * as React from "react";
import { cn } from "@/lib/utils";
import { initials } from "../utils";
import type { PublicPage } from "../types";

/* Les marques des trois commerces de démonstration : un signe simple, lisible à 24 px. */

const marks: Record<string, React.ReactNode> = {
  "patisserie-saint-michel": (
    <g fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 53V17" />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M32 ${29 + i * 9}C24 ${28 + i * 9} 19 ${23 + i * 9} 19 ${16 + i * 9}C26 ${17 + i * 9} 31 ${22 + i * 9} 32 ${29 + i * 9}ZM32 ${29 + i * 9}C40 ${28 + i * 9} 45 ${23 + i * 9} 45 ${16 + i * 9}C38 ${17 + i * 9} 33 ${22 + i * 9} 32 ${29 + i * 9}Z`}
        />
      ))}
      <path d="M32 19C28 16 28 11 32 7C36 11 36 16 32 19Z" />
    </g>
  ),
  "le-ndole-d-or": (
    <g fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 34A18 18 0 0 0 50 34Z" />
      <path d="M26 53H38" />
      <path d="M32 27C24 25 21 18 24 9C33 11 37 18 32 27Z" />
      <path d="M36 27C40 21 45 19 50 20C49 25 44 28 36 27Z" />
    </g>
  ),
  "atelier-coiffure-bastos": (
    <g fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 14V32M25 14V32M32 14V32M39 14V32M47 14V32" />
      <path d="M14 32H50V37A9 9 0 0 1 41 46H23A9 9 0 0 1 14 37Z" />
      <path d="M32 46V54" />
    </g>
  ),
};

export function ShopMark({ page, className }: { page: PublicPage; className?: string }) {
  const mark = marks[page.slug];
  if (page.logo) {
    return (
      <>
        {/* oxlint-disable-next-line nextjs/no-img-element -- logo WebP / R2 IMAGES */}
        <img src={page.logo} alt="" className={cn("size-full object-cover", className)} />
      </>
    );
  }
  if (!mark) return <span aria-hidden="true">{initials(page.name)}</span>;
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-[74%]", className)}>
      {mark}
    </svg>
  );
}
