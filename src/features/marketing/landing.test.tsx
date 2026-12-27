import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import HomePage, { metadata } from "@/app/(marketing)/page";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { MarketingFooter, MarketingHeader } from "@/components/layout/marketing-shell";
import { UIProvider } from "@/components/ui/provider";
import { cameroonRegions } from "./illustrations/cameroon-data";
import { showcasePages } from "./showcase/pages";
import { doorstep, faq, features, freePlan, hero, order, sectors, SITE_URL, steps } from "./content";
import { JsonLd, landingJsonLd } from "./json-ld";
import { Landing } from "./landing";

/* Comme app/layout.tsx : les notifications de la page commerce vivent dans UIProvider. */
const renderLanding = () => render(<Landing />, { wrapper: UIProvider });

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
    /* En-tête et pied de page : des chemins absolus, valables depuis n'importe quelle page. */
    for (const [label, href] of [
      ["Fonctionnement", "/#fonctionnement"],
      ["Secteurs", "/secteurs"],
      ["Outils", "/outils"],
      ["Guides", "/guides"],
      ["Tarifs", "/tarifs"],
    ]) {
      const links = screen.getAllByRole("link", { name: label });
      expect(links.length).toBeGreaterThanOrEqual(2);
      for (const link of links) expect(link).toHaveAttribute("href", href);
    }
    expect(screen.getByRole("link", { name: "Comparatifs" })).toHaveAttribute("href", "/comparatifs");
    expect(screen.getByRole("link", { name: "Questions" })).toHaveAttribute("href", "/#questions");
  });
});

describe("Page d'accueil (Landing)", () => {
  it("affiche un seul H1, les fonctionnalités, étapes, secteurs et le plan gratuit (D-015)", () => {
    const { container } = renderLanding();

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(/La page de votre entreprise, dans un QR code\./);

    for (const feature of features) {
      expect(screen.getByRole("heading", { level: 3, name: feature.title })).toBeInTheDocument();
    }
    for (const step of steps) {
      expect(screen.getByRole("heading", { level: 3, name: step.title })).toBeInTheDocument();
    }
    /* Défilé en boucle : chaque secteur est rendu deux fois, la copie est cachée aux lecteurs d'écran. */
    for (const sector of sectors) {
      const copies = screen.getAllByText(sector);
      expect(copies).toHaveLength(2);
      expect(copies.filter((node) => node.closest("[aria-hidden='true']"))).toHaveLength(1);
    }
    expect(screen.getByText("FCFA par mois")).toBeInTheDocument();
    for (const item of freePlan) {
      expect(screen.getByText(item)).toBeInTheDocument();
    }

    /* L'aperçu iPhone est décoratif et marqué inert pour éviter un piège de focus clavier. */
    const inertPreview = container.querySelector("#exemple [inert]");
    expect(inertPreview).not.toBeNull();
    expect(inertPreview).toHaveTextContent("Le Ndolé d'Or");
  });

  it("sert le premier mot du titre aux moteurs, puis le fait tourner parmi les métiers", () => {
    renderLanding();
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(hero.words[0]).toBe("entreprise");
    expect(h1).toHaveTextContent(hero.words[0]);
    for (const word of hero.words.slice(1)) {
      expect(h1).not.toHaveTextContent(word);
    }
  });

  it("garde toutes les sections de la page, dans l'ordre", () => {
    renderLanding();
    const titles = screen.getAllByRole("heading", { level: 2 }).map((node) => node.textContent);
    expect(titles).toEqual([
      "Tout ce que vos clients cherchent, au même endroit.",
      order.title,
      "Trois étapes, et vos clients vous trouvent.",
      doorstep.title,
      "Vos clients vous cherchent déjà.",
      "Gratuit pour commencer.",
      "Ce qu'on nous demande.",
      "Votre page, aujourd'hui. Votre QR code, ce soir sur la vitrine.",
    ]);
  });

  it("montre quatre vraies pages dans le téléphone, la première servie, les autres chargées ensuite", () => {
    const { container } = renderLanding();
    const buttons = showcasePages.map(({ page, label }) =>
      screen.getByRole("button", { name: `${label} : ${page.name}` }),
    );
    expect(buttons).toHaveLength(4);
    expect(buttons[0]).toHaveAttribute("aria-current", "true");
    expect(buttons[1]).not.toHaveAttribute("aria-current");

    /* Chaque écran est composé à 393 points puis réduit par zoom. */
    const screens = container.querySelectorAll("#exemple [style*='zoom']");
    expect(screens).toHaveLength(4);
    for (const node of screens) expect((node as HTMLElement).style.width).toBe("393px");
    expect(container.querySelectorAll("#exemple [data-page]")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "numzer0.store" })).toHaveAttribute("href", "https://www.numzer0.store/fr");
  });

  it("imprime sur le reçu la commande composée à côté", async () => {
    const user = userEvent.setup();
    renderLanding();
    const receipt = screen.getByText("Commande d'exemple").parentElement;
    expect(receipt?.textContent?.replace(/\s/g, " ")).toContain("3 900 FCFA");
    await user.click(screen.getByRole("button", { name: "Ajouter Gâteau d'anniversaire" }));
    expect(receipt?.textContent?.replace(/\s/g, " ")).toContain("18 900 FCFA");
  });

  it("montre les 10 régions du Cameroun et leur chef-lieu sur la carte", async () => {
    const user = userEvent.setup();
    const { container } = renderLanding();

    expect(cameroonRegions).toHaveLength(10);
    expect(container.querySelectorAll("path[data-region]")).toHaveLength(10);
    const list = screen.getByRole("list", { name: "Régions du Cameroun" });
    expect(within(list).getAllByRole("button")).toHaveLength(10);

    const littoral = within(list).getByRole("button", { name: /Littoral/ });
    expect(littoral).toHaveAttribute("aria-pressed", "true");

    await user.click(within(list).getByRole("button", { name: /Extrême-Nord/ }));
    expect(within(list).getByRole("button", { name: /Extrême-Nord/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Chef-lieu : Maroua")).toBeInTheDocument();
  });

  it("marque « exemple » les chiffres des illustrations et lance les animations à l'écran", () => {
    /* Un observateur qui voit tout de suite chaque bloc : InView doit poser data-inview une fois. */
    class SeeEverything {
      constructor(private readonly callback: IntersectionObserverCallback) {}
      observe(target: Element) {
        this.callback([{ isIntersecting: true, target } as IntersectionObserverEntry], this as never);
      }
      disconnect() {}
      unobserve() {}
      takeRecords() {
        return [];
      }
    }
    vi.stubGlobal("IntersectionObserver", SeeEverything);
    try {
      const { container } = renderLanding();
      expect(screen.getAllByText("Exemple").length).toBeGreaterThanOrEqual(2);
      const blocks = container.querySelectorAll("[data-inview]");
      expect(blocks.length).toBe(10);
      for (const block of blocks) expect(block).toHaveAttribute("data-inview", "true");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("rend la FAQ interactive et cohérente avec le contenu source", async () => {
    const user = userEvent.setup();
    renderLanding();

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
    const { container } = renderLanding();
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
    const { container } = render(<HomePage />, { wrapper: UIProvider });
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
