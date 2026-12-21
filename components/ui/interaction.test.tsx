import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { haptic, setHapticsEnabled } from "@/lib/haptics";
import { useLongPress } from "./use-long-press";

function Pressable({ onLongPress }: { onLongPress: () => void }) {
  const { holding, handlers } = useLongPress<HTMLButtonElement>(onLongPress);
  return (
    <button type="button" data-holding={holding || undefined} {...handlers}>
      Maintenez
    </button>
  );
}

describe("Appui long", () => {
  it("se resserre pendant l'appui puis déclenche à 480 ms avec un impact « medium »", () => {
    vi.useFakeTimers();
    const onLongPress = vi.fn();
    render(<Pressable onLongPress={onLongPress} />);
    const target = screen.getByRole("button");
    fireEvent.pointerDown(target, { button: 0, clientX: 10, clientY: 10 });
    expect(target).toHaveAttribute("data-holding");
    act(() => vi.advanceTimersByTime(479));
    expect(onLongPress).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(onLongPress).toHaveBeenCalledOnce();
    expect(navigator.vibrate).toHaveBeenCalledWith(16);
    expect(target).not.toHaveAttribute("data-holding");
    vi.useRealTimers();
  });

  it("s'annule si le doigt part faire défiler (plus de 10 px)", () => {
    vi.useFakeTimers();
    const onLongPress = vi.fn();
    render(<Pressable onLongPress={onLongPress} />);
    const target = screen.getByRole("button");
    fireEvent.pointerDown(target, { button: 0, clientX: 10, clientY: 10 });
    fireEvent.pointerMove(target, { clientX: 10, clientY: 32 });
    act(() => vi.advanceTimersByTime(600));
    expect(onLongPress).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("absorbe le clic qui suit l'appui long et bloque le menu natif", () => {
    vi.useFakeTimers();
    const onClick = vi.fn();
    function WithClick() {
      const { handlers } = useLongPress<HTMLButtonElement>(() => {});
      return (
        <button type="button" onClick={onClick} {...handlers}>
          Maintenez
        </button>
      );
    }
    render(<WithClick />);
    const target = screen.getByRole("button");
    fireEvent.pointerDown(target, { button: 0 });
    act(() => vi.advanceTimersByTime(500));
    fireEvent.pointerUp(target);
    fireEvent.click(target);
    expect(onClick).not.toHaveBeenCalled();
    const menu = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
    target.dispatchEvent(menu);
    expect(menu.defaultPrevented).toBe(true);
    vi.useRealTimers();
  });

  it("a son équivalent clavier : Maj + F10 et la touche Menu", () => {
    const onLongPress = vi.fn();
    render(<Pressable onLongPress={onLongPress} />);
    const target = screen.getByRole("button");
    fireEvent.keyDown(target, { key: "F10", shiftKey: true });
    fireEvent.keyDown(target, { key: "ContextMenu" });
    expect(onLongPress).toHaveBeenCalledTimes(2);
  });
});

describe("Haptique", () => {
  it("Android : motifs courts par famille HIG", () => {
    haptic("selection");
    haptic("success");
    haptic("error");
    expect(navigator.vibrate).toHaveBeenNthCalledWith(1, 6);
    expect(navigator.vibrate).toHaveBeenNthCalledWith(2, [12, 70, 18]);
    expect(navigator.vibrate).toHaveBeenNthCalledWith(3, [18, 45, 18, 45, 24]);
  });

  it("se coupe par le réglage de l'utilisateur", () => {
    setHapticsEnabled(false);
    haptic("heavy");
    expect(navigator.vibrate).not.toHaveBeenCalled();
    setHapticsEnabled(true);
    haptic("heavy");
    expect(navigator.vibrate).toHaveBeenCalledWith(26);
  });

  it("iPhone (iOS 18+) : bascule un interrupteur natif caché, seul moyen d'un vrai retour haptique", () => {
    Object.defineProperty(navigator, "vibrate", { value: undefined, configurable: true });
    const ua = vi
      .spyOn(navigator, "userAgent", "get")
      .mockReturnValue("Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X)");
    const click = vi.spyOn(HTMLElement.prototype, "click");
    haptic("selection");
    const input = document.querySelector("input[switch]");
    expect(input).not.toBeNull();
    expect(input?.closest("label")).toHaveAttribute("aria-hidden", "true");
    expect(click).toHaveBeenCalledOnce();
    ua.mockRestore();
  });
});
