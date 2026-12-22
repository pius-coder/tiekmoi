import { QrCodeIcon } from "@solar-icons/react/bold/qr-code";
import type * as React from "react";
import { hero } from "@/features/marketing/content";
import { photoUrl } from "@/features/public-page/v3/data";
import { HangingSign } from "@/features/public-page/v3/hanging-sign";
import { ShopMark } from "@/features/public-page/v3/marks";
import { QrMini } from "@/features/public-page/v3/qr-mini";
import { tile } from "@/features/public-page/v3/tile";
import { DialTile, FlipCard } from "@/features/public-page/v3/widgets";
import { cn } from "@/lib/utils";
import { PhoneStage } from "./phone-stage";
import { ReceiptPrinter } from "./receipt";
import { display, HeroButtons, heroLead, lead, SectionHead, ShopScreen, shopData } from "./shared";
import "./landing-v3.css";

/*
 * Direction « Le comptoir ». Titre au centre, et tout ce qui traîne sur un comptoir autour du
 * téléphone : carte de visite, reçu, tirages photo, horaires, chevalet QR. En défilant, les
 * objets rejoignent l'écran : c'est la promesse du produit, montrée sans une phrase.
 */

function Placed({
  className,
  gx,
  gy,
  i,
  children,
}: {
  className?: string;
  /** Trajet jusqu'au téléphone quand on défile. */
  gx: string;
  gy: string;
  i: number;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("v3-gather absolute", className)} style={{ "--gx": gx, "--gy": gy } as React.CSSProperties}>
      <div className="v3-enter" style={{ "--i": i } as React.CSSProperties}>
        {children}
      </div>
    </div>
  );
}

function Print({ slug, file, className }: { slug: string; file?: string; className?: string }) {
  if (!file) return null;
  return (
    <>
      {/* oxlint-disable-next-line nextjs/no-img-element -- photo WebP légère */}
      <img
        src={photoUrl(slug, file, 480)}
        alt=""
        className={cn("rounded-[14px] object-cover shadow-raised ring-[5px] ring-white", className)}
      />
    </>
  );
}

