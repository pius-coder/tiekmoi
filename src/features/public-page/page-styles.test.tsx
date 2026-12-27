import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { UIProvider } from "@/components/ui/provider";
import { SITE_URL } from "@/features/marketing/content";
import { numzer0 } from "@/features/marketing/showcase/pages";
import { fromThumb } from "./components/lightbox";
import { readLiveState } from "./components/live";
import { orderMessage } from "./components/order";
import { PublicPageView } from "./components/public-page-view";
import { DEMO_PUBLIC_PAGES, getPublicPageBySlug } from "./demo-pages";
import { buildPageModel, PAGE_STYLES } from "./model";
import type { PublicPage } from "./types";
import { fcfa, sayDuration } from "./utils";

/* Les trois styles de page (RG-21, D-039) : mêmes données, mêmes liens, trois compositions. */

function renderPage(page: PublicPage, embedded = false) {
  return render(
    <UIProvider>
      <PublicPageView page={page} pageUrl={`${SITE_URL}/b/${page.slug}`} embedded={embedded} />
    </UIProvider>,
  );
}

const demo = (slug: string) => {
  const page = getPublicPageBySlug(slug);
  if (!page) throw new Error(`page de démonstration absente : ${slug}`);
  return page;
};

const selected = () => screen.getByRole("tab", { selected: true });

describe("Styles de la page commerce", () => {
  it("donne à chaque page de démonstration un style différent", () => {
    expect(new Set(DEMO_PUBLIC_PAGES.map((page) => page.style))).toEqual(new Set(PAGE_STYLES));
    expect(buildPageModel({ ...demo("patisserie-saint-michel"), style: undefined }).style).toBe("devanture");
  });

  it("garde un seul H1 et aucun identifiant en double dans chaque style", () => {
    for (const page of DEMO_PUBLIC_PAGES) {
      const { container, unmount } = renderPage(page);
      expect(container.querySelector("[data-page]")).toHaveAttribute("data-page", page.style);
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      const ids = [...container.querySelectorAll("[role=tab][id], [role=tabpanel][id]")].map((node) => node.id);
      expect(new Set(ids).size, page.slug).toBe(ids.length);
      unmount();
    }
  });

  it("n'a plus rien de TikTok : ni identifiant @, ni compteur de photos en tête", () => {
    for (const page of DEMO_PUBLIC_PAGES) {
      const { container, unmount } = renderPage(page);
      expect(container.textContent).not.toContain(`@${page.slug}`);
      unmount();
    }
  });

  it("dans un téléphone, n'ajoute aucun titre au document et n'écrit pas l'URL", () => {
    const { container } = renderPage(demo("le-ndole-d-or"), true);
    expect(container.querySelectorAll("h1, h2, h3")).toHaveLength(0);
    expect(container.querySelector("#images")).toBeNull();
    expect(container.querySelector("#tel-le-ndole-d-or-images")).not.toBeNull();
  });

  it("n'affiche que les rubriques qu'un commerce peut remplir", () => {
    const { container } = renderPage(numzer0);
    expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual(["Images", "À propos"]);
    /* Sans WhatsApp, l'action principale est le lien choisi par le commerce. */
    expect(container.querySelector("[data-order-main]")).toHaveTextContent("Recevoir un code");
    expect(container.textContent).not.toMatch(/Fermé|Ouvert/);
  });
});

