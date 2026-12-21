import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { Chart2Icon } from "@solar-icons/react/linear/chart-2";
import { CheckCircleIcon } from "@solar-icons/react/bold/check-circle";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { QrCodeIcon } from "@solar-icons/react/linear/qr-code";
import { RouteIcon } from "@solar-icons/react/linear/route";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button-variants";
import { PhoneFrame } from "@/components/ui/chrome";
import {
  NdopArrow,
  NdopEncircle,
  NdopJunction,
  NdopMotifGlyph,
  NdopTexture,
  NdopUnderline,
} from "@/components/ui/ndop";
import { Chip, Shell, ShellCell } from "@/components/ui/shell";
import { cn } from "@/lib/utils";
import { faq, features, freePlan, hero, sectors, steps } from "./content";
import { SamplePage } from "./sample-page";

/*
 * Page d'accueil. Rendue côté serveur ; seuls le cadre iPhone et les questions dépliables
 * sont des îlots client. Touches Ndop discrètes : un coin de page, une jonction, une flèche,
 * un souligné, un cercle (D-022).
 */

const featureIcons = {
  whatsapp: <ChatRoundDotsIcon />,
  open: <ClockCircleIcon />,
  directions: <RouteIcon />,
  gallery: <GalleryIcon />,
  qr: <QrCodeIcon />,
  stats: <Chart2Icon />,
} as const;

const tileTone = {
  whatsapp: "bg-whatsapp-solid",
  open: "bg-warning-solid text-text-primary",
  directions: "bg-danger-solid",
  gallery: "bg-accent-solid",
  qr: "bg-gold-solid text-text-primary",
  stats: "bg-accent-solid",
} as const;

function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  id: string;
  className?: string;
}) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-3", className)}>
      <p className="text-footnote font-semibold tracking-[0.06em] text-accent-text uppercase">{eyebrow}</p>
      <h2 id={id} className="text-title-1 text-balance sm:text-large-title">
        {title}
      </h2>
      {lead ? <p className="text-body text-text-secondary text-pretty">{lead}</p> : null}
    </div>
  );
}

export function Landing() {
  return (
    <main>
      <Hero />
      <Features />
      <NdopJunction className="mx-auto" motif="losange" />
      <Steps />
      <Sectors />
      <Pricing />
      <NdopJunction className="mx-auto" motif="roue" />
      <Questions />
      <FinalCall />
    </main>
  );
}

