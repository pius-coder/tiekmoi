import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

/* Android : l'API Vibration existe ; on la remplace par un espion pour lire les motifs. */
beforeEach(() => {
  Object.defineProperty(navigator, "vibrate", { value: vi.fn(() => true), configurable: true, writable: true });
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
});

if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}
