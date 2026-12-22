import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import MarketingError from "@/app/(marketing)/error";
import PublicBusinessLayout from "@/app/(public)/b/[slug]/layout";
import PublicBusinessError from "@/app/(public)/b/error";
import PublicBusinessNotFound from "@/app/(public)/b/not-found";
import RootError from "@/app/error";
import Forbidden from "@/app/forbidden";
import NotFound from "@/app/not-found";
import Unauthorized from "@/app/unauthorized";
import { UIProvider } from "@/components/ui/provider";
import { LazyScreen } from "@/features/marketing/showcase/lazy-screen";
import { PublicPageView } from "@/features/public-page/components/public-page-view";
import { getPublicPageBySlug } from "@/features/public-page/demo-pages";
import { errorKeys, errorStates } from "./content";
import { ErrorScreen } from "./error-screen";

/* Le réseau coupe pendant un chargement à la demande. */
vi.mock("@/features/public-page/components/qr-sheet", () => {
  throw new Error("réseau coupé");
});
vi.mock("@/features/marketing/showcase/screen", () => ({
  default: () => {
    throw new Error("réseau coupé");
  },
}));

const crash = Object.assign(new Error("secret interne"), { digest: "4f2a91" });
const setOnline = (online: boolean) => vi.spyOn(navigator, "onLine", "get").mockReturnValue(online);

afterEach(() => vi.restoreAllMocks());

describe("Écrans d'erreur", () => {
  it.each(errorKeys)("« %s » : un seul titre, une enseigne, une issue et une seule action pleine", (key) => {
    const state = errorStates[key];
    const { container } = render(<ErrorScreen state={key} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(state.title);
    expect(screen.getByText(state.sign[0])).toBeInTheDocument();
    expect(screen.getByText(state.lead)).toBeInTheDocument();
    expect(container.querySelectorAll("main .btn-solid")).toHaveLength(1);
  });

  it("chaque fichier de route montre son erreur", () => {
    const cases = [
      [<NotFound key="404" />, "introuvable"],
      [<PublicBusinessNotFound key="b" />, "commerce-introuvable"],
      [<Unauthorized key="401" />, "connexion-requise"],
      [<Forbidden key="403" />, "acces-refuse"],
      [<RootError key="500" error={crash} />, "panne"],
      [<MarketingError key="m" error={crash} />, "panne"],
      [<PublicBusinessError key="p" error={crash} />, "commerce-en-panne"],
    ] as const;
    for (const [element, key] of cases) {
      const view = render(element);
      expect(within(view.container).getByRole("heading", { level: 1 })).toHaveTextContent(errorStates[key].title);
      view.unmount();
    }
  });
});

describe("Panne et réseau coupé", () => {
  it("annonce la panne, donne la référence et ne montre jamais le message interne", () => {
    render(<RootError error={crash} />);
    expect(screen.getByRole("alert")).toHaveTextContent("4f2a91");
    expect(screen.queryByText(/secret interne/)).toBeNull();
  });

  it("dit « hors connexion » sans réseau, puis recharge seule au retour", () => {
    const reload = vi.spyOn(window.location, "reload").mockImplementation(() => {});
    const online = setOnline(false);
    render(<PublicBusinessError error={crash} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Vous êtes hors connexion.");
    expect(reload).not.toHaveBeenCalled();
    online.mockReturnValue(true);
    act(() => void window.dispatchEvent(new Event("online")));
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("« Réessayer » recharge la page une seule fois", async () => {
    const reload = vi.spyOn(window.location, "reload").mockImplementation(() => {});
    render(<RootError error={crash} />);
    const button = screen.getByRole("button", { name: "Réessayer" });
    await userEvent.click(button);
    await userEvent.click(button);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("la feuille QR qui ne se charge pas prévient et laisse la page en place", async () => {
    const page = getPublicPageBySlug("le-ndole-d-or")!;
    render(
      <UIProvider>
        <PublicPageView page={page} pageUrl="https://tiekmoi.com/b/le-ndole-d-or" />
      </UIProvider>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Afficher le QR code" }));
    expect((await screen.findAllByText("QR code indisponible")).length).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Le Ndolé d'Or");
  });

  it("un téléphone voisin qui n'arrive pas garde son affiche", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<LazyScreen index={1} title="Pâtisserie Saint-Michel" />);
    await waitFor(() => expect(log).toHaveBeenCalled(), { timeout: 4000 });
    expect(screen.getByText("Pâtisserie Saint-Michel")).toBeInTheDocument();
  });
});

describe("Commerce inconnu : la 404 part avant l'écran de chargement (D-043)", () => {
  const visit = (slug: string) =>
    PublicBusinessLayout({ children: "page", params: Promise.resolve({ slug }) }) as Promise<unknown>;

  it("le layout refuse un nom inconnu et laisse passer un commerce existant", async () => {
    await expect(visit("inconnue")).rejects.toMatchObject({ digest: expect.stringContaining("404") });
    await expect(visit("le-ndole-d-or")).resolves.toBe("page");
  });
});
