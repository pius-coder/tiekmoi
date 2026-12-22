import { MarketingFooter, MarketingHeader } from "@/components/layout/marketing-shell";
import { buttonVariants } from "@/components/ui/button-variants";
import { NdopMotifGlyph, NdopTexture } from "@/components/ui/ndop";

export default function NotFound() {
  return (
    <>
      <MarketingHeader />
      <main className="relative isolate flex min-h-[70dvh] items-center overflow-hidden px-4 py-20 sm:px-6">
        <NdopTexture corner="top-right" size={420} seed={17} strength={0.7} className="-z-10" />
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5">
          <NdopMotifGlyph motif="spirale" stitched className="size-16 text-accent-text opacity-60" />
          <h1 className="text-large-title text-balance">Cette page n&apos;existe pas.</h1>
          <p className="max-w-lg text-body text-text-secondary text-pretty">
            Le lien est peut-être ancien, ou mal recopié. Voici de quoi repartir.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href="/" className={buttonVariants({ variant: "filled", size: "lg" })}>
              Retour à l&apos;accueil
            </a>
            <a href="/outils" className={buttonVariants({ variant: "surface", size: "lg" })}>
              Outils gratuits
            </a>
          </div>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}
