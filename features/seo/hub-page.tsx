import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import type { ContentFamily } from "@/content";
import { NdopMotifGlyph, NdopTexture } from "@/components/ui/ndop";
import { Shell, ShellCell } from "@/components/ui/shell";
import { SITE_URL } from "@/features/marketing/content";
import { JsonLd } from "@/features/marketing/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo/structured-data";
import { formatCount } from "@/lib/utils";

/** Page d'index d'une famille de contenus : une carte par page, avec la demande mesurée si elle existe. */
export function HubPage({ family }: { family: ContentFamily }) {
  const path = `/${family.key}`;
  const crumbs = [
    { name: "Accueil", path: "/" },
    { name: family.name, path },
  ];
  const itemList = {
    "@type": "ItemList",
    itemListElement: family.articles.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: article.title,
      url: `${SITE_URL}${path}/${article.slug}`,
    })),
  };
  return (
    <main className="relative isolate overflow-x-clip">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [breadcrumbJsonLd(SITE_URL, crumbs), itemList] }} />
      <NdopTexture corner="top-right" size={300} seed={family.key.length + 5} strength={0.45} className="-z-10" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pt-10 pb-20 sm:px-6 lg:pt-14">
        <header className="flex max-w-3xl flex-col gap-4">
          <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-accent-text uppercase">
            <NdopMotifGlyph motif={family.motif} className="size-4" />
            {family.name}
          </p>
          <h1 className="text-large-title text-balance sm:text-[2.75rem] sm:leading-[1.08]">{family.title}</h1>
          <p className="text-title-3 font-normal text-text-secondary text-pretty">{family.lead}</p>
        </header>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {family.articles.map((article) => {
            const demand = article.sections
              .flatMap((section) => section.blocks)
              .find((block) => block.type === "demand");
            const top = demand?.type === "demand" ? demand.rows[0] : undefined;
            return (
              <li key={article.slug}>
                <Shell radius={22} className="h-full">
                  <ShellCell className="group relative flex h-full flex-col gap-3 p-5 transition-[background-color] duration-200 hover:bg-bg-fill">
                    <h2 className="text-headline">
                      <a href={`${path}/${article.slug}`} className="after:absolute after:inset-0">
                        {article.title}
                      </a>
                    </h2>
                    <p className="flex-1 text-callout text-text-secondary text-pretty">{article.description}</p>
                    <p className="flex items-center justify-between gap-3 text-footnote text-text-tertiary">
                      {top && top.volume >= 100 ? (
                        <span>
                          « {top.query} » : {formatCount(top.volume)} recherches par mois
                        </span>
                      ) : (
                        <span>{article.eyebrow.split(" · ")[1]}</span>
                      )}
                      <AltArrowRightIcon
                        aria-hidden="true"
                        className="size-4 shrink-0 transition-[translate] duration-200 group-hover:translate-x-0.5"
                      />
                    </p>
                  </ShellCell>
                </Shell>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
