import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { NdopMotifGlyph, NdopTexture } from "@/components/ui/ndop";
import { Chip } from "@/components/ui/shell";
import { SITE_URL } from "@/features/marketing/content";
import { JsonLd } from "@/features/marketing/json-ld";
import { PricingTicket } from "@/features/marketing/pricing-ticket";
import { WaitlistForm } from "@/features/waitlist/waitlist-form";
import { contentMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/structured-data";

/* Le plan gratuit vient de D-015. Aucun prix Pro n'est annoncé : il n'est pas décidé. */

export const metadata = contentMetadata({
  title: "Tarifs : gratuit pour commencer",
  description:
    "tiekMoi est gratuit pour un commerce : 3 pages, 250 Mo de photos, 25 liens courts et QR codes, 90 jours de statistiques. Offres Pro à venir, en FCFA.",
  path: "/tarifs",
  type: "website",
});

const faq = [
  {
    question: "Faut-il une carte bancaire ?",
    answer: "Non. Le plan gratuit ne demande aucun moyen de paiement.",
  },
  {
    question: "Que se passe-t-il au-delà de 3 pages ?",
    answer:
      "Il faudra passer à une offre Pro. Elle n'est pas encore ouverte : rejoignez la liste d'attente pour en connaître le prix en premier.",
  },
  {
    question: "Les offres Pro seront-elles payables en Mobile Money ?",
    answer: "C'est l'objectif, avec des prix en FCFA. Les moyens de paiement seront annoncés à l'ouverture.",
  },
];

export default function PricingPage() {
  const crumbs = [
    { name: "Accueil", path: "/" },
    { name: "Tarifs", path: "/tarifs" },
  ];
  return (
    <main className="relative isolate overflow-x-clip">
      <JsonLd
        data={{ "@context": "https://schema.org", "@graph": [breadcrumbJsonLd(SITE_URL, crumbs), faqJsonLd(faq)] }}
      />
      <NdopTexture corner="top-right" size={420} seed={15} strength={0.6} className="-z-10" />
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-16 px-4 pt-10 pb-20 sm:px-6 lg:pt-14">
        <header className="flex flex-col gap-4">
          <h1 className="text-large-title text-balance sm:text-[2.75rem] sm:leading-[1.08]">Gratuit pour commencer.</h1>
          <p className="max-w-2xl text-title-3 font-normal text-text-secondary text-pretty">
            Tout ce qu&apos;il faut pour un commerce, sans carte bancaire. Les offres pour les équipes et les domaines
            personnalisés viendront ensuite, en FCFA.
          </p>
        </header>
        <PricingTicket />
        <section aria-labelledby="pro-titre" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col items-start gap-4">
            <Chip leading={<NdopMotifGlyph motif="etoile" className="size-4 text-gold-text" />}>
              Disponible bientôt
            </Chip>
            <h2 id="pro-titre" className="text-title-1 text-balance">
              Offres Pro
            </h2>
            <p className="text-body text-text-secondary text-pretty">
              Plus de pages, plusieurs membres, votre propre domaine, statistiques plus longues. Laissez votre email
              pour connaître les prix en premier.
            </p>
          </div>
          <WaitlistForm source="tarifs" />
        </section>
        <section aria-labelledby="tarifs-questions" className="flex flex-col gap-4">
          <h2 id="tarifs-questions" className="text-title-2">
            Questions fréquentes
          </h2>
          <Accordion>
            {faq.map((item, index) => (
              <AccordionItem key={item.question} value={`t${index}`} question={item.question}>
                {item.answer}
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>
    </main>
  );
}