export function LandingComptoir() {
  const { page, style, url } = shopData("patisserie-saint-michel");
  const photos = page.extra.photos;
  return (
    <main className="relative overflow-x-clip">
      <section aria-labelledby="hero-title" className="relative isolate pt-28 text-center lg:pt-32" style={style}>
        <div className="relative z-20 mx-auto max-w-[56rem] px-5">
          <h1 id="hero-title" className={cn(display, "v3-enter text-balance")}>
            {hero.title.before} {hero.title.accent}
            {hero.title.after.replace(" QR code.", "")}{" "}
            <span className="whitespace-nowrap">
              <span
                aria-hidden="true"
                className="me-[0.12em] inline-grid size-[0.82em] -translate-y-[0.02em] -rotate-6 place-items-center rounded-[0.21em] bg-accent-solid align-middle text-text-on-accent shadow-raised"
              >
                <QrCodeIcon style={{ width: "0.54em", height: "0.54em" }} />
              </span>
              QR code.
            </span>
          </h1>
          <p className={cn(lead, "v3-enter mx-auto mt-6 max-w-[35rem] [--i:1]")}>{heroLead}</p>
          <HeroButtons className="v3-enter mt-8 justify-center [--i:2]" />
        </div>

        {/* Le comptoir. */}
        <div id="exemple" className="relative mx-auto mt-14 h-[646px] max-w-[74rem] scroll-mt-20 lg:mt-16 lg:h-[720px]">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-[310px] bottom-0 -z-10 mx-[calc(50%-50vw)] border-t border-border-separator bg-[linear-gradient(180deg,light-dark(oklch(0.985_0.003_263),oklch(0.2_0.014_268)),var(--color-bg-page)_78%)]"
          />
          <Placed
            gx="38vw"
            gy="150px"
            i={4}
            className="top-[214px] left-[max(-3.2rem,calc(50%-33rem))] w-[168px] -rotate-[7deg] lg:top-[120px] lg:w-[208px]"
          >
            <FlipCard
              className="h-[104px] w-full lg:h-[128px]"
              front={
                <span className="flex size-full flex-col justify-between bg-(--page-accent) p-4 text-start text-(--page-accent-ink)">
                  <ShopMark page={page} className="size-9" />
                  <span className="text-[14px] leading-tight font-[540] lg:text-[16px]">{page.name}</span>
                </span>
              }
              back={
                <span className="grid size-full place-items-center bg-white p-2.5">
                  <QrMini url={url} className="h-full text-(--page-accent)" />
                </span>
              }
            />
          </Placed>
          <Placed
            gx="26vw"
            gy="-40px"
            i={6}
            className="top-[420px] left-[max(-4rem,calc(50%-31rem))] rotate-[4deg] max-lg:hidden"
          >
            <DialTile hours={page.hours} timezone={page.timezone} className="size-[178px] text-start" />
          </Placed>
          <Placed gx="14vw" gy="60px" i={5} className="top-[40px] left-[calc(50%-20rem)] max-lg:hidden">
            <Print slug={page.slug} file={photos[1]?.file} className="h-[176px] w-[138px] rotate-[6deg]" />
          </Placed>
          <Placed gx="-26vw" gy="80px" i={5} className="top-[30px] left-[calc(50%+13.5rem)] max-lg:hidden">
            <Print slug={page.slug} file={photos[2]?.file} className="h-[150px] w-[190px] -rotate-[5deg]" />
          </Placed>
          <Placed
            gx="-34vw"
            gy="-20px"
            i={7}
            className="top-[236px] right-[max(-2.6rem,calc(50%-34rem))] rotate-[3deg] max-lg:scale-[0.78] lg:top-[238px]"
          >
            <ReceiptPrinter page={page} />
          </Placed>
          <Placed gx="-16vw" gy="-170px" i={8} className="right-[calc(50%-20.5rem)] bottom-6 max-lg:hidden">
            <div className="flex flex-col items-center rounded-[18px] bg-white p-3 pb-2.5 text-(--page-accent) shadow-raised">
              <QrMini url={url} className="size-[96px]" />
              <span className="mt-2 text-[12.5px] font-[560] text-black">Scannez-moi</span>
            </div>
          </Placed>
          <div className="absolute inset-x-0 top-0 z-10 mx-auto w-max">
            <div className="v3-phone-in">
              <PhoneStage className="[--phone-w:296] lg:[--phone-w:330]" statusBarClassName="text-white" distance={820}>
                <ShopScreen slug={page.slug} design="comptoir" />
              </PhoneStage>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-6 lg:py-32" style={style}>
        <SectionHead title="Chaque objet du comptoir a sa place dans la page." />
        <div className="v3-rise mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {[
            {
              title: "La pancarte",
              text: "Ouvert, fermé, à la minute près. Personne ne se déplace pour rien.",
              art: <HangingSign hours={page.hours} timezone={page.timezone} />,
            },
            {
              title: "L'album",
              text: "Vos vraies photos, en grand, qui se balaient du doigt.",
              art: <Print slug={page.slug} file={photos[0]?.file} className="h-[128px] w-[176px] -rotate-3" />,
            },
            {
              title: "La carte de visite",
              text: "Le numéro s'enregistre dans le téléphone du client, en un geste.",
              art: (
                <span className="flex h-[108px] w-[180px] rotate-2 flex-col justify-between rounded-[18px] bg-(--page-accent) p-4 text-(--page-accent-ink) shadow-raised">
                  <ShopMark page={page} className="size-8" />
                  <span className="text-[14px] font-[540]">{page.phone}</span>
                </span>
              ),
            },
            {
              title: "Le chevalet",
              text: "Un QR code pour la vitrine, un autre pour les flyers.",
              art: (
                <span className="rounded-[18px] bg-white p-3 text-(--page-accent) shadow-raised">
                  <QrMini url={url} className="size-[104px]" />
                </span>
              ),
            },
          ].map((item) => (
            <article key={item.title} className={cn(tile, "flex flex-col rounded-[30px]")}>
              <div className="grid h-[212px] place-items-center bg-[radial-gradient(90%_80%_at_50%_30%,transparent,color-mix(in_oklab,var(--color-bg-fill)_60%,transparent))]">
                {item.art}
              </div>
              <div className="flex flex-col gap-1.5 p-5 pt-4">
                <h3 className="text-[18px] font-[550] tracking-[-0.015em]">{item.title}</h3>
                <p className="text-[15px] leading-[1.45] text-text-secondary text-pretty">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
