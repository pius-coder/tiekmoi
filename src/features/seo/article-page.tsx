import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import type { Article, Block } from "@/content/types";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { NdopMotifGlyph, NdopTexture, type NdopMotif } from "@/components/ui/ndop";
import { SITE_URL } from "@/features/marketing/content";
import { JsonLd } from "@/features/marketing/json-ld";
import { WaitlistForm } from "@/features/waitlist/waitlist-form";
import { articleJsonLd, breadcrumbJsonLd, type Crumb, faqJsonLd, plainText } from "@/lib/seo/structured-data";
import { cn, formatCount } from "@/lib/utils";

/*
 * Gabarit des pages de contenu (secteurs, guides, comparatifs, outils, légal). Règles de
 * 10-seo §3 : la réponse dans le premier paragraphe, des tableaux et des listes, la date de
 * mise à jour visible, les recherches mesurées sourcées. Données structurées : fil
 * d'Ariane, article et FAQ, alignés sur le contenu affiché.
 */

const dateFormat = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** **gras** et [lien](/chemin) dans les chaînes de contenu. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        const bold = part.match(/^\*\*(.+)\*\*$/);
        if (bold) return <strong key={index} className="font-semibold text-text-primary">{bold[1]}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const external = /^https?:\/\//.test(link[2]);
          return (
            <a
              key={index}
              href={link[2]}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="font-medium text-accent-text underline decoration-accent-border underline-offset-4 hover:decoration-accent-text"
            >
              {link[1]}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-body text-text-secondary text-pretty">
          <Rich text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="flex flex-col gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-body text-text-secondary text-pretty">
              <NdopMotifGlyph motif="losange" className="mt-1.5 size-3.5 shrink-0 text-decor-strong" />
              <span>
                <Rich text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="flex flex-col gap-3">
          {block.items.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-[20px] bg-bg-surface p-4 shadow-(--shadow-border)">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-subtle text-headline text-accent-text tabular">
                {index + 1}
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-headline">{step.title}</span>
                <span className="text-callout text-text-secondary text-pretty">
                  <Rich text={step.text} />
                </span>
              </span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <figure className="flex flex-col gap-2">
          <div className="overflow-x-auto rounded-[20px] bg-bg-surface shadow-(--shadow-border)">
            <table className="w-full min-w-[32rem] text-start text-callout">
              <thead>
                <tr className="border-b border-border-separator">
                  {block.head.map((cell) => (
                    <th key={cell} scope="col" className="px-4 py-3 text-start text-subhead font-semibold text-text-secondary">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.join("|")} className="border-b border-border-separator last:border-b-0">
                    {row.map((cell, index) => (
                      <td
                        key={`${index}-${cell}`}
                        className={cn("px-4 py-3 align-top text-pretty", index === 0 ? "font-medium" : "text-text-secondary")}
                      >
                        <Rich text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? <figcaption className="text-footnote text-text-tertiary">{block.note}</figcaption> : null}
        </figure>
      );
    case "callout":
      return (
        <aside className="relative overflow-hidden rounded-[20px] bg-accent-subtle p-5">
          <NdopMotifGlyph motif="etoile" stitched className="absolute -top-3 -right-3 size-16 text-decor-strong opacity-40" />
          <p className="relative text-headline text-accent-text">{block.title}</p>
          <p className="relative mt-1 text-callout text-text-primary text-pretty">
            <Rich text={block.text} />
          </p>
        </aside>
      );
    case "demand": {
      const max = Math.max(...block.rows.map((row) => row.volume));
      return (
        <figure className="flex flex-col gap-2">
          <ul className="flex flex-col gap-1 rounded-[20px] bg-bg-surface p-2 shadow-(--shadow-border)">
            {block.rows.map((row) => (
              <li key={row.query} className="relative flex min-h-11 items-center gap-3 overflow-hidden rounded-[14px] px-3">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-1 left-1 rounded-[11px] bg-accent-subtle"
                  style={{ width: `calc(${Math.max(4, (row.volume / max) * 100)}% - 0.5rem)` }}
                />
                <span className="relative flex-1 text-callout">« {row.query} »</span>
                {row.difficulty !== undefined ? (
                  <span className="relative font-mono text-[11px] text-text-tertiary">KD {row.difficulty}</span>
                ) : null}
                <span className="relative min-w-14 text-end text-headline tabular">
                  {formatCount(row.volume)}
                </span>
              </li>
            ))}
          </ul>
          <figcaption className="text-footnote text-text-tertiary text-pretty">{block.note}</figcaption>
        </figure>
      );
    }
  }
}

export function ArticlePage({
  article,
  crumbs,
  motif = "losange",
  tool,
  extraGraph = [],
}: {
  article: Article;
  crumbs: Crumb[];
  motif?: NdopMotif;
  /** Nœuds schema.org en plus (WebApplication pour un outil). */
  extraGraph?: object[];
  /** Outil interactif placé juste après la réponse (pages /outils). */
  tool?: React.ReactNode;
}) {
  const path = crumbs[crumbs.length - 1].path;
  const graph = [
    breadcrumbJsonLd(SITE_URL, crumbs),
    articleJsonLd(SITE_URL, { title: article.title, description: article.description, path, updated: article.updated }),
    ...(article.faq?.length ? [faqJsonLd(article.faq.map((item) => ({ ...item, answer: plainText(item.answer) })))] : []),
    ...extraGraph,
  ];
  return (
    <main className="relative isolate overflow-x-clip">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />
      <NdopTexture corner="top-right" size={300} seed={article.slug.length + 3} strength={0.45} className="-z-10" />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-4 pt-8 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_15rem] lg:pt-12">
        <article className="flex min-w-0 flex-col gap-10">
          <header className="flex max-w-3xl flex-col gap-4">
            <nav aria-label="Fil d'Ariane">
              <ol className="flex flex-wrap items-center gap-1.5 text-footnote text-text-tertiary">
                {crumbs.map((crumb, index) => (
                  <li key={crumb.path} className="flex items-center gap-1.5">
                    {index > 0 ? <AltArrowRightIcon aria-hidden="true" className="size-3.5" /> : null}
                    {index < crumbs.length - 1 ? (
                      <a href={crumb.path} className="hover:text-text-primary">
                        {crumb.name}
                      </a>
                    ) : (
                      <span aria-current="page" className="text-text-secondary">
                        {crumb.name}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-accent-text uppercase">
              <NdopMotifGlyph motif={motif} className="size-4" />
              {article.eyebrow}
            </p>
            <h1 className="text-large-title text-balance sm:text-[2.75rem] sm:leading-[1.08]">{article.title}</h1>
            <p className="text-title-3 font-normal text-text-primary text-pretty">
              <Rich text={article.lead} />
            </p>
            <p className="text-footnote text-text-tertiary">
              Mis à jour le <time dateTime={article.updated}>{dateFormat.format(new Date(article.updated))}</time>
            </p>
          </header>
          {tool ? <div className="max-w-4xl">{tool}</div> : null}
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-titre`} className="flex max-w-3xl scroll-mt-24 flex-col gap-4">
              <h2 id={`${section.id}-titre`} className="text-title-2 text-balance">
                {section.heading}
              </h2>
              {section.blocks.map((block, index) => (
                <BlockView key={`${section.id}-${index}`} block={block} />
              ))}
            </section>
          ))}
          {article.faq?.length ? (
            <section id="questions" aria-labelledby="questions-titre" className="flex max-w-3xl scroll-mt-24 flex-col gap-4">
              <h2 id="questions-titre" className="text-title-2">
                Questions fréquentes
              </h2>
              <Accordion>
                {article.faq.map((item, index) => (
                  <AccordionItem key={item.question} value={`q${index}`} question={item.question}>
                    <Rich text={item.answer} />
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ) : null}
          {article.related?.length ? (
            <nav aria-label="À lire aussi" className="flex flex-col gap-2 lg:hidden">
              <h2 className="text-title-3">À lire aussi</h2>
              <ul className="flex flex-col overflow-hidden rounded-[20px] bg-bg-surface shadow-(--shadow-border)">
                {article.related.map((link) => (
                  <li key={link.href} className="border-b border-border-separator last:border-b-0">
                    <a href={link.href} className="flex min-h-12 items-center justify-between gap-3 px-4 text-callout">
                      {link.label}
                      <AltArrowRightIcon aria-hidden="true" className="size-4 text-text-tertiary" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          {article.cta !== "none" ? (
            <section aria-labelledby="attente-titre" className="flex max-w-3xl flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h2 id="attente-titre" className="text-title-2 text-balance">
                  Votre page tiekMoi, dès l&apos;ouverture
                </h2>
                <p className="text-body text-text-secondary text-pretty">
                  tiekMoi ouvre bientôt. Laissez votre email : vous serez parmi les premiers à créer votre page,
                  gratuitement.
                </p>
              </div>
              <WaitlistForm source={path.slice(1)} />
            </section>
          ) : null}
        </article>
        <aside className="hidden lg:block">
          <div className="sticky top-24 flex flex-col gap-6">
            <nav aria-label="Sommaire" className="flex flex-col gap-2">
              <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-text-tertiary uppercase">Sommaire</p>
              {article.sections.map((section) => (
                <a key={section.id} href={`#${section.id}`} className="text-subhead text-text-secondary hover:text-text-primary">
                  {section.heading}
                </a>
              ))}
              {article.faq?.length ? (
                <a href="#questions" className="text-subhead text-text-secondary hover:text-text-primary">
                  Questions fréquentes
                </a>
              ) : null}
            </nav>
            {article.related?.length ? (
              <nav aria-label="Pages liées" className="flex flex-col gap-2">
                <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-text-tertiary uppercase">
                  À lire aussi
                </p>
                {article.related.map((link) => (
                  <a key={link.href} href={link.href} className="text-subhead text-accent-text hover:underline">
                    {link.label}
                  </a>
                ))}
              </nav>
            ) : null}
          </div>
        </aside>
      </div>
    </main>
  );
}
