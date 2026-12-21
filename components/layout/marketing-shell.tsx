import { QrCodeIcon } from "@solar-icons/react/bold/qr-code";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

/*
 * Coquille de la vitrine. En-tête à la manière d'iOS 26/27 : pas de barre pleine, un bord de
 * défilement flou apparaît quand le contenu passe dessous (classe nav-bar-scroll). Tout est
 * rendu côté serveur : aucun JavaScript pour la navigation.
 */

export function Wordmark({ className }: { className?: string }) {
  return (
    <a
      href="/"
      className={cn("group flex items-center gap-2.5 rounded-full pe-2", className)}
      aria-label="tiekMoi, accueil"
    >
      <span className="grid size-9 place-items-center rounded-[10px] bg-accent-solid text-text-on-accent squircle transition-[scale] duration-200 ease-out group-active:scale-[0.94]">
        <QrCodeIcon className="size-5" />
      </span>
      <span className="text-title-3 tracking-[-0.02em]">tiekMoi</span>
    </a>
  );
}

const nav = [
  { href: "#fonctionnement", label: "Fonctionnement" },
  { href: "#secteurs", label: "Secteurs" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#questions", label: "Questions" },
];

export function MarketingHeader() {
  return (
    <header className="nav-bar-scroll sticky top-0 z-30 isolate">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 pt-[env(safe-area-inset-top)] sm:px-6">
        <Wordmark className="me-auto" />
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex h-9 items-center rounded-full px-3.5 text-subhead font-medium text-text-secondary transition-[background-color,color] duration-200 ease-out hover:bg-bg-fill hover:text-text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="/connexion" className={cn(buttonVariants({ variant: "plain", size: "sm" }), "hidden sm:inline-flex")}>
          Connexion
        </a>
        <a href="/inscription" className={buttonVariants({ variant: "filled", size: "sm" })}>
          Créer ma page
        </a>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-border-separator">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 pb-[max(3rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="flex max-w-xs flex-col gap-3">
          <Wordmark />
          <p className="text-subhead text-text-secondary text-pretty">
            La page de votre entreprise, dans un QR code. Pour les commerces du Cameroun.
          </p>
        </div>
        <nav aria-label="Pied de page" className="grid grid-cols-2 gap-x-12 gap-y-2 text-subhead">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-text-secondary hover:text-text-primary">
              {item.label}
            </a>
          ))}
          <a href="/legal/confidentialite" className="text-text-secondary hover:text-text-primary">
            Confidentialité
          </a>
          <a href="/legal/mentions" className="text-text-secondary hover:text-text-primary">
            Mentions légales
          </a>
        </nav>
      </div>
      <p className="mx-auto w-full max-w-6xl px-4 pb-8 text-footnote text-text-tertiary sm:px-6">© 2026 tiekMoi</p>
      {/* La signature : le nom en trame de points, qui s'efface vers le bas. */}
      <div aria-hidden="true" className="overflow-hidden mask-fade-b select-none">
        <p className="mx-auto -mb-[0.22em] w-full max-w-6xl px-2 text-center text-[clamp(5rem,23vw,19rem)] leading-[0.9] font-semibold tracking-[-0.05em] text-accent-text/45 text-dotted">
          tiekMoi
        </p>
      </div>
    </footer>
  );
}
