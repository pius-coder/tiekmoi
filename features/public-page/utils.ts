import type { DayHours, DayNumber, HoursRange, PublicPage } from "./types";

export const DEFAULT_ACCENT = "#3047b8";
export const DEFAULT_TIMEZONE = "Africa/Douala";

export const DAYS: readonly { day: DayNumber; label: string; short: string; schema: string }[] = [
  { day: 1, label: "Lundi", short: "Lun", schema: "Monday" },
  { day: 2, label: "Mardi", short: "Mar", schema: "Tuesday" },
  { day: 3, label: "Mercredi", short: "Mer", schema: "Wednesday" },
  { day: 4, label: "Jeudi", short: "Jeu", schema: "Thursday" },
  { day: 5, label: "Vendredi", short: "Ven", schema: "Friday" },
  { day: 6, label: "Samedi", short: "Sam", schema: "Saturday" },
  { day: 7, label: "Dimanche", short: "Dim", schema: "Sunday" },
] as const;

const ALLOWED_MAP_EMBED_HOSTS = new Set([
  "google.com",
  "www.google.com",
  "maps.google.com",
  "openstreetmap.org",
  "www.openstreetmap.org",
]);

/* ---- Filtrage strict des URLs (RG-12, audit sécurité Sociolink) ---------------- */

/** Accepte uniquement https: (convertit http: et les hôtes nus en https:). Rejette javascript:, data:, etc. */
export function safeHttpUrl(raw?: string): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return "";
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) && !/^https?:/i.test(trimmed)) {
    return "";
  }
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed.replace(/^http:\/\//i, "https://") : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:") return "";
    if (!parsed.hostname || !parsed.hostname.includes(".")) return "";
    return parsed.toString();
  } catch {
    return "";
  }
}

export function safeTelUrl(raw?: string): string {
  const cleaned = (raw ?? "").replace(/[^\d+]/g, "");
  return cleaned.length >= 6 ? `tel:${cleaned}` : "";
}

export function safeMailtoUrl(raw?: string): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "";
  return `mailto:${trimmed}`;
}

/** Normalise un numéro WhatsApp (Cameroun +237 par défaut pour 9 chiffres commençant par 6 ou 2). */
export function safeWhatsappUrl(raw?: string, message?: string): string {
  let digits = (raw ?? "").replace(/[^\d]/g, "");
  if (!digits) return "";
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length === 9 && (digits.startsWith("6") || digits.startsWith("2"))) {
    digits = `237${digits}`;
  }
  if (digits.length < 8) return "";
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${query}`;
}

/** Liste blanche d'hôtes autorisés pour l'iframe de localisation (RG-12). */
export function safeMapEmbedUrl(page: Pick<PublicPage, "address" | "city" | "mapUrl">): string {
  if (page.mapUrl) {
    const safe = safeHttpUrl(page.mapUrl);
    if (safe) {
      try {
        const parsed = new URL(safe);
        if (ALLOWED_MAP_EMBED_HOSTS.has(parsed.hostname.toLowerCase())) {
          return safe;
        }
      } catch {
        /* hôte invalide */
      }
    }
  }
  const base = [page.address, page.city].filter(Boolean).join(", ");
  if (!base) return "";
  return `https://www.google.com/maps?q=${encodeURIComponent(`${base}, Cameroun`)}&output=embed`;
}

export function mapsDirectionsUrl(page: Pick<PublicPage, "address" | "city" | "mapUrl">): string {
  const query = [page.address, page.city].filter(Boolean).join(", ");
  if (query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }
  const safe = safeHttpUrl(page.mapUrl);
  if (!safe) return "";
  try {
    const parsed = new URL(safe);
    return ALLOWED_MAP_EMBED_HOSTS.has(parsed.hostname.toLowerCase()) ? safe : "";
  } catch {
    return "";
  }
}

/**
 * Trajet Yango (RG-24) : ouvre l'application avec la porte du commerce comme destination, ou
 * la page de commande de Yango si elle n'est pas installée. Lien publié par Yango pour ses
 * partenaires (yango.com/en_int/partner-program/documentation), sans clé d'API. Le départ est
 * laissé vide : Yango prend la position du client dans sa propre application.
 */
