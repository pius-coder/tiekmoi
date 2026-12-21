import { QrCodeIcon } from "@solar-icons/react/bold/qr-code";
import { buttonVariants } from "@/components/ui/button-variants";
import { NdopTexture } from "@/components/ui/ndop";

export default function PublicBusinessNotFound() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-4 py-12">
      <NdopTexture corner="top-right" size={260} seed={11} tone="muted" strength={0.55} />
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
        <span
          aria-hidden="true"
          className="mb-5 grid size-14 place-items-center rounded-[18px] bg-bg-surface text-accent-text shadow-raised squircle"
        >
          <QrCodeIcon className="size-7" />
        </span>
        <h1 className="text-title-1 text-balance">Page introuvable</h1>
        <p className="mt-2 text-callout text-text-secondary text-pretty">
          Cette page entreprise n&apos;existe pas ou n&apos;est pas encore publiée. Vérifiez le lien ou le QR code.
        </p>
        <a href="/" className={`${buttonVariants({ variant: "filled", size: "lg" })} mt-6`}>
          Découvrir tiekMoi
        </a>
      </div>
    </main>
  );
}
