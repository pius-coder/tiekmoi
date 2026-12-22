import { cn } from "@/lib/utils";
import type { PageModel } from "../model";
import type { PublicPage } from "../types";
import { TopBar } from "./actions";
import { LandmarkPlan } from "./landmark-plan";
import { PhotoThumb } from "./lightbox";
import { ShopMark } from "./marks";
import { OrderButton } from "./order";
import { PageTabs } from "./page-tabs";
import { buildTabs, CoverPhoto, PageFooter } from "./panels";
import { QrMini } from "./qr-mini";
import { tabIcons } from "./tab-icons";
import { tile } from "./tile";
import { CallTile, DialTile, FlipCard } from "./widgets";

/*
 * « Comptoir ». Tout est posé devant le client, comme des widgets d'iPhone : le cadran des
 * heures, les tirages photo en éventail, le plan, la carte de visite qui se retourne sur le
 * QR code. Identité au centre ; aucune ligne de texte ne sert à dire ce qu'un objet montre.
 */

export function DesignComptoir({
  page,
  model,
  pageUrl,
  embedded = false,
}: {
  page: PublicPage;
  model: PageModel;
  pageUrl: string;
  embedded?: boolean;
}) {
  const Title = embedded ? "p" : "h1";
  const fan = page.gallery.slice(0, 3);
  return (
    <>
      <TopBar
        page={page}
        pageUrl={pageUrl}
        mark={<ShopMark page={page} />}
        className="@3xl/page:[--page-width:64rem]"
      />
      <div className="relative h-[290px] overflow-hidden @3xl/page:h-[340px]">
        <div className="tm-cover absolute inset-0 mask-[linear-gradient(180deg,#000_30%,transparent_96%)]">
          <CoverPhoto page={page} small={embedded} />
          <span className="absolute inset-0 bg-linear-to-b from-black/25 to-transparent to-40%" />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-(--page-width) px-3.5 @3xl/page:grid @3xl/page:max-w-[64rem] @3xl/page:grid-cols-[25rem_minmax(0,1fr)] @3xl/page:gap-x-12 @3xl/page:px-5">
        <div className="@3xl/page:sticky @3xl/page:top-16 @3xl/page:self-start">
          <header className="-mt-[122px] flex flex-col items-center text-center">
            <span className="tm-enter grid size-[92px] place-items-center rounded-full bg-bg-surface text-(--page-accent-text) shadow-raised">
              <ShopMark page={page} />
            </span>
            <Title
              data-title=""
              className="mt-3.5 text-[31px] leading-[1.06] font-[570] tracking-[-0.035em] text-balance"
            >
              {page.name}
            </Title>
            <p className="tm-enter mt-1.5 max-w-[19rem] text-[15px] leading-[1.42] text-text-secondary text-pretty [--i:2]">
              {page.tagline}
            </p>
          </header>

          <div className="tm-enter mt-5 grid grid-cols-2 gap-2.5 [--i:3]">
            <OrderButton
              main
              page={page}
              className="col-span-2 h-[52px] px-5 text-[16.5px]"
              idleLabel="Écrire sur WhatsApp"
            />
            {page.hours.length > 0 ? (
              <DialTile hours={page.hours} timezone={page.timezone} className="aspect-square" />
            ) : null}
            <div className={cn(tile, page.hours.length > 0 ? "aspect-square" : "col-span-2 h-[190px]")}>
              {fan.map((photo, index) => (
                <PhotoThumb
                  key={photo.url}
                  index={index}
                  primary={false}
                  sizes="160px"
                  className={cn(
                    "absolute top-[13%] left-1/2 aspect-[4/5] h-[66%] w-auto -translate-x-1/2 rounded-[14px] shadow-raised ring-[3px] ring-bg-surface transition-[rotate,translate,scale] duration-500 ease-spring",
                    [
                      "z-10",
                      "-ms-[15%] -rotate-[9deg] hover:-translate-y-1",
                      "ms-[15%] rotate-[9deg] hover:-translate-y-1",
                    ][index],
                  )}
                />
              ))}
              <a
                href="#images"
                className="absolute inset-x-0 bottom-0 z-10 flex items-baseline justify-between bg-linear-to-t from-bg-surface from-55% to-transparent px-3.5 pt-8 pb-3"
              >
                <span className="text-[16px] font-[550]">Images</span>
                <span className="text-[13.5px] text-text-secondary tabular">{page.gallery.length}</span>
              </a>
            </div>
            {page.address && page.landmarks && page.landmarks.length > 0 ? (
              <a href="#acces" className={cn(tile, "col-span-2 h-[148px] pressed:scale-[0.99]")}>
                <LandmarkPlan
                  page={page}
                  mark={<ShopMark page={page} />}
                  className="absolute inset-0 rounded-[inherit]"
                  labels={false}
                />
                <span className="absolute inset-x-2 bottom-2 flex items-center rounded-full bg-bg-surface/92 px-3.5 py-2 text-[14px] font-[530]">
                  <span className="truncate">{page.address}</span>
                </span>
              </a>
            ) : null}
            {model.telHref && page.phone ? (
              <CallTile href={model.telHref} phone={page.phone} className="h-[132px]" />
            ) : null}
            <FlipCard
              className={cn("h-[132px]", !model.telHref && "col-span-2")}
              front={
                <span className="flex size-full flex-col justify-between bg-(--page-accent-panel) p-3.5 text-(--page-accent-ink)">
                  <span className="grid size-10 place-items-center">
                    <ShopMark page={page} className="size-full" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[16px] font-[550]">Carte de visite</span>
                    <span className="text-[13px] opacity-80">Retourner</span>
                  </span>
                </span>
              }
              back={
                <span className="grid size-full place-items-center bg-paper p-2.5">
                  <QrMini url={pageUrl} className="h-full text-text-on-paper" />
                </span>
              }
            />
          </div>
        </div>

        <div className="tm-enter mt-3 [--i:5] @3xl/page:mt-4">
          <PageTabs
            label={`Rubriques de ${page.name}`}
            look="tile"
            syncUrl={!embedded}
            idPrefix={embedded ? `tel-${page.slug}-` : ""}
            barClassName="top-[calc(var(--safe-top,0px)+3.5rem)] -mx-3.5 bg-bg-page px-3.5 py-2 @3xl/page:mx-0 @3xl/page:px-0"
            panelClassName="px-1 pt-4"
            tabs={buildTabs(page, model, "comptoir", { icons: tabIcons, plain: embedded })}
          >
            <PageFooter page={page} />
          </PageTabs>
        </div>
      </div>
    </>
  );
}
