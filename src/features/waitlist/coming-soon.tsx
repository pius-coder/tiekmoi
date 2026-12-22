import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { Wordmark } from "@/components/layout/marketing-shell";
import { NdopMotifGlyph, NdopTexture } from "@/components/ui/ndop";
import { Chip } from "@/components/ui/shell";
import { cn } from "@/lib/utils";
import { WaitlistForm } from "./waitlist-form";

/*
 * Bloc « Disponible bientôt » : ce qui n'est pas encore construit le dit franchement, et
 * propose la liste d'attente. Utilisé par les pages d'authentification, les outils pas encore
 * livrés et les offres Pro. Rien n'y fait semblant de fonctionner.
 */

export const availableNow = [
  { href: "/outils/lien-whatsapp", label: "Créer un lien WhatsApp", note: "disponible" },
  { href: "/guides/fiche-google-business-profile", label: "Créer sa fiche Google", note: "guide" },
  { href: "/secteurs", label: "Voir les pages par métier", note: "secteurs" },
] as const;

export function ComingSoon({
  title,
  lead,
  source,
  headingLevel = 1,
  className,
}: {
  title: string;
  lead: string;
  source: string;
  headingLevel?: 1 | 2;
  className?: string;
}) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className={cn("relative isolate flex flex-col gap-6", className)}>
      <div className="flex flex-col items-start gap-4">
        <Chip leading={<NdopMotifGlyph motif="etoile" className="size-4 text-gold-text" />}>Disponible bientôt</Chip>
        <Heading className="text-title-1 text-balance sm:text-large-title">{title}</Heading>
        <p className="text-body text-text-secondary text-pretty">{lead}</p>
      </div>
      <WaitlistForm source={source} />
      <div className="flex flex-col gap-2">
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-text-tertiary uppercase">
          En attendant, déjà disponible
        </p>
        <ul className="flex flex-col overflow-hidden rounded-[20px] bg-bg-surface shadow-(--shadow-border)">
          {availableNow.map((item) => (
            <li key={item.href} className="border-b border-border-separator last:border-b-0">
              <a
                href={item.href}
                className="flex min-h-13 items-center justify-between gap-3 px-4 text-callout transition-colors duration-150 hover:bg-bg-fill"
              >
                <span>{item.label}</span>
                <span className="flex items-center gap-1.5 text-footnote text-text-tertiary [&_svg]:size-4">
                  {item.note}
                  <AltArrowRightIcon />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Coquille pleine page centrée (pages d'authentification à venir). */
export function ComingSoonPage(props: Parameters<typeof ComingSoon>[0]) {
  return (
    <main className="relative isolate flex min-h-dvh items-start justify-center overflow-hidden px-4 pt-10 pb-16 sm:items-center sm:pt-16">
      <NdopTexture corner="top-right" size={420} seed={5} strength={0.7} className="-z-10" />
      <NdopTexture corner="bottom-left" size={260} seed={13} strength={0.5} className="-z-10" />
      <div className="flex w-full max-w-md flex-col gap-8">
        <Wordmark />
        <ComingSoon {...props} />
      </div>
    </main>
  );
}