export function yangoRideUrl(geo?: PublicPage["geo"]): string {
  if (!geo || !Number.isFinite(geo.lat) || !Number.isFinite(geo.lon)) return "";
  if (Math.abs(geo.lat) > 90 || Math.abs(geo.lon) > 180) return "";
  const lat = geo.lat.toFixed(6);
  const lon = geo.lon.toFixed(6);
  const fallback = new URL("https://yango.com/en_int/order/");
  fallback.searchParams.set("gto", `${lon},${lat}`);
  fallback.searchParams.set("ref", "tiekmoi");
  const link = new URL("https://yango.go.link/route");
  link.searchParams.set("end-lat", lat);
  link.searchParams.set("end-lon", lon);
  link.searchParams.set("ref", "tiekmoi");
  link.searchParams.set("adj_t", "vokme8e_nd9s9z9");
  link.searchParams.set("adj_deeplink_js", "1");
  link.searchParams.set("adj_fallback", fallback.toString());
  link.searchParams.set("lang", "fr");
  return link.toString();
}

/** « 4 500 FCFA », avec des espaces insécables. */
export const fcfa = (value: number) => `${value.toLocaleString("fr-FR").replace(/\s/g, "\u202f")}\u00a0FCFA`;

/** « 40 min », « 1 h 30 ». */
export function sayDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}\u00a0min`;
  return m === 0 ? `${h}\u00a0h` : `${h}\u00a0h\u00a0${String(m).padStart(2, "0")}`;
}

export function hostFromUrl(raw?: string): string {
  const safe = safeHttpUrl(raw);
  if (!safe) return "";
  try {
    return new URL(safe).host.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function initials(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toLocaleUpperCase("fr") ?? "")
      .join("") || "?"
  );
}

/* ---- Horaires et statut « Ouvert maintenant » (RG-10) ------------------------- */

function parseMinutes(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

export function orderedHours(hours: DayHours[]): DayHours[] {
  return DAYS.map(({ day }) => {
    const found = hours.find((entry) => entry.day === day);
    const validRanges: HoursRange[] = (found?.ranges ?? [])
      .slice(0, 2)
      .filter((range) => {
        const open = parseMinutes(range.open);
        const close = parseMinutes(range.close);
        return open !== null && close !== null && close > open;
      })
      .sort((a, b) => (parseMinutes(a.open) ?? 0) - (parseMinutes(b.open) ?? 0));
    return { day, ranges: validRanges };
  });
}

const WEEKDAY_MAP: Record<string, DayNumber> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 7,
};

/** Calcule le jour ISO (1..7) et les minutes courantes dans le fuseau de l'établissement. */
export function getLocalTimeParts(now: Date, timezone = DEFAULT_TIMEZONE): { isoDay: DayNumber; minutes: number } {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);
    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const hourRaw = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
    const hour = hourRaw === 24 ? 0 : hourRaw;
    return { isoDay: WEEKDAY_MAP[weekday] ?? 1, minutes: hour * 60 + minute };
  } catch {
    const jsDay = now.getDay();
    const isoDay = (jsDay === 0 ? 7 : jsDay) as DayNumber;
    return { isoDay, minutes: now.getHours() * 60 + now.getMinutes() };
  }
}

export interface OpenStatus {
  open: boolean;
  tone: "success" | "warning" | "neutral";
  label: string;
}

export function computeOpenStatus(hours: DayHours[], timezone = DEFAULT_TIMEZONE, now = new Date()): OpenStatus {
  const ordered = orderedHours(hours);
  const { isoDay, minutes } = getLocalTimeParts(now, timezone);
  const today = ordered.find((d) => d.day === isoDay);

  if (today && today.ranges.length > 0) {
    for (const range of today.ranges) {
      const open = parseMinutes(range.open);
      const close = parseMinutes(range.close);
      if (open === null || close === null) continue;
      if (minutes >= open && minutes < close) {
        const remaining = close - minutes;
        if (remaining <= 45) {
          return { open: true, tone: "warning", label: `Ferme dans ${remaining} min` };
        }
        return { open: true, tone: "success", label: `Ouvert jusqu'à ${range.close}` };
      }
      if (minutes < open) {
        return { open: false, tone: "neutral", label: `Ouvre à ${range.open}` };
      }
    }
  }

  /* Recherche la prochaine ouverture sur les jours suivants. */
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDayNum = (((isoDay - 1 + offset) % 7) + 1) as DayNumber;
    const nextDay = ordered.find((d) => d.day === nextDayNum);
    if (nextDay && nextDay.ranges.length > 0) {
      const firstOpen = nextDay.ranges[0].open;
      if (offset === 1) {
        return { open: false, tone: "neutral", label: `Fermé · Ouvre demain à ${firstOpen}` };
      }
      const label = DAYS.find((d) => d.day === nextDayNum)?.short.toLowerCase() ?? "";
      return { open: false, tone: "neutral", label: `Fermé · Ouvre ${label}. à ${firstOpen}` };
    }
  }

  return { open: false, tone: "neutral", label: "Fermé aujourd'hui" };
}

