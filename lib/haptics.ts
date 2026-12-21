/**
 * Retours haptiques, sur le modèle des familles d'Apple (HIG, Playing haptics) :
 *   selection  une valeur change (switch, segment, curseur)
 *   light | medium | heavy  un impact : appui long abouti, aimantation d'un tiroir
 *   success | warning | error  l'issue d'une tâche
 *
 * Android : l'API Vibration, en motifs très courts.
 * iPhone (iOS 18+) : Safari ne connaît pas navigator.vibrate, mais un <input switch> natif
 * produit un vrai retour haptique quand il bascule. On en garde un, caché, et on le clique.
 * Ailleurs : rien. Un haptique n'est jamais le seul canal d'information.
 *
 * Toujours appeler depuis un geste de l'utilisateur (clic, appui), sinon le navigateur
 * l'ignore. Réglage : localStorage « tiekmoi:haptics » = « off ».
 */

export type HapticKind =
  | "selection"
  | "light"
  | "medium"
  | "heavy"
  | "success"
  | "warning"
  | "error";

const vibration: Record<HapticKind, number | number[]> = {
  selection: 6,
  light: 10,
  medium: 16,
  heavy: 26,
  success: [12, 70, 18],
  warning: [18, 60, 18],
  error: [18, 45, 18, 45, 24],
};

/* Nombre de bascules du switch iOS : il ne connaît qu'un « tic ». */
const iosTicks: Record<HapticKind, number> = {
  selection: 1,
  light: 1,
  medium: 1,
  heavy: 1,
  success: 2,
  warning: 2,
  error: 3,
};

const STORAGE_KEY = "tiekmoi:haptics";

export function hapticsEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setHapticsEnabled(enabled: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    /* mode privé : le réglage vaut pour la session */
  }
}

let iosSwitch: HTMLLabelElement | null = null;

function iosSwitchLabel(): HTMLLabelElement | null {
  if (iosSwitch?.isConnected) return iosSwitch;
  const label = document.createElement("label");
  label.ariaHidden = "true";
  label.style.cssText =
    "position:fixed;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);opacity:0;pointer-events:none";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.setAttribute("switch", "");
  input.tabIndex = -1;
  label.appendChild(input);
  document.body.appendChild(label);
  iosSwitch = label;
  return label;
}

function isAppleTouch(): boolean {
  return (
    /iP(hone|ad|od)/.test(navigator.userAgent) ||
    (navigator.userAgent.includes("Mac") && navigator.maxTouchPoints > 1)
  );
}

export function haptic(kind: HapticKind = "selection") {
  if (!hapticsEnabled()) return;
  if (typeof navigator.vibrate === "function") {
    navigator.vibrate(vibration[kind]);
    return;
  }
  if (!isAppleTouch()) return;
  const label = iosSwitchLabel();
  if (!label) return;
  const ticks = iosTicks[kind];
  label.click();
  for (let i = 1; i < ticks; i++) window.setTimeout(() => label.click(), i * 90);
}