/* ---- En-tête de page ------------------------------------------------------------ */

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <NdopTexture corner="top-right" size={480} seed={4} strength={0.8} className="-z-10" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-8 pb-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-16">
        <div className="flex flex-col items-start">
          <Chip leading={<NdopMotifGlyph motif="roue" className="size-4 text-accent-text" />}>{hero.eyebrow}</Chip>
          <h1 id="hero-title" className="mt-6 text-display text-balance">
            {hero.title.before}{" "}
            <span className="whitespace-nowrap">
              <NdopUnderline>{hero.title.accent}</NdopUnderline>
              {hero.title.after.slice(0, 1)}
            </span>
            {hero.title.after.slice(1)}
          </h1>
          <p className="mt-6 max-w-[34rem] text-body text-text-secondary text-pretty sm:text-title-3 sm:font-normal">
            {hero.lead}
          </p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="/inscription" className={buttonVariants({ variant: "filled", size: "xl" })}>
              {hero.primary}
            </a>
            <a href="#exemple" className={buttonVariants({ variant: "surface", size: "xl" })}>
              {hero.secondary}
            </a>
          </div>
          <div aria-hidden="true" className="ms-10 mt-1 hidden items-start gap-1 sm:flex">
            <NdopArrow variant="down" className="h-11 w-5 rotate-180" />
            <span className="-rotate-3 pt-5 text-footnote font-medium text-accent-text">{hero.note}</span>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-subhead text-text-secondary sm:mt-4">
            {["Sans site web", "Sans carte bancaire", "Pensé pour le téléphone"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckCircleIcon className="size-[18px] text-success-text" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <figure id="exemple" className="relative mx-auto flex scroll-mt-24 flex-col items-center gap-9">
          <div inert className="relative w-[19rem] max-w-full sm:w-[20rem]">
            <PhoneFrame className="w-full">
              <SamplePage />
            </PhoneFrame>
            <Shell radius={14} className="absolute -bottom-6 -left-3 w-max rotate-[-4deg] shadow-raised sm:-left-16">
              <ShellCell className="flex items-center gap-3 p-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-text-primary text-bg-page squircle">
                  <QrCodeIcon className="size-7" />
                </span>
                <span className="flex flex-col">
                  <span className="text-subhead font-semibold">QR vitrine</span>
                  <span className="text-footnote whitespace-nowrap text-text-secondary tabular">
                    97 scans · 7 jours
                  </span>
                </span>
              </ShellCell>
            </Shell>
          </div>
          <figcaption className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-footnote text-text-tertiary">
            <span>Exemple de page tiekMoi</span>
            <span aria-hidden="true">·</span>
            <a
              href="/b/patisserie-saint-michel"
              className="font-medium text-accent-text underline-offset-4 hover:underline"
            >
              Ouvrir la page réelle
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---- Ce que voient les clients ------------------------------------------------- */

function Features() {
  return (
    <section aria-labelledby="features-title" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeader
        id="features-title"
        eyebrow="En un scan"
        title="Tout ce que vos clients cherchent, au même endroit."
        lead="Vos clients ne fouillent plus votre page Facebook pour trouver un numéro ou des horaires. Ils scannent, ils voient, ils vous écrivent."
      />
      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.key}>
            <Shell radius={22} className="h-full">
              <ShellCell className="flex h-full flex-col gap-4 p-5">
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-[12px] text-white squircle [--solar-stroke-width:1.75] [&_svg]:size-6",
                    tileTone[feature.key],
                  )}
                  aria-hidden="true"
                >
                  {featureIcons[feature.key]}
                </span>
                <span className="flex flex-col gap-1.5">
                  <h3 className="text-headline">{feature.title}</h3>
                  <p className="text-callout text-text-secondary text-pretty">{feature.text}</p>
                </span>
              </ShellCell>
            </Shell>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---- Fonctionnement -------------------------------------------------------------- */

function Steps() {
  return (
    <section
      id="fonctionnement"
      aria-labelledby="steps-title"
      className="mx-auto grid w-full max-w-6xl scroll-mt-20 items-start gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]"
    >
      <SectionHeader
        id="steps-title"
        eyebrow="Fonctionnement"
        title="Trois étapes, et vos clients vous trouvent."
        lead="Pas de site à construire ni de logiciel à installer. Votre page se remplit comme un formulaire, depuis votre téléphone."
      />
      <ol className="flex flex-col items-stretch">
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-col items-center">
            {index > 0 ? (
              <NdopJunction orientation="vertical" motif={index === 1 ? "points" : "losange"} className="h-14" />
            ) : null}
            <Shell radius={22} className="w-full">
              <ShellCell className="flex items-start gap-4 p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-subtle text-headline text-accent-text tabular">
                  {index + 1}
                </span>
                <span className="flex flex-col gap-1">
                  <h3 className="text-headline">{step.title}</h3>
                  <p className="text-callout text-text-secondary text-pretty">{step.text}</p>
                </span>
              </ShellCell>
            </Shell>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---- Secteurs -------------------------------------------------------------------- */

function Sectors() {
  return (
    <section id="secteurs" aria-labelledby="sectors-title" className="relative isolate scroll-mt-20 overflow-hidden">
      <NdopTexture corner="bottom-left" size={320} seed={12} strength={0.6} className="-z-10" />
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeader
          id="sectors-title"
          eyebrow="Pour tous les commerces"
          title={
            <>
              Vos clients vous cherchent <NdopEncircle>déjà</NdopEncircle>.
            </>
          }
          lead="« restaurant douala » est tapé près de 2 900 fois par mois sur Google (décembre 2026). Les réponses sont surtout des pages Facebook et des annuaires : une page claire, tenue par vous, a sa place."
        />
        <ul className="mt-10 flex flex-wrap gap-2">
          {sectors.map((sector) => (
            <li
              key={sector}
              className="flex h-10 items-center rounded-full bg-bg-surface px-4 text-callout shadow-(--shadow-border)"
            >
              {sector}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---- Tarifs ---------------------------------------------------------------------- */

function Pricing() {
  return (
    <section
      id="tarifs"
      aria-labelledby="pricing-title"
      className="mx-auto grid w-full max-w-6xl scroll-mt-20 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2"
    >
      <SectionHeader
        id="pricing-title"
        eyebrow="Tarifs"
        title="Gratuit pour commencer."
        lead="Tout ce qu'il faut pour un commerce, sans carte bancaire. Des offres pour les équipes et les domaines personnalisés viendront plus tard."
      />
      <Shell radius={26}>
        <ShellCell className="relative flex flex-col gap-6 overflow-hidden p-6 sm:p-8">
          <NdopTexture corner="top-right" size={170} seed={9} strength={0.7} />
          <div className="relative flex items-baseline gap-2">
            <span className="text-large-title">0&nbsp;FCFA</span>
            <span className="text-callout text-text-secondary">par mois</span>
          </div>
          <ul className="relative flex flex-col gap-3">
            {freePlan.map((item) => (
              <li key={item} className="flex items-center gap-3 text-body">
                <CheckCircleIcon className="size-5 shrink-0 text-accent-text" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href="/inscription"
            className={cn(buttonVariants({ variant: "filled", size: "xl", block: true }), "relative")}
          >
            Créer ma page gratuitement
          </a>
        </ShellCell>
      </Shell>
    </section>
  );
}

/* ---- Questions ------------------------------------------------------------------- */

function Questions() {
  return (
    <section
      id="questions"
      aria-labelledby="faq-title"
      className="mx-auto grid w-full max-w-6xl scroll-mt-20 items-start gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]"
    >
      <SectionHeader id="faq-title" eyebrow="Questions" title="Ce qu'on nous demande." />
      <Accordion>
        {faq.map((item, index) => (
          <AccordionItem key={item.question} value={`q${index}`} question={item.question}>
            {item.answer}
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

/* ---- Dernier appel --------------------------------------------------------------- */

function FinalCall() {
  return (
    <section aria-labelledby="final-title" className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
      <div className="relative isolate overflow-hidden rounded-2xl bg-accent-solid px-6 py-14 text-text-on-accent squircle sm:px-12">
        <NdopTexture corner="top-right" size={300} seed={6} tone="on-accent" />
        <NdopTexture corner="bottom-left" size={180} seed={2} tone="on-accent" strength={0.6} />
        <div className="relative flex max-w-xl flex-col items-start gap-5">
          <h2 id="final-title" className="text-title-1 text-balance sm:text-large-title">
            Votre page, aujourd&apos;hui. Votre QR code, ce soir sur la vitrine.
          </h2>
          <p className="text-body opacity-85 text-pretty">Gratuit, en deux minutes, depuis votre téléphone.</p>
          <a href="/inscription" className={buttonVariants({ variant: "surface", size: "xl" })}>
            Créer ma page
          </a>
        </div>
      </div>
    </section>
  );
}
