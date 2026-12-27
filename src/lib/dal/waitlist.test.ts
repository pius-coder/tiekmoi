import { describe, expect, it } from "vitest";
import { joinWaitlist, parseWaitlistInput, type WaitlistDatabase } from "./waitlist";

const valid = { email: "  Awa@Exemple.CM ", consent: true, source: "inscription", elapsed: 4000, website: "" };

/** Une base D1 simulée : garde les emails en minuscules et applique ON CONFLICT DO NOTHING. */
function fakeDb() {
  const rows = new Map<string, unknown[]>();
  const statements: string[] = [];
  const db: WaitlistDatabase = {
    prepare(query: string) {
      statements.push(query);
      return {
        bind: (...values: unknown[]) => ({
          run: async () => {
            const email = String(values[1]).toLowerCase();
            if (rows.has(email)) return { meta: { changes: 0 } };
            rows.set(email, values);
            return { meta: { changes: 1 } };
          },
        }),
      };
    },
  };
  return { db, rows, statements };
}

describe("Liste d'attente (RG-20)", () => {
  it("nettoie l'email, exige le consentement et une origine valide", () => {
    const parsed = parseWaitlistInput({ ...valid, sector: "  Salon\n de coiffure ", city: " Douala " });
    expect(parsed).toEqual({
      ok: true,
      bot: false,
      value: { email: "awa@exemple.cm", source: "inscription", sector: "Salon de coiffure", city: "Douala" },
    });
    expect(parseWaitlistInput({ ...valid, email: "pas-un-email" })).toEqual({ ok: false, error: "email" });
    expect(parseWaitlistInput({ ...valid, consent: "oui" })).toEqual({ ok: false, error: "consent" });
    expect(parseWaitlistInput({ ...valid, source: "../../admin" })).toEqual({ ok: false, error: "source" });
    expect(parseWaitlistInput("texte")).toEqual({ ok: false, error: "format" });
  });

  it("repère les robots : champ piège rempli ou envoi en moins de 1,5 s", () => {
    expect(parseWaitlistInput({ ...valid, website: "https://spam.example" })).toMatchObject({ ok: true, bot: true });
    expect(parseWaitlistInput({ ...valid, elapsed: 300 })).toMatchObject({ ok: true, bot: true });
  });

  it("enregistre un email une seule fois, sans tenir compte de la casse", async () => {
    const { db, rows, statements } = fakeDb();
    const first = parseWaitlistInput(valid);
    const again = parseWaitlistInput({ ...valid, email: "AWA@exemple.cm", source: "outils/generateur-qr-code" });
    if (!first.ok || !again.ok) throw new Error("saisie refusée");

    expect(await joinWaitlist(db, first.value, new Date("2026-12-21T10:00:00Z"))).toBe("created");
    expect(await joinWaitlist(db, again.value)).toBe("exists");
    expect(rows.size).toBe(1);
    expect(rows.get("awa@exemple.cm")?.[5]).toBe("2026-12-21T10:00:00.000Z");
    /* La table vient des migrations : le code n'exécute que l'inscription. */
    expect(statements).toHaveLength(2);
    expect(statements[0]).toContain("ON CONFLICT(email) DO NOTHING");
  });
});
