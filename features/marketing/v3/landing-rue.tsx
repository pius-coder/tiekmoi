import { NdopUnderline } from "@/components/ui/ndop";
import { hero } from "@/features/marketing/content";
import { RotatingWord } from "@/features/marketing/rotating-word";
import { cn } from "@/lib/utils";
import { display, HeroButtons, heroLead, lead, SectionHead, ShopScreen, shopData, shops } from "./shared";
import { Storefront } from "./storefront";
import { OrderScene } from "./order-scene";
import { PhoneStage } from "./phone-stage";
import { Street } from "./street";
import "./landing-v3.css";

/*
 * Direction « La rue ». Trois devantures de Douala et de Yaoundé, faites de vrais composants
 * et de vraies photos. On touche une boutique, sa page s'ouvre dans le téléphone. Le thème
 * sombre fait tomber la nuit et allume les vitrines.
 */
export function LandingRue() {
  return (
    <main className="relative overflow-x-clip">
      <section
        aria-labelledby="hero-title"
        className="relative isolate bg-[linear-gradient(180deg,light-dark(oklch(0.93_0.03_250),oklch(0.15_0.03_275))_0%,light-dark(oklch(0.965_0.018_80),oklch(0.21_0.045_290))_72%,light-dark(oklch(0.95_0.035_70),oklch(0.27_0.06_30))_100%)]"
      >
        <div className="mx-auto w-full max-w-6xl px-5 pt-24 pb-4 sm:px-6 lg:pt-28 lg:pb-16">
          <div className="max-w-[41rem] lg:pe-6">
            <h1 id="hero-title" className={cn(display, "v3-enter")}>
              <span className="block">{hero.title.before}</span>{" "}
              <span className="block whitespace-nowrap">
                <NdopUnderline>
                  <RotatingWord words={hero.words} />
                </NdopUnderline>
                {hero.title.after.slice(0, 1)}
              </span>{" "}
              <span className="block">{hero.title.after.slice(2)}</span>
            </h1>
            <p className={cn(lead, "v3-enter mt-6 max-w-[33rem] [--i:1]")}>{heroLead}</p>
            <HeroButtons className="v3-enter mt-8 [--i:2]" />
          </div>
        </div>
        <div id="exemple" className="scroll-mt-20">
          <Street
            start={1}
            shops={shops.map(({ slug, design }, index) => {
              const { page, style } = shopData(slug);
              return {
                key: slug,
                name: page.name,
                style,
                front: <Storefront page={page} door={index === 1 ? "left" : "right"} />,
                phone: (
                  <PhoneStage
                    className="[--phone-w:286] lg:[--phone-w:322]"
                    statusBarClassName={design === "quartier" ? undefined : "text-white"}
                    distance={760}
                  >
                    <ShopScreen slug={slug} design={design} />
                  </PhoneStage>
                ),
              };
            })}
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-6 lg:py-32" style={shopData("le-ndole-d-or").style}>
        <SectionHead
          title="La commande s'écrit toute seule."
          text="Le client touche ce qu'il veut, WhatsApp s'ouvre avec le message prêt. Vous n'avez plus qu'à répondre oui. Essayez."
        />
        <div className="v3-rise mt-10 lg:mt-12">
          <OrderScene page={shopData("le-ndole-d-or").page} initial={{ ndole: 2, jus: 1 }} />
        </div>
      </section>
    </main>
  );
}
