import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { RouteIcon } from "@solar-icons/react/linear/route";
import { cn } from "@/lib/utils";
import type { PageModel } from "../model";
import { TopBar } from "./actions";
import type { PageV3 } from "./data";
import { LandmarkPlan } from "./landmark-plan";
import { PhotoThumb } from "./lightbox";
import { LiveLine } from "./live";
import { ShopMark } from "./marks";
import { OrderButton } from "./order";
import { PageTabs } from "./page-tabs";
import { AboutPanel, AccessPanel, HoursPanel, PageFooter, PhotosPanel, ServicesPanel } from "./panels";

/*
 * « Le quartier ». La couverture est un plan : le trajet se trace jusqu'à la porte, les
 * repères du quartier sont nommés. L'adresse se dit comme on la dit vraiment. Mise en page
 * de texte, filets fins, onglets soulignés : la plus calme des trois.
 */

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function DesignQuartier({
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
  const [near, ...others] = page.extra.landmarks;
  const strip = page.extra.photos.slice(0, 5);
  return (
    <div className="@3xl/page:grid @3xl/page:min-h-dvh @3xl/page:grid-cols-[minmax(0,1fr)_minmax(27rem,34rem)]">
      <div className="relative h-[352px] @3xl/page:sticky @3xl/page:top-0 @3xl/page:h-dvh">
        <LandmarkPlan
          spacious
          extra={page.extra}
          name={page.name}
          mark={<ShopMark page={page} />}
          className="absolute inset-0 mask-[linear-gradient(180deg,#000_72%,transparent)] @3xl/page:mask-none"
        />
      </div>

      <div className="relative @3xl/page:bg-bg-page @3xl/page:shadow-raised">
        <TopBar
          page={page}
          pageUrl={pageUrl}
          overlay="surface"
          mark={<ShopMark page={page} />}
          className="-mt-[352px] mb-[352px] @3xl/page:m-0"
        />
        <header className="px-5 pt-1 @3xl/page:px-8 @3xl/page:pt-20">
          <p className="v3-enter text-[15px] text-text-secondary">
            <LiveLine hours={page.hours} timezone={page.timezone} />
          </p>
          <h1
            data-title=""
            className="v3-enter mt-2 text-[35px] leading-[1.04] font-[560] tracking-[-0.04em] text-balance [--i:1]"
          >
            {page.name}
          </h1>
          <p className="v3-enter mt-3 text-[17px] leading-[1.45] text-pretty text-text-secondary [--i:2]">
            {near.say}, <span className="text-text-primary">{near.name}</span>.{" "}
            {others.map((spot, index) => (
              <span key={spot.name}>
                {index === 0 ? spot.say : spot.say.toLowerCase()} :{" "}
                <span className="text-text-primary">{spot.name}</span>
                {index < others.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>

          <div className="v3-enter mt-5 grid grid-cols-2 gap-2 [--i:3]">
            <OrderButton
              main
              page={page}
              className="col-span-2 h-[50px] px-5 text-[16px]"
              idleLabel="Écrire sur WhatsApp"
            />
            {[
              model.mapsHref ? { href: model.mapsHref, label: "Y aller", icon: <RouteIcon />, out: true } : null,
              model.telHref ? { href: model.telHref, label: "Appeler", icon: <PhoneIcon />, out: false } : null,
            ]
              .filter((item) => item !== null)
              .map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.out ? external : {})}
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-bg-surface ps-3.5 pe-4 text-[15.5px] font-[530] shadow-(--shadow-border) transition-[scale,box-shadow] duration-200 ease-out hover:shadow-(--shadow-border-hover) pressed:scale-[0.97] [--solar-stroke-width:1.75] [&_svg]:size-[19px]"
                >
                  {item.icon}
                  {item.label}
                </a>
              ))}
          </div>
        </header>

        {strip.length > 0 ? (
          <div className="v3-enter mt-5 flex snap-x gap-2 overflow-x-auto scroll-px-5 px-5 pb-1 [--i:4] [scrollbar-width:none] @3xl/page:scroll-px-8 @3xl/page:px-8">
            {strip.map((photo, index) => (
              <PhotoThumb
                key={photo.file}
                index={index}
                primary={false}
                sizes="160px"
                className={cn(
                  "h-[164px] shrink-0 snap-start rounded-[18px] squircle",
                  index === 0 ? "w-[212px]" : "w-[128px]",
                )}
              />
            ))}
          </div>
        ) : null}

        <div className="v3-enter mt-3 [--i:5]">
          <PageTabs
            label={`Rubriques de ${page.name}`}
            look="line"
            syncUrl={!embedded}
            idPrefix={embedded ? "tel-quartier-" : ""}
            barClassName="top-[calc(var(--safe-top,0px)+3.5rem)] bg-bg-page px-5 @3xl/page:px-8"
            panelClassName="px-5 pt-5 @3xl/page:px-8"
            tabs={[
              { id: "prestations", label: "Prestations", node: <ServicesPanel page={page} look="quartier" /> },
              { id: "images", label: "Images", node: <PhotosPanel page={page} look="quartier" /> },
              { id: "horaires", label: "Horaires", node: <HoursPanel page={page} /> },
              { id: "acces", label: "Accès", node: <AccessPanel page={page} model={model} plan={false} /> },
              { id: "a-propos", label: "À propos", node: <AboutPanel page={page} model={model} /> },
            ]}
          >
            <PageFooter />
          </PageTabs>
        </div>
      </div>
    </div>
  );
}
