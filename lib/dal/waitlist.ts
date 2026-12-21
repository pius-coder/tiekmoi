/*
 * Liste d'attente du lancement (05-merise.md, RG-20). Tout passe par ici : la route
 * /api/waitlist ne fait que lire la requête et appeler ces deux fonctions.
 *
 * - parseWaitlistInput valide et nettoie la saisie, et repère les robots (champ piège
 *   « website » rempli, ou formulaire envoyé moins de 1,5 s après son affichage).
 * - joinWaitlist enregistre l'email une seule fois (insensible à la casse) dans D1. La table
 *   est créée si elle manque, la migration 0001 restant la référence du schéma.
 */

export const WAITLIST_SOURCES_RE = /^[a-z0-9][a-z0-9/-]{0,63}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[a-z]{2,}$/i;
const MIN_FILL_MS = 1500;

export interface WaitlistEntryInput {
  email: string;
  source: string;
  sector?: string;
  city?: string;
}

export type WaitlistParseError = "format" | "email" | "consent" | "source";

export type WaitlistParseResult =
  | { ok: true; bot: boolean; value: WaitlistEntryInput }
  | { ok: false; error: WaitlistParseError };

function cleanText(raw: unknown, max: number): string | undefined {
  if (typeof raw !== "string") return undefined;
  const text = raw.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
  return text ? text.slice(0, max) : undefined;
}

export function parseWaitlistInput(raw: unknown): WaitlistParseResult {
  if (!raw || typeof raw !== "object") return { ok: false, error: "format" };
  const data = raw as Record<string, unknown>;

  const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return { ok: false, error: "email" };
  if (data.consent !== true) return { ok: false, error: "consent" };

  const source = typeof data.source === "string" ? data.source.trim().toLowerCase() : "";
  if (!WAITLIST_SOURCES_RE.test(source)) return { ok: false, error: "source" };

  const honeypot = typeof data.website === "string" && data.website.trim() !== "";
  const elapsed = typeof data.elapsed === "number" ? data.elapsed : 0;
  const bot = honeypot || elapsed < MIN_FILL_MS;

  return {
    ok: true,
    bot,
    value: { email, source, sector: cleanText(data.sector, 80), city: cleanText(data.city, 60) },
  };
}

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS waitlist_entry (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  source TEXT NOT NULL,
  sector TEXT,
  city TEXT,
  consent_at TEXT NOT NULL,
  created_at TEXT NOT NULL
)`;

/** Le sous-ensemble de D1 dont on a besoin : facile à simuler dans les tests. */
export interface WaitlistDatabase {
  prepare(query: string): {
    bind(...values: unknown[]): { run(): Promise<{ meta: { changes?: number } }> };
    run(): Promise<unknown>;
  };
}

export async function joinWaitlist(
  db: WaitlistDatabase,
  input: WaitlistEntryInput,
  now: Date = new Date(),
): Promise<"created" | "exists"> {
  await db.prepare(CREATE_TABLE).run();
  const at = now.toISOString();
  const result = await db
    .prepare(
      "INSERT INTO waitlist_entry (id, email, source, sector, city, consent_at, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?6) ON CONFLICT(email) DO NOTHING",
    )
    .bind(crypto.randomUUID(), input.email, input.source, input.sector ?? null, input.city ?? null, at)
    .run();
  return (result.meta.changes ?? 0) > 0 ? "created" : "exists";
}
