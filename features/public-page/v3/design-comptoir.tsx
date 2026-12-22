import { BagHeartIcon } from "@solar-icons/react/linear/bag-heart";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { ShopIcon } from "@solar-icons/react/linear/shop";
import { cn } from "@/lib/utils";
import type { PageModel } from "../model";
import { TopBar } from "./actions";
import type { PageV3 } from "./data";
import { LandmarkPlan } from "./landmark-plan";
import { PhotoThumb } from "./lightbox";
import { ShopMark } from "./marks";
import { OrderButton } from "./order";
import { PageTabs } from "./page-tabs";
import { AboutPanel, AccessPanel, CoverPhoto, HoursPanel, PageFooter, PhotosPanel, ServicesPanel } from "./panels";
import { QrMini } from "./qr-mini";
import { tile } from "./tile";
import { CallTile, DialTile, FlipCard } from "./widgets";

/*
 * « Le comptoir ». Tout est posé devant le client, comme des widgets d'iPhone : le cadran des
 * heures, les tirages photo en éventail, le plan, la carte de visite qui se retourne sur le
 * QR code. Identité au centre ; aucune ligne de texte ne sert à dire ce qu'un objet montre.
 */

export function DesignComptoir({
  page,
  model,
  pageUrl,
  embedded = false,
}: {
  page: PageV3;
  model: PageModel;
  pageUrl: string;
  embedded?: boolean;
}) {
  const fan = page.extra.photos.slice(0, 3);
  return (
    <>
      <TopBar
        page={page}
        pageUrl={pageUrl}
        mark={<ShopMark page={page} />}
        className="@3xl/page:[--page-width:64rem]"
      />
      <div className="relative h-[290px] overflow-hidden @3xl/page:h-[340px]">
        <div className="v3-cover absolute inset-0 mask-[linear-gradient(180deg,#000_30%,transparent_96%)]">
          <CoverPhoto page={page} />
          <span className="absolute inset-0 bg-linear-to-b from-black/25 to-transparent to-40%" />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-(--page-width) px-3.5 @3xl/page:grid @3xl/page:max-w-[64rem] @3xl/page:grid-cols-[25rem_minmax(0,1fr)] @3xl/page:gap-x-12 @3xl/page:px-5">
        <div className="@3xl/page:sticky @3xl/page:top-16 @3xl/page:self-start">
          <header className="-mt-[122px] flex flex-col items-center text-center">
            <span className="v3-enter grid size-[92px] place-items-center rounded-full bg-bg-surface text-(--page-accent-text) shadow-raised">
              <ShopMark page={page} />
            </span>
            <h1
              data-title=""
              className="v3-enter mt-3.5 text-[31px] leading-[1.06] font-[570] tracking-[-0.035em] text-balance [--i:1]"
            >
              {page.name}
            </h1>
            <p className="v3-enter mt-1.5 max-w-[19rem] text-[15px] leading-[1.42] text-text-secondary text-pretty [--i:2]">
              {page.tagline}
            </p>
          </header>

          <div className="v3-enter mt-5 grid grid-cols-2 gap-2.5 [--i:3]">
            <OrderButton
              main
              page={page}
              className="col-span-2 h-[52px] px-5 text-[16.5px]"
              idleLabel="Écrire sur WhatsApp"
            />
            <DialTile hours={page.hours} timezone={page.timezone} className="aspect-square" />
            <div className={cn(tile, "aspect-square")}>
              {fan.map((photo, index) => (
                <PhotoThumb
                  key={photo.file}
                  index={index}
                  primary={false}
                  sizes="160px"
                  className={cn(
                    "absolute top-[13%] left-1/2 aspect-[4/5] w-[52%] -translate-x-1/2 rounded-[14px] shadow-raised ring-[3px] ring-bg-surface transition-[rotate,translate,scale] duration-500 ease-spring",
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
                <span className="text-[13.5px] text-text-secondary tabular">{page.extra.photos.length}</span>
              </a>
            </div>
            <a href="#acces" className={cn(tile, "col-span-2 h-[148px] pressed:scale-[0.99]")}>
              <LandmarkPlan
                extra={page.extra}
                name={page.name}
                mark={<ShopMark page={page} />}
                className="absolute inset-0 rounded-[inherit]"
                labels={false}
              />
              <span className="absolute inset-x-2 bottom-2 flex items-center rounded-full bg-bg-surface/92 px-3.5 py-2 text-[14px] font-[530]">
                <span className="truncate">{page.address}</span>
              </span>
            </a>
            {model.telHref && page.phone ? (
              <CallTile href={model.telHref} phone={page.phone} className="h-[132px]" />
            ) : null}
            <FlipCard
              className="h-[132px]"
              front={
                <span className="flex size-full flex-col justify-between bg-(--page-accent) p-3.5 text-(--page-accent-ink)">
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
                <span className="grid size-full place-items-center bg-white p-2.5">
                  <QrMini url={pageUrl} className="h-full text-(--page-accent)" />
                </span>
              }
            />
          </div>
        </div>

        <div className="v3-enter mt-3 [--i:5] @3xl/page:mt-4">
          <PageTabs
            label={`Rubriques de ${page.name}`}
            look="tile"
            syncUrl={!embedded}
            idPrefix={embedded ? "tel-comptoir-" : ""}
            barClassName="top-[calc(var(--safe-top,0px)+3.5rem)] -mx-3.5 bg-bg-page px-3.5 py-2 @3xl/page:mx-0 @3xl/page:px-0"
            panelClassName="px-1 pt-4"
            tabs={[
              {
                id: "commander",
                label: "Commander",
                icon: <BagHeartIcon />,
                node: <ServicesPanel page={page} look="comptoir" />,
              },
              {
                id: "images",
                label: "Images",
                icon: <GalleryIcon />,
                node: <PhotosPanel page={page} look="comptoir" />,
              },
              { id: "horaires", label: "Horaires", icon: <ClockCircleIcon />, node: <HoursPanel page={page} /> },
              { id: "acces", label: "Accès", icon: <MapPointIcon />, node: <AccessPanel page={page} model={model} /> },
              { id: "a-propos", label: "À propos", icon: <ShopIcon />, node: <AboutPanel page={page} model={model} /> },
            ]}
          >
            <PageFooter />
          </PageTabs>
        </div>
      </div>
    </>
  );
}
