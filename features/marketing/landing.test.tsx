import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import HomePage, { metadata } from "@/app/(marketing)/page";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { MarketingFooter, MarketingHeader } from "@/components/layout/marketing-shell";
import { faq, features, freePlan, sectors, SITE_URL, steps } from "./content";
import { JsonLd, landingJsonLd } from "./json-ld";
import { Landing } from "./landing";

describe("Coquille marketing", () => {
  it("expose la navigation des sections, la connexion, l'inscription et les liens légaux", () => {
    render(
      <>
        <MarketingHeader />
        <MarketingFooter />
      </>,
    );

    const wordmarks = screen.getAllByRole("link", { name: "tiekMoi, accueil" });
    expect(wordmarks[0]).toHaveAttribute("href", "/");
    expect(wordmarks[0]).toHaveTextContent("tiekMoi");
    expect(screen.getByRole("link", { name: "Connexion" })).toHaveAttribute("href", "/connexion");
    expect(screen.getByRole("link", { name: "Créer ma page" })).toHaveAttribute("href", "/inscription");
    expect(screen.getByRole("link", { name: "Confidentialité" })).toHaveAttribute("href", "/legal/confidentialite");
    expect(screen.getByRole("link", { name: "Mentions légales" })).toHaveAttribute("href", "/legal/mentions");
    for (const label of ["Fonctionnement", "Secteurs", "Tarifs", "Questions"]) {
      expect(screen.getAllByRole("link", { name: label }).length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("Page d'accueil (Landing)", () => {
  it("affiche un seul H1, les fonctionnalités, étapes, secteurs et le plan gratuit (D-015)", () => {
    const { container } = render(<Landing />);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(/La page de votre entreprise, dans un QR code\./);

    for (const feature of features) {
      expect(screen.getByRole("heading", { level: 3, name: feature.title })).toBeInTheDocument();
    }
    for (const step of steps) {
      expect(screen.getByRole("heading", { level: 3, name: step.title })).toBeInTheDocument();
    }
    for (const sector of sectors) {
      expect(screen.getByText(sector)).toBeInTheDocument();
    }
    expect(screen.getByText(/0\s*FCFA/)).toBeInTheDocument();
    for (const item of freePlan) {
      expect(screen.getByText(item)).toBeInTheDocument();
    }

    /* L'aperçu iPhone est décoratif et marqué inert pour éviter un piège de focus clavier. */
    const inertPreview = container.querySelector("#exemple [inert]");
    expect(inertPreview).not.toBeNull();
    expect(inertPreview).toHaveTextContent("Pâtisserie Saint-Michel");
  });

  it("rend la FAQ interactive et cohérente avec le contenu source", async () => {
    const user = userEvent.setup();
    render(<Landing />);

    for (const item of faq) {
      expect(screen.getByRole("button", { name: item.question })).toBeInTheDocument();
    }

    const firstQuestion = screen.getByRole("button", { name: faq[0].question });
    expect(firstQuestion).toHaveAttribute("aria-expanded", "false");
    await user.click(firstQuestion);
    expect(firstQuestion).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(faq[0].answer)).toBeVisible();
  });

  it("n'a aucun identifiant dupliqué sur ses sections, titres et touches Ndop", () => {
    const { container } = render(<Landing />);
    const ids = [...container.querySelectorAll("[id^='ndop-'], section[id], h1[id], h2[id], figure[id]")].map(
      (el) => el.id,
    );
    const seen = new Set<string>();
    const duplicates = ids.filter((id) => {
      if (seen.has(id)) return true;
      seen.add(id);
      return false;
    });
    expect(duplicates).toEqual([]);
  });
});

describe("Métadonnées, JSON-LD et fondations SEO", () => {
  it("déclare les métadonnées OpenGraph, Twitter et canonical pour le Cameroun (fr_CM)", () => {
    expect(metadata.title).toEqual({ absolute: "tiekMoi · La page de votre entreprise dans un QR code" });
    expect(metadata.description).toContain("Cameroun");
    expect(metadata.alternates?.canonical).toBe("/");
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      url: SITE_URL,
      siteName: "tiekMoi",
      locale: "fr_CM",
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("génère un graphe JSON-LD Organization, WebSite, SoftwareApplication et FAQPage aligné", () => {
    const graph = landingJsonLd()["@graph"];
    expect(graph).toHaveLength(4);
    expect(graph.map((node) => node["@type"])).toEqual(["Organization", "WebSite", "SoftwareApplication", "FAQPage"]);

    const org = graph[0];
    expect(org).toMatchObject({ name: "tiekMoi", url: SITE_URL });

    const app = graph[2];
    expect(app).toMatchObject({ offers: { "@type": "Offer", price: "0", priceCurrency: "XAF" } });

    const faqNode = graph[3] as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    expect(faqNode.mainEntity).toHaveLength(faq.length);
    for (const [index, item] of faq.entries()) {
      expect(faqNode.mainEntity[index].name).toBe(item.question);
      expect(faqNode.mainEntity[index].acceptedAnswer.text).toBe(item.answer);
    }
  });

  it("échappe '<' dans le script JSON-LD pour empêcher toute fermeture de balise", () => {
    const { container } = render(<JsonLd data={{ note: "</script><script>alert(1)</script>" }} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    expect(script?.innerHTML).not.toContain("</script>");
    expect(script?.innerHTML).toContain("\\u003c/script>");
  });

  it("rend la page complète avec son script JSON-LD", () => {
    const { container } = render(<HomePage />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    expect(JSON.parse(script?.innerHTML ?? "{}")["@context"]).toBe("https://schema.org");
  });

  it("autorise tous les robots (dont les robots d'IA, D-017) et expose le sitemap", () => {
    const r = robots();
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    expect(rules).toHaveLength(1);
    expect(rules[0].userAgent).toBe("*");
    expect(rules[0].allow).toEqual(["/", "/b/"]);
    expect(rules[0].disallow).toContain("/admin");
    expect(rules[0].disallow).toContain("/app");
    expect(rules[0].disallow).toContain("/design");

    const entries = sitemap();
    expect(entries.some((entry) => entry.url === `${SITE_URL}/`)).toBe(true);
  });
});
