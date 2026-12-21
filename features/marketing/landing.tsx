import { ChatRoundDotsIcon as ChatBoldIcon } from "@solar-icons/react/bold/chat-round-dots";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { SimCardIcon } from "@solar-icons/react/bold/sim-card";
import { Chart2Icon } from "@solar-icons/react/linear/chart-2";
import { CheckCircleIcon } from "@solar-icons/react/bold/check-circle";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { QrCodeIcon } from "@solar-icons/react/linear/qr-code";
import { RouteIcon } from "@solar-icons/react/linear/route";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  NdopArrow,
  NdopEncircle,
  NdopMotifGlyph,
  NdopStamp,
  NdopTexture,
  NdopUnderline,
  type NdopMotif,
} from "@/components/ui/ndop";
import { Chip, Shell, ShellCell } from "@/components/ui/shell";
import { cn } from "@/lib/utils";
import { CameroonMap } from "./cameroon-map";
import { faq, features, freePlan, hero, sectors, steps } from "./content";
import { InView } from "./in-view";
import { ChatArt, PhotoFan, QrArt, RouteArt, WeekBars } from "./illustrations/feature-art";
import { QrScan } from "./illustrations/qr";
import { FormArt, NotifyArt, StorefrontArt } from "./illustrations/step-art";
import { OpenDial } from "./open-dial";
import { RotatingWord } from "./rotating-word";
import { DeviceCarousel } from "./showcase/device-carousel";
import { LiveIsland } from "./showcase/live-island";
import { numzer0 } from "./showcase/profiles";
import { showcaseVariants } from "./showcase/variants";

