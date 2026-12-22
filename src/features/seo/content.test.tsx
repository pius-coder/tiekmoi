import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GET as llms } from "@/app/llms.txt/route";
import sitemap from "@/app/sitemap";
import { type ContentFamily, families, legal } from "@/content";
import type { Article } from "@/content/types";
import { SITE_URL } from "@/features/marketing/content";
import { getPublicPageBySlug } from "@/features/public-page/demo-pages";
import { ArticlePage } from "./article-page";
import { HubPage } from "./hub-page";

/* Les contenus SEO sont des données : on vérifie qu'ils sont vrais (volumes de keywords.csv),
   reliés (aucun lien mort) et bien annoncés (sitemap, llms.txt, JSON-LD). */

const all: { family: string; article: Article }[] = [
  ...families.flatMap((family) => family.articles.map((article) => ({ family: family.key as string, article }))),
  ...legal.map((article) => ({ family: "legal", article })),
];

const measured = new Map(
  readFileSync("seo/keywords.csv", "utf8")
    .split("\n")
    .slice(1)
    .map((line) => line.split(","))
    .map(([keyword, volume, difficulty]) => [keyword, { volume, difficulty }] as const),
);

const routes = new Set([
  "/",
  "/tarifs",
  "/inscription",
  "/connexion",
  ...families.map((family) => `/${family.key}`),
  ...all.map(({ family, article }) => `/${family}/${article.slug}`),
]);

function renderArticle(family: string, article: Article) {
  return render(
    <ArticlePage
      article={article}
      crumbs={[
        { name: "Accueil", path: "/" },
        { name: article.title, path: `/${family}/${article.slug}` },
      ]}
    />,
  );
}

describe("Contenus SEO", () => {
  it("couvre l'ensemble de lancement de 10-seo §9 : 3 outils, 5 secteurs, 3 guides, 2 comparatifs", () => {
    const count = Object.fromEntries(families.map((family) => [family.key, family.articles.length]));
    expect(count).toEqual({ outils: 3, secteurs: 5, guides: 3, comparatifs: 2 });
    expect(legal.map((article) => article.slug)).toEqual(["confidentialite", "mentions", "conditions"]);
  });

  it("n'affiche que des volumes et des difficultés présents dans seo/keywords.csv", () => {
    for (const { article } of all) {
      for (const block of article.sections.flatMap((section) => section.blocks)) {
        if (block.type !== "demand") continue;
        for (const row of block.rows) {
          const source = measured.get(row.query);
          expect(source, `${article.slug} : « ${row.query} » absent de keywords.csv`).toBeDefined();
          expect(String(row.volume), `${article.slug} : volume de « ${row.query} »`).toBe(source?.volume);
          if (row.difficulty !== undefined) expect(String(row.difficulty)).toBe(source?.difficulty);
        }
      }
    }
  });

  it("n'a aucun lien interne mort, et donne à chaque page un titre et une description uniques", () => {
    const text = JSON.stringify(all);
    const links = [...text.matchAll(/\]\((\/[^)]+)\)/g), ...text.matchAll(/"href":"(\/[^"]+)"/g)].map((match) => match[1]);
    expect(links.length).toBeGreaterThan(30);
    for (const link of new Set(links)) {
      const demo = link.startsWith("/b/") && getPublicPageBySlug(link.slice(3));
      expect(routes.has(link) || demo, link).toBeTruthy();
    }
    const unique = (values: string[]) => expect(new Set(values).size).toBe(values.length);
    unique(all.map(({ article }) => article.metaTitle));
    unique(all.map(({ article }) => article.description));
    for (const { article } of all) {
      expect(article.metaTitle.length, article.metaTitle).toBeLessThanOrEqual(60);
      expect(article.description.length, article.slug).toBeLessThanOrEqual(190);
    }
  });

  it("rend chaque page avec un H1, la réponse, la date et un JSON-LD aligné sur la FAQ affichée", () => {
    for (const { family, article } of all) {
      const { container, unmount } = renderArticle(family, article);
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(container.querySelector("time")).toHaveAttribute("datetime", article.updated);

      const ids = [...container.querySelectorAll("section[id], h2[id]")].map((node) => node.id);
      expect(new Set(ids).size, article.slug).toBe(ids.length);

      const graph = JSON.parse(container.querySelector("script")?.innerHTML ?? "{}")["@graph"] as Record<string, unknown>[];
      expect(graph.map((node) => node["@type"]).slice(0, 2)).toEqual(["BreadcrumbList", "Article"]);
      const faq = graph.find((node) => node["@type"] === "FAQPage") as { mainEntity: { name: string }[] } | undefined;
      expect(faq?.mainEntity.map((item) => item.name) ?? []).toEqual((article.faq ?? []).map((item) => item.question));
      for (const item of article.faq ?? []) expect(screen.getByRole("button", { name: item.question })).toBeInTheDocument();
      expect(JSON.stringify(faq ?? "")).not.toMatch(/\*\*|\]\(/);

      const waitlist = screen.queryByRole("button", { name: /Rejoindre la liste/ });
      if (article.cta === "none") expect(waitlist).toBeNull();
      else expect(waitlist).toBeInTheDocument();
      unmount();
    }
  }, 30_000);

  it("liste chaque page sur sa page d'index, dans le sitemap et dans llms.txt", async () => {
    const urls = sitemap().map((entry) => entry.url);
    const summary = await llms().text();
    for (const family of families as ContentFamily[]) {
      const { unmount } = render(<HubPage family={family} />);
      expect(urls).toContain(`${SITE_URL}/${family.key}`);
      for (const article of family.articles) {
        const path = `/${family.key}/${article.slug}`;
        expect(within(screen.getByRole("main")).getByRole("link", { name: article.title })).toHaveAttribute("href", path);
        expect(urls).toContain(`${SITE_URL}${path}`);
        expect(summary).toContain(`${SITE_URL}${path}`);
      }
      unmount();
    }
    expect(urls.some((url) => /legal|inscription|connexion|design/.test(url))).toBe(false);
    expect(new Set(urls).size).toBe(urls.length);
  });
});
