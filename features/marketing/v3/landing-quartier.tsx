import { MapPointIcon } from "@solar-icons/react/bold/map-point";
import type * as React from "react";
import { hero } from "@/features/marketing/content";
import { photoUrl } from "@/features/public-page/v3/data";
import { LandmarkPlan } from "@/features/public-page/v3/landmark-plan";
import { WeekBand } from "@/features/public-page/v3/live";
import { ShopMark } from "@/features/public-page/v3/marks";
import { QrMini } from "@/features/public-page/v3/qr-mini";
import { cn } from "@/lib/utils";
import { PhoneStage } from "./phone-stage";
import { display, HeroButtons, heroLead, lead, SectionHead, ShopScreen, shopData } from "./shared";
import "./landing-v3.css";

/*
 * Direction « Le quartier ». Akwa, à Douala, vu du ciel (vraie photo) : trois commerces, un
 * trajet qui se dessine jusqu'à l'un d'eux. Le même trait descend ensuite dans la page et
 * relie les trois moments : scanner, choisir, arriver.
 */

/* Positions dans la photo (1200 × 922) : à gauche du boulevard, là où l'œil arrive. */
const PHOTO = { w: 1200, h: 922 };
const pins = [
  { slug: "patisserie-saint-michel", x: 480, y: 436 },
  { slug: "le-ndole-d-or", x: 492, y: 214 },
  { slug: "atelier-coiffure-bastos", x: 470, y: 742 },
];
/* Le trajet remonte le boulevard de la Liberté, puis tourne à gauche au carrefour. */
const ROUTE = "M503 940C510 800 521 640 532 528Q537 466 512 459L484 453";

function Pin({ slug, x, y, i }: { slug: string; x: number; y: number; i: number }) {
  const { page, style } = shopData(slug);
  return (
    <span
      className="v3-enter absolute z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center"
      style={
        {
          ...style,
          left: `${(x / PHOTO.w) * 100}%`,
          top: `${(y / PHOTO.h) * 100}%`,
          "--i": 6 + i * 2,
        } as React.CSSProperties
      }
    >
      <span className="flex items-center gap-2 rounded-full bg-bg-surface py-1 ps-1 pe-3.5 shadow-raised">
        <span className="grid size-9 place-items-center rounded-full bg-(--page-accent) text-(--page-accent-ink)">
          <ShopMark page={page} />
        </span>
        <span className="text-[14.5px] font-[550] tracking-[-0.01em] whitespace-nowrap text-text-primary">
          {page.name}
        </span>
      </span>
      <span className="-mt-[5px] size-3 rotate-45 rounded-[3px] bg-bg-surface" />
    </span>
  );
}

function Stop({
  index,
  title,
  text,
  children,
  flip = false,
}: {
  index: number;
  title: string;
  text: string;
  children: React.ReactNode;
  flip?: boolean;
}) {
  return (
    <li className="relative grid items-center gap-8 py-10 ps-14 lg:grid-cols-2 lg:gap-24 lg:py-16 lg:ps-0">
      <span
        aria-hidden="true"
        className="absolute top-12 left-0 grid size-9 place-items-center rounded-full bg-accent-solid text-[15px] font-[560] text-text-on-accent ring-[7px] ring-bg-page tabular lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
      >
        {index}
      </span>
      <div className={cn("v3-rise flex max-w-[27rem] flex-col gap-3", flip && "lg:order-last lg:ms-auto lg:ps-6")}>
        <h3 className="text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.12] font-[555] tracking-[-0.032em]">
          {title}
        </h3>
        <p className="text-[16.5px] leading-[1.5] text-text-secondary text-pretty">{text}</p>
      </div>
      <div className="v3-rise">{children}</div>
    </li>
  );
}