/*
 * Page d'accueil. Rendue côté serveur ; seuls le téléphone, le mot qui change, le cadran,
 * la carte, les déclencheurs d'animation et la FAQ sont des îlots client.
 *
 * Mise en page « plan d'architecte » : deux filets pointillés tiennent la largeur de la
 * page, chaque section s'ouvre par un bandeau (numéro, motif, intitulé en chasse fixe), et
 * une croix Ndop marque chaque intersection. Les illustrations sont faites des vrais
 * composants du kit et ne jouent qu'à l'écran. Touches Ndop discrètes (D-022).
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
  whatsapp: "bg-whatsapp-solid text-white",
  open: "bg-warning-solid text-text-primary",
  directions: "bg-danger-solid text-white",
  gallery: "bg-accent-solid text-white",
  qr: "bg-gold-solid text-text-primary",
  stats: "bg-accent-solid text-white",
} as const;

const featureArt = {
  whatsapp: <ChatArt />,
  open: <OpenDial />,
  directions: <RouteArt />,
  gallery: <PhotoFan />,
  qr: <QrArt />,
  stats: <WeekBars />,
} as const;

const featureSpan: Partial<Record<(typeof features)[number]["key"], string>> = {
  whatsapp: "lg:col-span-2",
  stats: "lg:col-span-3",
};

function SectionHeader({
  title,
  lead,
  id,
  className,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  id: string;
  className?: string;
}) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-4", className)}>
      <h2 id={id} className="text-title-1 text-balance sm:text-large-title">
        {title}
      </h2>
      {lead ? <p className="text-body text-text-secondary text-pretty">{lead}</p> : null}
    </div>
  );
}

/** Bandeau d'ouverture de section : numéro, motif, intitulé ; une croix Ndop aux intersections. */
function Rail({ index, label, motif }: { index: string; label: string; motif: NdopMotif }) {
  return (
    <div aria-hidden="true" className="relative border-y border-dashed border-border-default">
      <div className="relative mx-auto flex h-11 w-full max-w-6xl items-center gap-2.5 px-4 font-mono text-[11px] font-medium tracking-[0.16em] text-text-tertiary uppercase sm:px-6">
        <NdopMotifGlyph motif={motif} className="size-4 text-accent-text" />
        <span className="text-accent-text">{index}</span>
        <span className="h-px w-5 bg-border-strong" />
        <span className="truncate">{label}</span>
        {["left-0 -translate-x-1/2", "right-0 translate-x-1/2"].map((side) => (
          <span
            key={side}
            className={cn(
              "absolute -top-px grid size-5 -translate-y-1/2 place-items-center bg-bg-page text-text-tertiary max-lg:hidden",
              side,
            )}
          >
            <NdopMotifGlyph motif="croix" className="size-3.5" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Landing() {
  return (
    <main className="relative overflow-x-clip">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2 border-x border-dashed border-border-separator max-lg:hidden"
      />
      <Hero />
      <Rail index="01" label="Ce que voient vos clients" motif="roue" />
      <Features />
      <Rail index="02" label="Comment ça marche" motif="marches" />
      <Steps />
      <Rail index="03" label="Du Littoral à l'Extrême-Nord" motif="losange" />
      <Sectors />
      <Rail index="04" label="Tarifs" motif="perles" />
      <Pricing />
      <Rail index="05" label="Questions" motif="spirale" />
      <Questions />
      <FinalCall />
    </main>
  );
}

/* ---- En-tête de page ------------------------------------------------------------ */

/* Notifications d'exemple de l'île, reprises des textes du site numzer0.store. */
const islandNotes = [
  { icon: <ChatBoldIcon />, tone: "bg-whatsapp-solid", title: "WhatsApp", text: "Code reçu · à l'instant" },
  {
    icon: <SimCardIcon />,
    tone: "bg-[#0a0f14] ring-1 ring-white/15",
    title: "NumZer0",
    text: "Numéro attribué tout de suite.",
  },
];

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-20 dot-grid text-border-strong mask-[radial-gradient(70%_60%_at_70%_40%,#000,transparent)]"
      />
      <NdopTexture corner="top-right" size={520} seed={4} strength={0.75} className="-z-10" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-4 pt-10 pb-24 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pt-16">
        <div className="flex flex-col items-start motion-safe:animate-[rise_0.9s_var(--ease-spring)_both]">
          <Chip leading={<NdopMotifGlyph motif="roue" className="size-4 text-accent-text" />}>{hero.eyebrow}</Chip>
          <h1 id="hero-title" className="mt-6 text-display">
            <span className="block">{hero.title.before}</span>{" "}
            <span className="block whitespace-nowrap">
              <NdopUnderline>
                <RotatingWord words={hero.words} />
              </NdopUnderline>
              {hero.title.after.slice(0, 1)}
            </span>{" "}
            <span className="block">{hero.title.after.slice(2)}</span>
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

        <figure id="exemple" className="relative flex min-w-0 scroll-mt-24 flex-col items-center gap-4">
          <DeviceCarousel
            slides={showcaseVariants.map((variant) => ({
              key: variant.key,
              name: variant.name,
              node: <variant.Component profile={numzer0} />,
            }))}
            island={<LiveIsland notes={islandNotes} />}
          />
          <figcaption className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-footnote text-text-tertiary">
            <span>Exemple : la page de NumZer0 en trois styles, avec ses vraies images</span>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.numzer0.store/fr"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent-text underline-offset-4 hover:underline"
            >
              numzer0.store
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
        title="Tout ce que vos clients cherchent, au même endroit."
        lead="Vos clients ne fouillent plus votre page Facebook pour trouver un numéro ou des horaires. Ils scannent, ils voient, ils vous écrivent."
      />
      <ul className="mt-12 grid gap-3 lg:grid-cols-3">
        {features.map((feature) => {
          const wide = feature.key === "whatsapp" || feature.key === "stats";
          return (
            <li key={feature.key} className={cn("reveal", featureSpan[feature.key])}>
              <Shell radius={24} className="h-full">
                <ShellCell
                  className={cn(
                    "flex h-full flex-col gap-6 overflow-hidden p-5 sm:p-6",
                    wide && "lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-10",
                  )}
                >
                  <span className={cn("flex flex-col gap-3", !wide && "order-last")}>
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-[11px] squircle [--solar-stroke-width:1.75] [&_svg]:size-[22px]",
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
                  </span>
                  <InView className={cn("relative", feature.key === "whatsapp" && "pt-6")}>
                    {featureArt[feature.key]}
                  </InView>
                </ShellCell>
              </Shell>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---- Fonctionnement -------------------------------------------------------------- */

const stepArt = [<FormArt key="form" />, <StorefrontArt key="store" />, <NotifyArt key="notify" />];

function Steps() {
  return (
    <section
      id="fonctionnement"
      aria-labelledby="steps-title"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <SectionHeader
        id="steps-title"
        title="Trois étapes, et vos clients vous trouvent."
        lead="Pas de site à construire ni de logiciel à installer. Votre page se remplit comme un formulaire, depuis votre téléphone."
      />
      <ol className="mt-12 grid gap-3 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="reveal relative">
            {index > 0 ? (
              <NdopArrow variant="curve" className="absolute top-10 -left-7 z-10 h-9 w-11 -rotate-12 max-lg:hidden" />
            ) : null}
            <Shell radius={24} className="h-full">
              <ShellCell className="flex h-full flex-col gap-6 p-5 sm:p-6">
                <InView className="grid min-h-56 place-items-center [&>*]:w-full">{stepArt[index]}</InView>
                <span className="flex items-start gap-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-subtle text-headline text-accent-text tabular">
                    {index + 1}
                  </span>
                  <span className="flex flex-col gap-1">
                    <h3 className="text-headline">{step.title}</h3>
                    <p className="text-callout text-text-secondary text-pretty">{step.text}</p>
                  </span>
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

const marqueeMotifs: NdopMotif[] = ["roue", "losange", "points", "spirale", "etoile", "perles", "marches"];

function SectorRow({ items, reverse = false }: { items: readonly string[]; reverse?: boolean }) {
  return (
    <div className="overflow-hidden mask-fade-x">
      <ul
        className={cn(
          "flex w-max animate-marquee gap-2 py-1 hover:[animation-play-state:paused]",
          reverse && "[animation-direction:reverse] [animation-duration:72s]",
        )}
      >
        {[...items, ...items].map((sector, index) => (
          <li
            key={`${sector}-${index}`}
            aria-hidden={index >= items.length ? "true" : undefined}
            className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-bg-surface ps-3 pe-4 text-callout shadow-(--shadow-border)"
          >
            <NdopMotifGlyph motif={marqueeMotifs[index % marqueeMotifs.length]} className="size-4 text-accent-text" />
            {sector}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Sectors() {
  const half = Math.ceil(sectors.length / 2);
  return (
    <section id="secteurs" aria-labelledby="sectors-title" className="relative isolate scroll-mt-20 overflow-hidden">
      <NdopTexture corner="bottom-left" size={340} seed={12} strength={0.55} className="-z-10" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeader
          id="sectors-title"
          title={
            <>
              Vos clients vous cherchent <NdopEncircle>déjà</NdopEncircle>.
            </>
          }
          lead={
            <>
              « restaurant douala » est tapé près de{" "}
              <span className="font-semibold text-text-primary tabular">2 900</span> fois par mois sur Google (décembre
              2026). Les réponses sont surtout des pages Facebook et des annuaires : une page claire, tenue par vous, a
              sa place. À Douala, à Yaoundé, et dans les dix régions.
            </>
          }
        />
        <CameroonMap />
      </div>
      <div className="flex flex-col gap-2 pb-20">
        <SectorRow items={sectors.slice(0, half)} />
        <SectorRow items={sectors.slice(half)} reverse />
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
      className="mx-auto grid w-full max-w-6xl scroll-mt-20 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]"
    >
      <SectionHeader
        id="pricing-title"
        title="Gratuit pour commencer."
        lead="Tout ce qu'il faut pour un commerce, sans carte bancaire. Des offres pour les équipes et les domaines personnalisés viendront plus tard."
      />
      {/* Un ticket : talon à gauche, détail à droite, perforé entre les deux. */}
      <div className="reveal relative grid overflow-hidden rounded-[28px] bg-bg-surface shadow-raised sm:grid-cols-[0.75fr_1.25fr]">
        <div className="relative flex flex-col justify-between gap-6 overflow-hidden bg-accent-solid p-6 text-text-on-accent sm:p-8">
          <NdopTexture corner="top-right" size={200} seed={9} tone="on-accent" strength={0.8} />
          <span className="relative font-mono text-[11px] font-medium tracking-[0.16em] uppercase opacity-80">
            Plan gratuit
          </span>
          <span className="relative flex flex-col">
            <span className="text-[4.5rem] leading-none font-semibold tracking-[-0.04em]">0</span>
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
                <CheckCircleIcon className="size-5 shrink-0 text-accent-text" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <a href="/inscription" className={buttonVariants({ variant: "filled", size: "xl", block: true })}>
            Créer ma page gratuitement
          </a>
        </div>
      </div>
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
      <div className="flex flex-col gap-6 lg:sticky lg:top-24">
        <SectionHeader id="faq-title" title="Ce qu'on nous demande." />
        <NdopMotifGlyph motif="spirale" stitched className="size-16 text-accent-text opacity-40 max-lg:hidden" />
      </div>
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
    <section aria-labelledby="final-title" className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
      <div className="reveal relative isolate grid items-center gap-10 overflow-hidden rounded-2xl bg-accent-solid px-6 py-14 text-text-on-accent squircle sm:px-12 lg:grid-cols-[1fr_auto]">
        <NdopTexture corner="top-right" size={320} seed={6} tone="on-accent" />
        <NdopTexture corner="bottom-left" size={190} seed={2} tone="on-accent" strength={0.6} />
        <div className="relative flex max-w-xl flex-col items-start gap-5">
          <h2 id="final-title" className="text-title-1 text-balance sm:text-large-title">
            Votre page, aujourd&apos;hui. Votre QR code, ce soir sur la vitrine.
          </h2>
          <p className="text-body opacity-85 text-pretty">Gratuit, en deux minutes, depuis votre téléphone.</p>
          <a href="/inscription" className={buttonVariants({ variant: "surface", size: "xl" })}>
            Créer ma page
          </a>
        </div>
        <span
          aria-hidden="true"
          className="relative mx-auto flex rotate-[5deg] flex-col items-center gap-2 rounded-[26px] bg-white p-4 text-[oklch(0.18_0.02_263)] shadow-[0_30px_60px_-20px_oklch(0_0_0/0.5)] transition-transform duration-500 ease-spring hover:rotate-0 max-lg:hidden"
        >
          <QrScan seed={21} className="size-36" />
          <span className="font-mono text-[11px] font-medium tracking-[0.1em]">tiekmoi.com/b/votre-commerce</span>
        </span>
      </div>
    </section>
  );
}