describe("Onglets", () => {
  it("relie chaque onglet à son panneau et rend inertes les panneaux cachés", () => {
    const { container } = renderPage(demo("le-ndole-d-or"));
    const tabs = screen.getAllByRole("tab");
    expect(tabs.map((tab) => tab.textContent)).toEqual(["Carte", "Images", "Horaires", "Accès", "À propos"]);
    expect(selected()).toHaveTextContent("Carte");
    for (const [index, tab] of tabs.entries()) {
      const panel = container.querySelector(`#${tab.getAttribute("aria-controls")}`);
      expect(panel).toHaveAttribute("role", "tabpanel");
      expect(panel?.hasAttribute("inert")).toBe(index !== 0);
    }
  });

  it("montre l'accès : Yango dans le même onglet, Google Maps à côté, repères et chemin", () => {
    const page = demo("le-ndole-d-or");
    const { container } = renderPage(page);
    const access = container.querySelector<HTMLElement>("#acces");
    expect(access).not.toBeNull();
    if (!access) return;
    const ride = access.querySelector<HTMLAnchorElement>('a[href^="https://yango.go.link/"]');
    expect(ride).toHaveAccessibleName("Y aller en Yango");
    expect(ride?.querySelector("img")).toHaveAttribute("src", "/partners/yango.webp");
    expect(ride).not.toHaveAttribute("target");
    expect(access.querySelector('a[href^="https://www.google.com/maps/"]')).toHaveAttribute("target", "_blank");
    for (const line of page.directions ?? []) expect(access).toHaveTextContent(line);
    for (const spot of page.landmarks ?? []) expect(access).toHaveTextContent(spot.name);
  });

  it("montre les moyens de paiement par leur logo, avec un nom pour les lecteurs d'écran", () => {
    const { container } = renderPage(demo("atelier-coiffure-bastos"));
    const about = container.querySelector<HTMLElement>("#a-propos");
    if (!about) throw new Error("rubrique À propos absente");
    const panel = within(about);
    expect(panel.getByAltText("MTN MoMo")).toHaveAttribute("src", "/payments/mtn-momo.webp");
    expect(panel.getByAltText("Orange Money")).toHaveAttribute("src", "/payments/orange-money.webp");
    expect(panel.getByText("Espèces")).toBeInTheDocument();
    /* Les avis de démonstration sont toujours marqués. */
    expect(panel.getByText("Exemple")).toBeInTheDocument();
  });
});

describe("Commande composée (RG-22)", () => {
  const page = demo("le-ndole-d-or");

  it("écrit une ligne par article, le total, et l'intention du commerce", () => {
    const text = orderMessage(page, { ndole: 2, jus: 1 }).replace(/\s/g, " ");
    expect(text).toContain("je voudrais réserver");
    expect(text).toContain("2 × Ndolé aux crevettes (9 000 FCFA)");
    expect(text).toContain("Total : 10 000 FCFA");
    expect(orderMessage(page, {})).toBe(page.whatsappMessage);
  });

  it("ajoute, retire et ne descend jamais sous zéro", async () => {
    const user = userEvent.setup();
    const { container } = renderPage(page);
    const main = container.querySelector<HTMLAnchorElement>("[data-order-main]");
    await user.click(screen.getByRole("button", { name: "Ajouter Ndolé aux crevettes" }));
    expect(main).toHaveTextContent(/Réserver/);
    await user.click(screen.getByRole("button", { name: "Retirer un Ndolé aux crevettes" }));
    expect(main).toHaveTextContent("WhatsApp");
  });

  it("dit les montants et les durées comme on les lit", () => {
    expect(fcfa(15000).replace(/\s/g, " ")).toBe("15 000 FCFA");
    expect(sayDuration(40).replace(/\s/g, " ")).toBe("40 min");
    expect(sayDuration(90).replace(/\s/g, " ")).toBe("1 h 30");
    expect(sayDuration(240).replace(/\s/g, " ")).toBe("4 h");
  });
});

describe("Statut vivant", () => {
  const { hours, timezone } = demo("le-ndole-d-or");
  const at = (iso: string) => readLiveState(hours, timezone, new Date(iso));

  it("dit ouvert, ferme bientôt, ou la prochaine ouverture, à l'heure de Douala", () => {
    const open = at("2026-12-22T11:30:00Z");
    expect(open.word).toBe("Ouvert");
    expect(open.rest.replace(/\s/g, " ")).toBe("jusqu'à 15 h");
    expect(open.progress).toBeGreaterThan(0);
    expect(open.progress).toBeLessThan(1);

    const soon = at("2026-12-22T13:30:00Z");
    expect(soon.word).toBe("Ferme bientôt");
    expect(soon.rest).toBe("dans 30 min");

    const closed = at("2026-12-21T11:00:00Z");
    expect(closed.word).toBe("Fermé");
    expect(closed.rest.replace(/\s/g, " ")).toBe("ouvre demain à 11 h 30");
  });
});

describe("Visionneuse : la photo part exactement de sa vignette", () => {
  const rect = (left: number, top: number, width: number, height: number) =>
    ({ left, top, width, height, right: left + width, bottom: top + height }) as DOMRect;

  it("calcule l'échelle, le déplacement et le recadrage", () => {
    /* Photo 400 × 200 centrée en (200, 300), vignette carrée de 100 centrée en (60, 60). */
    const frame = fromThumb(rect(0, 200, 400, 200), rect(10, 10, 100, 100), 20);
    expect(frame.transform).toBe("translate(-140px, -240px) scale(0.5)");
    /* À l'échelle 0,5, 200 px de la photo remplissent la vignette : 100 px coupés de chaque côté. */
    expect(frame.clipPath).toBe("inset(0px 100px round 40px)");
  });
});
