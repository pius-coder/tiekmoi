import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Alert, AlertContent, AlertTrigger } from "./alert";
import { Button } from "./button";
import { IslandProvider, useIsland } from "./island";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "./popover-menu";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTrigger } from "./sheet";

describe("Menu", () => {
  it("s'ouvre depuis son bouton et déclenche l'action choisie", async () => {
    const onEdit = vi.fn();
    render(
      <Menu>
        <MenuTrigger render={<Button />}>Actions</MenuTrigger>
        <MenuContent>
          <MenuItem onClick={onEdit}>Modifier</MenuItem>
          <MenuItem destructive>Supprimer</MenuItem>
        </MenuContent>
      </Menu>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Actions" }));
    const menu = await screen.findByRole("menu");
    expect(menu).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Supprimer" }).className).toContain("text-danger-text");
    await userEvent.click(screen.getByRole("menuitem", { name: "Modifier" }));
    expect(onEdit).toHaveBeenCalledOnce();
  });

  it("naît du déclencheur (transform-origin) et sort plus vite qu'il n'entre", async () => {
    render(
      <Menu>
        <MenuTrigger render={<Button />}>Actions</MenuTrigger>
        <MenuContent>
          <MenuItem>Modifier</MenuItem>
        </MenuContent>
      </Menu>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Actions" }));
    const menu = await screen.findByRole("menu");
    expect(menu.className).toContain("origin-(--transform-origin)");
    expect(menu.className).toContain("duration-200");
    expect(menu.className).toContain("data-ending-style:duration-150");
  });
});

describe("ContextMenu", () => {
  it("s'ouvre au clic droit, avec un impact haptique", async () => {
    render(
      <ContextMenu>
        <ContextMenuTrigger>Carte Saint-Michel</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Modifier</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Carte Saint-Michel"));
    expect(await screen.findByRole("menu")).toBeInTheDocument();
    expect(navigator.vibrate).toHaveBeenCalledWith(16);
  });
});

describe("Alert", () => {
  it("demande confirmation avec un titre et deux verbes, et se ferme sur Annuler", async () => {
    const onAction = vi.fn();
    render(
      <Alert>
        <AlertTrigger render={<Button />}>Supprimer la page</AlertTrigger>
        <AlertContent
          title="Supprimer « Saint-Michel » ?"
          description="Vous pouvez la restaurer pendant 30 jours."
          actionLabel="Supprimer"
          destructive
          onAction={onAction}
        />
      </Alert>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Supprimer la page" }));
    const dialog = await screen.findByRole("alertdialog");
    expect(dialog).toHaveAccessibleName("Supprimer « Saint-Michel » ?");
    expect(dialog).toHaveAccessibleDescription("Vous pouvez la restaurer pendant 30 jours.");
    await userEvent.click(screen.getByRole("button", { name: "Supprimer" }));
    expect(onAction).toHaveBeenCalledOnce();
    await userEvent.click(screen.getByRole("button", { name: "Annuler" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });
});

describe("Sheet", () => {
  it("ouvre une feuille nommée par son titre, avec Annuler à gauche et OK à droite", async () => {
    render(
      <Sheet>
        <SheetTrigger render={<Button />}>Modifier les horaires</SheetTrigger>
        <SheetContent>
          <SheetHeader
            title="Horaires"
            leading={<SheetClose render={<Button variant="plain" />}>Annuler</SheetClose>}
            trailing={<SheetClose render={<Button variant="plain" />}>OK</SheetClose>}
          />
          <p>Lundi 06:30 – 19:30</p>
        </SheetContent>
      </Sheet>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Modifier les horaires" }));
    const sheet = await screen.findByRole("dialog");
    expect(sheet).toHaveAccessibleName("Horaires");
    const buttons = screen.getAllByRole("button").filter((b) => sheet.contains(b));
    expect(buttons.map((b) => b.textContent)).toEqual(["Annuler", "OK"]);
    await userEvent.click(screen.getByRole("button", { name: "OK" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});

function IslandDemo({ withAction = false }: { withAction?: boolean }) {
  const island = useIsland();
  return (
    <button
      type="button"
      onClick={() =>
        withAction
          ? island.show({ title: "Page supprimée", action: { label: "Annuler", onClick: () => {} } })
          : island.success("Page publiée", "tiekmoi.com/b/saint-michel")
      }
    >
      Notifier
    </button>
  );
}

describe("Île (notifications)", () => {
  it("annonce un succès avec son titre, sa description et un haptique « success »", async () => {
    render(
      <IslandProvider>
        <IslandDemo />
      </IslandProvider>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Notifier" }));
    expect(await screen.findByText("Page publiée")).toBeInTheDocument();
    expect(screen.getByText("tiekmoi.com/b/saint-michel")).toBeInTheDocument();
    expect(navigator.vibrate).toHaveBeenCalledWith([12, 70, 18]);
  });

  it("une île qui porte une action ne disparaît pas toute seule", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(
      <IslandProvider>
        <IslandDemo withAction />
      </IslandProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Notifier" }));
    expect(await screen.findByText("Page supprimée")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(10_000));
    expect(screen.getByText("Page supprimée")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Annuler" })).toBeInTheDocument();
    vi.useRealTimers();
  });
});