/* ---- Contraste WCAG de l'accent personnalisé (08-ui-kit.md §2) ----------------- */

type Rgb = [number, number, number];

function parseHex(hex?: string): Rgb {
  const clean = (hex ?? "").trim().replace(/^#/, "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return parseHex(DEFAULT_ACCENT);
  }
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
}

function toHex([r, g, b]: Rgb): string {
  return `#${[r, g, b]
    .map((c) =>
      Math.max(0, Math.min(255, Math.round(c)))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

function relativeLuminance([r, g, b]: Rgb): number {
  const lin = (channel: number) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

function mixRgb(a: Rgb, b: Rgb, ratio: number): Rgb {
  return [a[0] + (b[0] - a[0]) * ratio, a[1] + (b[1] - a[1]) * ratio, a[2] + (b[2] - a[2]) * ratio];
}

export interface PageAccentTheme {
  accent: string;
  ink: string;
  lightText: string;
  darkText: string;
  qrInk: string;
}

/**
 * Calcule des rôles d'accent accessibles (contraste WCAG ≥ 4.5) en clair et en sombre
 * à partir de n'importe quelle couleur d'établissement.
 */
export function computePageAccentTheme(rawAccent?: string): PageAccentTheme {
  const rgb = parseHex(rawAccent);
  const white: Rgb = [255, 255, 255];
  const black: Rgb = [11, 12, 16];
  const darkSurface: Rgb = [21, 24, 34];

  const ink = contrastRatio(rgb, white) >= contrastRatio(rgb, black) ? "#ffffff" : "#0b0c10";

  let lightRgb = rgb;
  for (let i = 0; i < 12 && contrastRatio(lightRgb, white) < 4.7; i += 1) {
    lightRgb = mixRgb(lightRgb, black, 0.16);
  }

  let darkRgb = rgb;
  for (let i = 0; i < 12 && contrastRatio(darkRgb, darkSurface) < 4.7; i += 1) {
    darkRgb = mixRgb(darkRgb, white, 0.18);
  }

  let qrRgb = rgb;
  for (let i = 0; i < 10 && relativeLuminance(qrRgb) > 0.34; i += 1) {
    qrRgb = mixRgb(qrRgb, black, 0.2);
  }

  return {
    accent: toHex(rgb),
    ink,
    lightText: toHex(lightRgb),
    darkText: toHex(darkRgb),
    qrInk: toHex(qrRgb),
  };
}

/* ---- Règle qualité SEO RG-19 (10-seo.md §5) ----------------------------------- */

export function isIndexablePage(page: PublicPage): boolean {
  if (page.seoNoindex) return false;
  const hasName = page.name.trim().length > 0;
  const hasCategory = page.category.trim().length > 0;
  const hasRichDescription = (page.description?.trim().length ?? 0) >= 150;
  const hasContactPoint = Boolean(page.address?.trim() || page.phone?.trim());
  const hasImage = Boolean(page.logo || page.cover || page.gallery.length > 0);
  return hasName && hasCategory && hasRichDescription && hasContactPoint && hasImage;
}

/* ---- vCard 3.0 ---------------------------------------------------------------- */

function escapeVCard(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\r?\n/g, " ").replace(/;/g, "\\;").replace(/,/g, "\\,");
}

export function buildVCard(page: PublicPage, pageUrl: string): string {
  const fullName = page.vcard?.fullName?.trim() || page.name;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCard(fullName)};;;;`,
    `FN:${escapeVCard(fullName)}`,
    `ORG:${escapeVCard(page.name)}`,
  ];
  if (page.vcard?.jobTitle) lines.push(`TITLE:${escapeVCard(page.vcard.jobTitle)}`);
  if (page.phone) lines.push(`TEL;TYPE=WORK,VOICE:${page.phone.replace(/[^\d+]/g, "")}`);
  if (page.email && safeMailtoUrl(page.email)) lines.push(`EMAIL;TYPE=WORK:${page.email.trim()}`);
  const safeSite = safeHttpUrl(page.website);
  if (safeSite) lines.push(`URL:${safeSite}`);
  if (page.address) {
    lines.push(`ADR;TYPE=WORK:;;${escapeVCard(page.address)};${escapeVCard(page.city)};;;Cameroun`);
  }
  const safeInsta = safeHttpUrl(page.socials.instagram);
  if (safeInsta) lines.push(`X-SOCIALPROFILE;TYPE=instagram:${safeInsta}`);
  if (pageUrl) lines.push(`URL:${pageUrl}`);
  if (page.tagline) lines.push(`NOTE:${escapeVCard(page.tagline)}`);
  lines.push("END:VCARD");
  return lines.join("\r\n");
}
