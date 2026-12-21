import type { Metadata } from "next";
import { DeviceCarousel } from "@/features/marketing/showcase/device-carousel";
import { numzer0 } from "@/features/marketing/showcase/profiles";
import { showcaseVariants } from "@/features/marketing/showcase/variants";

export const metadata: Metadata = {
  title: "Styles de la page commerce",
  robots: { index: false, follow: false },
};

const notes: Record<(typeof showcaseVariants)[number]["key"], string> = {
  profil:
    "La lecture de TikTok : photo fondue, grand nom à gauche, logo rond cerclé de la couleur de marque, trois chiffres, grille bord à bord.",
  vitrine:
    "La photo d'abord, le nom écrit dessus. Une feuille remonte avec les actions ; l'action principale reste collée en bas.",
  carte:
    "Identité au centre comme une carte de visite, anneau cousu doré, quatre actions rondes façon fiche contact iOS, « à la une » cousus.",
};

/* Planche interne : les trois styles avec les vraies images de numzer0.store, Profil en premier. */
export default function VariantsPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-12 sm:px-6">
      <header className="flex max-w-2xl flex-col gap-3">
        <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-accent-text uppercase">
          Page commerce · trois styles
        </p>
        <h1 className="text-large-title text-balance">Profil d&apos;abord, les deux autres à portée de doigt.</h1>
        <p className="text-body text-text-secondary text-pretty">
          Chaque écran est composé à 393 points (iPhone 16 Pro) puis réduit. Glissez, ou utilisez les flèches.
        </p>
      </header>
      <DeviceCarousel
        slides={showcaseVariants.map((variant) => ({
          key: variant.key,
          name: variant.name,
          node: <variant.Component profile={numzer0} />,
        }))}
      />
      <ul className="grid gap-6 sm:grid-cols-3">
        {showcaseVariants.map((variant, index) => (
          <li key={variant.key} className="flex flex-col gap-1.5">
            <p className="text-headline">
              <span className="me-2 font-mono text-accent-text">{String.fromCharCode(65 + index)}</span>
              {variant.name}
            </p>
            <p className="text-subhead text-text-secondary text-pretty">{notes[variant.key]}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
