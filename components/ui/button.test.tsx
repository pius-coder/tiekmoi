import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button, HoldButton, IconButton, buttonVariants } from "./button";

describe("Button", () => {
  it("se rend comme un vrai bouton et appelle onClick", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Publier</Button>);
    const button = screen.getByRole("button", { name: "Publier" });
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("joue l'haptique demandée au clic", async () => {
    render(<Button haptic="success">Publier</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(navigator.vibrate).toHaveBeenCalledWith([12, 70, 18]);
  });

  it("pendant une action : garde le libellé, annonce l'attente, ignore les clics, reste focalisable", async () => {
    const onClick = vi.fn();
    render(
      <Button loading loadingLabel="Publication…" onClick={onClick}>
        Publier
      </Button>,
    );
    const button = screen.getByRole("button", { name: /Publication…/ });
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toHaveAttribute("aria-disabled", "true");
    button.focus();
    expect(button).toHaveFocus();
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("désactivé : aucun clic", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Publier
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("applique l'échelle de tailles relevée (32 à 48 px) par variables", () => {
    expect(buttonVariants({ size: "xs" })).toContain("[--btn-h:2rem]");
    expect(buttonVariants({ size: "xl" })).toContain("[--btn-h:3rem]");
    expect(buttonVariants({ size: "lg" })).toContain("[--btn-icon-offset:4px]");
  });

  it("presse à 0,97 et retire la marge optique côté icône sans attribut à poser", () => {
    const classes = buttonVariants({});
    expect(classes).toContain("pressed:scale-[0.97]");
    expect(classes).toContain(
      "has-[>svg:first-child:not(:last-child)]:ps-[calc(var(--btn-pi)-var(--btn-icon-offset))]",
    );
  });
});

describe("IconButton", () => {
  it("porte le nom donné par aria-label", () => {
    render(
      <IconButton aria-label="Partager">
        <svg />
      </IconButton>,
    );
    expect(screen.getByRole("button", { name: "Partager" })).toBeInTheDocument();
  });
});

describe("HoldButton", () => {
  it("ne confirme qu'après une seconde d'appui continu", () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(<HoldButton onConfirm={onConfirm}>Maintenir pour supprimer</HoldButton>);
    const button = screen.getByRole("button", { name: /Maintenir pour supprimer/ });
    expect(button).toHaveAccessibleDescription("Maintenir appuyé une seconde pour confirmer");

    fireEvent.pointerDown(button, { button: 0 });
    expect(button).toHaveAttribute("data-holding");
    act(() => vi.advanceTimersByTime(600));
    fireEvent.pointerUp(button);
    expect(onConfirm).not.toHaveBeenCalled();
    expect(button).not.toHaveAttribute("data-holding");

    fireEvent.pointerDown(button, { button: 0 });
    act(() => vi.advanceTimersByTime(1000));
    expect(onConfirm).toHaveBeenCalledOnce();
    expect(navigator.vibrate).toHaveBeenLastCalledWith(26);
    vi.useRealTimers();
  });

  it("au clavier : maintenir Espace confirme, relâcher avant annule", () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(<HoldButton onConfirm={onConfirm}>Maintenir pour supprimer</HoldButton>);
    const button = screen.getByRole("button");
    fireEvent.keyDown(button, { key: " " });
    act(() => vi.advanceTimersByTime(400));
    fireEvent.keyUp(button, { key: " " });
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.keyDown(button, { key: " " });
    act(() => vi.advanceTimersByTime(1000));
    expect(onConfirm).toHaveBeenCalledOnce();
    vi.useRealTimers();
  });
});
