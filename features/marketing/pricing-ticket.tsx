import { CheckCircleIcon } from "@solar-icons/react/bold/check-circle";
import { buttonVariants } from "@/components/ui/button-variants";
import { NdopStamp, NdopTexture } from "@/components/ui/ndop";
import { cn } from "@/lib/utils";
import { freePlan } from "./content";

/** Le plan gratuit en ticket : talon à gauche, détail à droite, perforé entre les deux. */
export function PricingTicket({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative grid overflow-hidden rounded-[28px] bg-bg-surface shadow-raised sm:grid-cols-[0.75fr_1.25fr]",
        className,
      )}
    >
      <div className="relative flex flex-col justify-between gap-6 overflow-hidden bg-panel p-6 text-text-on-panel sm:p-8">
        <NdopTexture corner="top-right" size={200} seed={9} tone="on-accent" strength={0.8} />
        <span className="relative font-mono text-[11px] font-medium tracking-[0.16em] text-text-on-panel-muted uppercase">
          Plan gratuit
        </span>
        <span className="relative flex flex-col">
          <span className="text-[4.5rem] leading-none font-[560] tracking-[-0.05em]">0</span>
          <span className="text-headline">FCFA par mois</span>
        </span>
        <NdopStamp motif="etoile" tone="on-accent" className="absolute right-5 bottom-5 size-12 opacity-60" />
      </div>
      <span
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-[37.5%] hidden w-0 border-l-2 border-dashed border-bg-page sm:block"
      />
      <span
        aria-hidden="true"
        className="absolute -top-3 left-[37.5%] hidden size-6 -translate-x-1/2 rounded-full bg-bg-page sm:block"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-3 left-[37.5%] hidden size-6 -translate-x-1/2 rounded-full bg-bg-page sm:block"
      />
      <div className="flex flex-col gap-6 p-6 sm:p-8">
        <ul className="flex flex-col gap-3">
          {freePlan.map((item) => (
            <li key={item} className="flex items-center gap-3 text-body">
              <CheckCircleIcon className="size-5 shrink-0 text-decor-strong" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <a href="/inscription" className={buttonVariants({ variant: "filled", size: "xl", block: true })}>
          Créer ma page gratuitement
        </a>
      </div>
    </div>
  );
}
