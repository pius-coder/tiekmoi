import { Wordmark } from "@/components/layout/marketing-shell";
import { buttonVariants } from "@/components/ui/button-variants";
import { NdopTexture } from "@/components/ui/ndop";
import { Awning } from "@/features/public-page/components/awning";
import { SignBoard } from "@/features/public-page/components/sign-board";
import { cn } from "@/lib/utils";
import { errorStates, type ErrorKey } from "./content";
import { RetryButton } from "./retry-button";

/*
 * L'écran commun à toutes les erreurs. Deux mises en page : celle du site (enseigne et texte à
 * gauche, coin Ndop) et la devanture fermée d'un commerce (auvent, enseigne, texte centré).
 */

function Sign({ word, rest, className }: { word: string; rest: string; className?: string }) {
  return (
    <div className={cn("relative w-max", className)}>
      <SignBoard
        className="[--drop:44px] [--pivot:0px]"
        stringClassName="stroke-decor-strong"
        boardClassName="items-center rounded-[20px] px-7 py-4 shadow-raised"
      >
        <span className="text-[40px] leading-none font-[590] tracking-[-0.045em] tabular">{word}</span>
        <span className="mt-1.5 text-subhead text-text-secondary">{rest}</span>
      </SignBoard>
      <span aria-hidden="true" className="absolute top-0 left-1/2 size-2 -translate-1/2 rounded-full bg-decor-strong" />
    </div>
  );
}

export function ErrorScreen({
  state: key,
  shop,
  brand = false,
  reference,
}: {
  state: ErrorKey;
  /** Force la devanture, par exemple hors connexion sur la page d'un commerce. */
  shop?: boolean;
  /** Montre le logo quand la page n'a pas d'en-tête. */
  brand?: boolean;
  /** Identifiant de l'erreur dans nos journaux. */
  reference?: string;
}) {
  const state = errorStates[key];
  const centered = shop ?? state.shop ?? false;
  const [word, rest] = state.sign;

  const body = (
    <>
      <h1 className={cn("text-balance", centered ? "mt-8 text-title-1" : "mt-4 text-title-1 sm:text-large-title")}>
        {state.title}
      </h1>
      <p className={cn("text-text-secondary text-pretty", centered ? "mt-2 text-callout" : "mt-3 max-w-lg text-body")}>
        {state.lead}
      </p>
      {state.retry || state.links.length > 0 ? (
        <div className={cn("mt-6 flex flex-wrap gap-2", centered && "justify-center")}>
          {state.retry ? <RetryButton /> : null}
          {state.links.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={buttonVariants({ variant: index === 0 && !state.retry ? "filled" : "surface", size: "lg" })}
            >
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
      {reference ? (
        <p className="mt-6 text-footnote text-text-tertiary">
          Référence de l&apos;erreur : <span className="font-mono break-all select-all">{reference}</span>
        </p>
      ) : null}
    </>
  );

  if (centered) {
    return (
      <main
        style={{ "--page-accent-panel": "var(--color-panel)" } as React.CSSProperties}
        className="relative isolate flex min-h-dvh flex-col items-center overflow-hidden px-4 pb-16"
      >
        <Awning />
        <NdopTexture corner="bottom-right" size={280} seed={11} strength={0.55} className="-z-10" />
        <div className="flex w-full max-w-sm flex-col items-center pt-[max(6.5rem,17dvh)] text-center">
          <Sign word={word} rest={rest} />
          {body}
        </div>
      </main>
    );
  }

  return (
    <main
      className={cn(
        "relative isolate flex flex-col overflow-hidden px-4 sm:px-6",
        brand ? "min-h-dvh pt-6 pb-16" : "min-h-[70dvh] justify-center py-16",
      )}
    >
      <NdopTexture corner="top-right" size={420} seed={17} strength={0.7} className="-z-10" />
      {brand ? (
        <div className="mx-auto flex w-full max-w-6xl">
          <Wordmark />
        </div>
      ) : null}
      <div className={cn("mx-auto flex w-full max-w-6xl flex-col items-start", brand && "flex-1 justify-center pt-10")}>
        <Sign word={word} rest={rest} className="mb-4" />
        {body}
      </div>
    </main>
  );
}
