import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import SignInPage, { metadata as signInMetadata } from "@/app/(auth)/connexion/page";
import SignUpPage, { metadata as signUpMetadata } from "@/app/(auth)/inscription/page";
import { WaitlistForm } from "./waitlist-form";

afterEach(() => vi.unstubAllGlobals());

function stubFetch(body: object, status = 200) {
  const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) => Response.json(body, { status }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function fill(user: ReturnType<typeof userEvent.setup>, email = "awa@exemple.cm") {
  await user.type(screen.getByRole("textbox", { name: "Votre email" }), email);
  await user.click(screen.getByRole("checkbox"));
  await user.click(screen.getByRole("button", { name: /Rejoindre la liste/ }));
}

describe("Formulaire de liste d'attente", () => {
  it("envoie l'email, l'accord et l'origine, puis confirme", async () => {
    const fetchMock = stubFetch({ ok: true, status: "created" });
    const user = userEvent.setup();
    render(<WaitlistForm source="secteurs/restaurant" />);
    await user.type(screen.getByRole("textbox", { name: /Votre ville/ }), "Douala");
    await fill(user);

    expect(await screen.findByText("C'est noté.")).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/waitlist");
    expect(JSON.parse(String(init?.body))).toMatchObject({
      email: "awa@exemple.cm",
      city: "Douala",
      consent: true,
      source: "secteurs/restaurant",
      website: "",
    });
  });

  it("refuse l'envoi sans accord et dit pourquoi", async () => {
    const fetchMock = stubFetch({ ok: true });
    const user = userEvent.setup();
    render(<WaitlistForm source="tarifs" />);
    await user.type(screen.getByRole("textbox", { name: "Votre email" }), "awa@exemple.cm");
    await user.click(screen.getByRole("button", { name: /Rejoindre la liste/ }));
    expect(screen.getByRole("alert")).toHaveTextContent("Cochez la case");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("signale un email déjà inscrit, une erreur du serveur et une coupure de réseau", async () => {
    const user = userEvent.setup();
    stubFetch({ ok: true, status: "exists" });
    const first = render(<WaitlistForm source="inscription" />);
    await fill(user);
    expect(await screen.findByText("Vous êtes déjà sur la liste.")).toBeInTheDocument();
    first.unmount();

    stubFetch({ ok: false, error: "email", message: "Cette adresse email ne semble pas valide." }, 400);
    const second = render(<WaitlistForm source="inscription" />);
    await fill(user, "awa@exemple");
    expect(await screen.findByRole("alert")).toHaveTextContent("ne semble pas valide");
    second.unmount();

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Promise.reject(new Error("offline"))),
    );
    render(<WaitlistForm source="inscription" />);
    await fill(user);
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Pas de connexion"));
  });

  it("remplace inscription et connexion par une page « bientôt », hors index", () => {
    for (const [Page, metadata] of [
      [SignUpPage, signUpMetadata],
      [SignInPage, signInMetadata],
    ] as const) {
      const { unmount } = render(<Page />);
      expect(screen.getByText("Disponible bientôt")).toBeInTheDocument();
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(screen.getByRole("button", { name: /Rejoindre la liste/ })).toBeInTheDocument();
      expect(metadata.robots).toEqual({ index: false, follow: true });
      unmount();
    }
  });
});
