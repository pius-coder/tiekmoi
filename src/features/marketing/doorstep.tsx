import type * as React from "react";
import { LandmarkPlan } from "@/features/public-page/components/landmark-plan";
import { WeekBand } from "@/features/public-page/components/live";
import { ShopMark } from "@/features/public-page/components/marks";
import { YangoLogo } from "@/features/public-page/components/payments";
import { QrMini } from "@/features/public-page/components/qr-mini";
import { buildPageModel } from "@/features/public-page/model";
import type { PublicPage } from "@/features/public-page/types";
import { yangoRideUrl } from "@/features/public-page/utils";
import { cn } from "@/lib/utils";
import { SITE_URL } from "./content";
import { bakery, ndole } from "./showcase/pages";

/*
 * « Du trottoir à votre porte » : ce que vit le client, en trois moments reliés par un trait
 * qui avance avec le défilement. Chaque scène est un vrai composant de la page commerce.
 */

const themeOf = (page: PublicPage) => buildPageModel(page).themeVars;
const pageUrl = (slug: string) => `${SITE_URL}/b/${slug}`;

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
      <div className={cn("tm-rise flex max-w-[27rem] flex-col gap-3", flip && "lg:order-last lg:ms-auto lg:ps-6")}>
        <h3 className="text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.12] font-[555] tracking-[-0.032em]">
          {title}
        </h3>
        <p className="text-[16.5px] leading-[1.5] text-text-secondary text-pretty">{text}</p>
      </div>
      <div className="tm-rise">{children}</div>
    </li>
  );
}

export function Doorstep() {
  return (
    <ol className="relative mt-8 lg:mt-10">
      <span
        aria-hidden="true"
        className="absolute top-14 bottom-16 left-[17px] w-[3px] overflow-hidden rounded-full bg-border-separator lg:top-0 lg:bottom-6 lg:left-1/2 lg:-translate-x-1/2"
      >
        <span className="tm-route block size-full origin-top bg-accent-solid" />
      </span>
      <Stop
        index={1}
        title="Il scanne votre vitrine"
        text="Même fermé, même le dimanche. Pas d'application à installer, la page s'ouvre en 3G."
      >
        <div
          style={themeOf(bakery)}
          className="relative mx-auto aspect-[5/4] w-full max-w-[28rem] overflow-hidden rounded-[30px] shadow-raised squircle"
        >
          {/* oxlint-disable-next-line nextjs/no-img-element -- photo WebP légère */}
          <img src={bakery.gallery[0].url} alt="" loading="lazy" className="size-full object-cover" />
          <span className="absolute right-5 bottom-5 rounded-[22px] bg-paper p-3.5 text-text-on-paper shadow-raised">
            <QrMini url={pageUrl(bakery.slug)} className="size-[112px]" />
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
          style={themeOf(ndole)}
          className="mx-auto w-full max-w-[28rem] rounded-[30px] bg-bg-surface p-6 shadow-raised"
        >
          <WeekBand hours={ndole.hours} timezone={ndole.timezone} />
        </div>
      </Stop>
      <Stop
        index={3}
        title="Il trouve la porte"
        text="« En face de la pharmacie, après la station. » Vos repères, dessinés, et la course Yango avec l'adresse déjà remplie."
      >
        <div style={themeOf(bakery)} className="mx-auto flex w-full max-w-[28rem] flex-col gap-2.5">
          <LandmarkPlan
            page={bakery}
            mark={<ShopMark page={bakery} />}
            className="aspect-[5/4] w-full rounded-[30px] shadow-raised squircle"
          />
          <a
            href={yangoRideUrl(bakery.geo)}
            rel="noopener noreferrer"
            aria-label="Y aller en Yango. Position d'exemple"
            className="flex h-14 items-center gap-3 rounded-full bg-bg-surface ps-2 pe-5 text-[16px] font-[540] shadow-(--shadow-border) transition-[scale,box-shadow] duration-200 ease-out hover:shadow-(--shadow-border-hover) pressed:scale-[0.98]"
          >
            <YangoLogo className="size-10 rounded-full" />
            <span className="flex-1">Y aller</span>
            <span className="text-[14px] font-normal whitespace-nowrap text-text-tertiary">
              Position d&apos;exemple
            </span>
          </a>
        </div>
      </Stop>
    </ol>
  );
}
