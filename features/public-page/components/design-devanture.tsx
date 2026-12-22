import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { RouteIcon } from "@solar-icons/react/linear/route";
import type { PageModel } from "../model";
import type { PublicPage } from "../types";
import { fcfa } from "../utils";
import { TopBar } from "./actions";
import { Awning } from "./awning";
import { HangingSign } from "./hanging-sign";
import { LiveLine, LiveRing } from "./live";
import { ShopMark } from "./marks";
import { OrderButton } from "./order";
import { PageTabs } from "./page-tabs";
import { buildTabs, CoverPhoto, PageFooter } from "./panels";

/*
 * « Devanture ». On arrive devant la boutique : l'auvent aux couleurs du commerce, la photo
 * derrière, l'enseigne Ouvert qui pend et dit vrai à la minute. La photo se fond dans la
 * page ; le nom est posé dans la zone fondue, le logo rond chevauche.
 */

export function DesignDevanture({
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
  const prices = (page.services ?? []).map((service) => service.price);
  const nearest = page.landmarks?.[0];
  const facts = [
    prices.length > 0 ? { value: `Dès ${fcfa(Math.min(...prices))}`, label: page.servicesTitle ?? "Articles" } : null,
    nearest ? { value: nearest.name, label: nearest.say } : { value: page.city, label: "Ville" },
  ].filter((fact) => fact !== null);
  return (
    <>
      <TopBar
        page={page}
        pageUrl={pageUrl}
        mark={<ShopMark page={page} />}
        className="[&_button]:mt-[3.75rem] data-[collapsed=true]:[&_button]:mt-0 @3xl/page:[--page-width:60rem]"
      />
      <div className="relative h-[372px] overflow-hidden @3xl/page:h-[460px]">
        <div className="tm-cover absolute inset-0 mask-[linear-gradient(180deg,#000_46%,transparent_97%)]">
          <CoverPhoto page={page} />
          <span className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent via-45% to-transparent" />
        </div>
        <Awning />
        {page.hours.length > 0 ? (
          <HangingSign
            hours={page.hours}
            timezone={page.timezone}
            className="absolute top-[calc(var(--safe-top,0px)+46px)] left-5 @3xl/page:left-[max(1.25rem,calc(50%-29rem))]"
          />
        ) : null}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-(--page-width) @3xl/page:grid @3xl/page:max-w-[60rem] @3xl/page:grid-cols-[21rem_minmax(0,1fr)] @3xl/page:gap-x-14 @3xl/page:px-5">
        <header className="-mt-[104px] px-5 @3xl/page:sticky @3xl/page:top-20 @3xl/page:self-start @3xl/page:px-0">
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0 pb-1">
              <Title
                data-title=""
                className="tm-enter text-[38px] leading-[1.02] font-[580] tracking-[-0.04em] text-balance"
              >
                {page.name}
              </Title>
            </div>
            <LiveRing hours={page.hours} timezone={page.timezone} className="tm-enter size-[104px] shrink-0 [--i:1]">
              <span className="grid size-full place-items-center overflow-hidden rounded-full bg-bg-surface text-(--page-accent-text)">
                <ShopMark page={page} />
              </span>
            </LiveRing>
          </div>
          <p className="tm-enter mt-2 text-[15.5px] text-text-secondary [--i:1]">{model.subtitle}</p>

          <dl className="tm-enter mt-5 flex items-stretch gap-6 [--i:2]">
            {facts.map((fact) => (
              <div key={fact.label} className="flex min-w-0 flex-col-reverse">
                <dt className="truncate text-[13.5px] text-text-secondary">{fact.label}</dt>
                <dd className="truncate text-[17px] font-[560] tracking-[-0.015em]">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="tm-enter mt-5 flex gap-2 [--i:3]">
            <OrderButton main page={page} className="h-[50px] flex-1 px-5 text-[16px]" idleLabel="WhatsApp" />
            {[
              model.telHref ? { href: model.telHref, label: "Appeler", icon: <PhoneIcon /> } : null,
              model.mapsHref ? { href: model.mapsHref, label: "Itinéraire", icon: <RouteIcon /> } : null,
            ]
              .filter((item) => item !== null)
              .map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={item.label}
                  className="grid size-[50px] shrink-0 place-items-center rounded-full bg-bg-fill transition-[scale,background-color] duration-200 ease-out hover:bg-bg-fill-strong pressed:scale-[0.94] [--solar-stroke-width:1.75] [&_svg]:size-[21px]"
                >
                  {item.icon}
                </a>
              ))}
          </div>
          {page.tagline ? (
            <p className="tm-enter mt-4 text-[15.5px] leading-[1.45] text-pretty [--i:4]">{page.tagline}</p>
          ) : null}
          <p className="tm-enter mt-2 hidden text-[14.5px] text-text-secondary [--i:5] @3xl/page:block">
            <LiveLine hours={page.hours} timezone={page.timezone} />
          </p>
        </header>

        <div className="tm-enter mt-6 [--i:5] @3xl/page:mt-0">
          <PageTabs
            label={`Rubriques de ${page.name}`}
            look="pill"
            syncUrl={!embedded}
            idPrefix={embedded ? `tel-${page.slug}-` : ""}
            barClassName="top-[calc(var(--safe-top,0px)+3.5rem)] bg-bg-page px-4 py-2 @3xl/page:px-0"
            panelClassName="px-5 pt-4 @3xl/page:px-0"
            tabs={buildTabs(page, model, "devanture", { plain: embedded })}
          >
            <PageFooter page={page} />
          </PageTabs>
        </div>
      </div>
    </>
  );
}