export function LandingQuartier() {
  const salon = shopData("atelier-coiffure-bastos");
  const ndole = shopData("le-ndole-d-or");
  const bakery = shopData("patisserie-saint-michel");
  return (
    <main className="relative overflow-x-clip">
      <section aria-labelledby="hero-title" className="relative isolate">
        {/* La ville : vraie vue aérienne, éteinte vers la page pour porter le texte. */}
        <div className="absolute inset-x-0 top-[27.5rem] -z-10 h-[34rem] overflow-hidden sm:top-[22rem] lg:inset-0 lg:h-auto">
          <div className="absolute inset-0 [container-type:size] lg:left-[22%]">
            {/* Même cadrage que « cover », mais les repères restent collés à la photo. */}
            <div className="absolute top-1/2 left-1/2 aspect-[1200/922] w-[max(100cqw,130.2cqh)] -translate-x-1/2 -translate-y-1/2">
              {/* oxlint-disable-next-line nextjs/no-img-element -- photo WebP en deux tailles */}
              <img
                src={photoUrl("douala", "akwa-ciel", 1200)}
                srcSet={`${photoUrl("douala", "akwa-ciel", 480)} 480w, ${photoUrl("douala", "akwa-ciel", 1200)} 1200w`}
                sizes="(min-width: 64rem) 80vw, 180vw"
                alt="Le quartier d'Akwa, à Douala, vu du ciel"
                fetchPriority="high"
                className="size-full saturate-[0.62] dark:brightness-[0.4] dark:contrast-110"
              />
              <span className="absolute inset-0 bg-accent-solid/14 mix-blend-multiply dark:mix-blend-soft-light" />
              <svg viewBox="0 0 1200 922" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
                <path
                  d={ROUTE}
                  fill="none"
                  stroke="oklch(1 0 0)"
                  strokeWidth="17"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="1"
                  className="v3-draw"
                />
                <path
                  d={ROUTE}
                  fill="none"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="1"
                  className="v3-draw stroke-accent-solid"
                />
              </svg>
            </div>
          </div>
          <span className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-bg-page to-transparent lg:h-36" />
          <span className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bg-page to-transparent" />
          <span className="absolute inset-y-0 left-0 w-[58%] bg-linear-to-r from-bg-page from-72% to-transparent max-lg:hidden" />
          {/* Les repères, au-dessus des fondus. */}
          <div className="absolute inset-0 [container-type:size] lg:left-[22%]">
            <div className="absolute top-1/2 left-1/2 aspect-[1200/922] w-[max(100cqw,130.2cqh)] -translate-x-1/2 -translate-y-1/2">
              {pins.map((pin, i) => (
                <Pin key={pin.slug} {...pin} i={i} />
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-6xl px-5 pt-24 pb-16 sm:px-6 lg:min-h-[52rem] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10 lg:pt-28">
          <div className="max-w-[35rem]">
            <h1 id="hero-title" className={cn(display, "v3-enter lg:text-[clamp(3.2rem,4.3vw,3.95rem)]")}>
              <span className="block">{hero.title.before}</span>{" "}
              <span className="block">
                {hero.title.accent}
                {hero.title.after.slice(0, 1)}
              </span>{" "}
              <span className="block">{hero.title.after.slice(2)}</span>
            </h1>
            <p className={cn(lead, "v3-enter mt-6 max-w-[26.5rem] [--i:1]")}>{heroLead}</p>
            <HeroButtons className="v3-enter mt-8 lg:flex-col lg:items-start xl:flex-row [--i:2]" />
            <p className="v3-enter mt-7 hidden items-center gap-1.5 text-[14px] text-text-secondary [--i:3] lg:flex">
              <MapPointIcon className="size-4 text-accent-text" aria-hidden="true" />
              Akwa, Douala. Commerces d&apos;exemple.
            </p>
          </div>
          <div id="exemple" className="v3-phone-in mx-auto mt-[26rem] scroll-mt-20 sm:mt-[20rem] lg:mt-0 lg:me-2">
            <PhoneStage className="[--phone-w:290] lg:[--phone-w:322]" distance={760} tabsShown={3}>
              <ShopScreen slug={salon.page.slug} design="quartier" />
            </PhoneStage>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pt-14 pb-24 sm:px-6 lg:pt-20 lg:pb-32">
        <SectionHead
          className="lg:mx-auto lg:text-center"
          title="Du trottoir à votre porte."
          text="Ce que vit votre client, en trois moments. À chaque fois, une réponse claire et un seul geste."
        />
        <ol className="relative mt-8 lg:mt-10">
          <span
            aria-hidden="true"
            className="absolute top-14 bottom-16 left-[17px] w-[3px] overflow-hidden rounded-full bg-border-separator lg:top-0 lg:bottom-6 lg:left-1/2 lg:-translate-x-1/2"
          >
            <span className="v3-route block size-full origin-top bg-accent-solid" />
          </span>
          <Stop
            index={1}
            title="Il scanne votre vitrine"
            text="Même fermé, même le dimanche. Pas d'application à installer, la page s'ouvre en 3G."
          >
            <div
              style={bakery.style}
              className="relative mx-auto aspect-[5/4] w-full max-w-[28rem] overflow-hidden rounded-[30px] shadow-raised squircle"
            >
              {/* oxlint-disable-next-line nextjs/no-img-element -- photo WebP légère */}
              <img
                src={photoUrl("patisserie-saint-michel", "fournee", 1200)}
                alt=""
                loading="lazy"
                className="size-full object-cover"
              />
              <span className="absolute right-5 bottom-5 rounded-[22px] bg-white p-3.5 text-(--page-accent) shadow-raised">
                <QrMini url={bakery.url} className="size-[112px]" />
              </span>
            </div>
          </Stop>
          <Stop
            index={2}
            flip
            title="Il sait si c'est ouvert"
            text="L'heure de votre ville, votre semaine, la prochaine ouverture. Plus d'appel pour rien."
          >
            <div
              style={ndole.style}
              className="mx-auto w-full max-w-[28rem] rounded-[30px] bg-bg-surface p-6 shadow-raised"
            >
              <WeekBand hours={ndole.page.hours} timezone={ndole.page.timezone} />
            </div>
          </Stop>
          <Stop
            index={3}
            title="Il trouve la porte"
            text="« En face de la pharmacie, après la station. » Vos repères, dessinés, sans carte à charger."
          >
            <div style={bakery.style} className="mx-auto w-full max-w-[28rem]">
              <LandmarkPlan
                extra={bakery.page.extra}
                name={bakery.page.name}
                mark={<ShopMark page={bakery.page} />}
                className="aspect-[5/4] w-full rounded-[30px] shadow-raised squircle"
              />
            </div>
          </Stop>
        </ol>
      </section>
    </main>
  );
}
