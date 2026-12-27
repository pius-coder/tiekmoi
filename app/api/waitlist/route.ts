import { env } from "cloudflare:workers";
import { joinWaitlist, parseWaitlistInput } from "@/lib/dal/waitlist";

/*
 * POST /api/waitlist : inscription à la liste d'attente (« Disponible bientôt »).
 * Corps JSON : { email, consent: true, source, sector?, city?, website (piège), elapsed }.
 * Réponses : 200 { ok, status: "created" | "exists" } ; 400 { ok: false, error }.
 * Un robot repéré reçoit la même réponse qu'une inscription réussie, sans écriture.
 */

const messages = {
  format: "Requête illisible.",
  email: "Cette adresse email ne semble pas valide.",
  consent: "Cochez la case pour accepter d'être prévenu par email.",
  source: "Origine du formulaire inconnue.",
} as const;

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ ok: false, error: "format", message: messages.format }, { status: 415 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "format", message: messages.format }, { status: 400 });
  }

  const parsed = parseWaitlistInput(body);
  if (!parsed.ok) {
    return Response.json({ ok: false, error: parsed.error, message: messages[parsed.error] }, { status: 400 });
  }
  if (parsed.bot) return Response.json({ ok: true, status: "created" });

  try {
    const status = await joinWaitlist(env.DB, parsed.value);
    return Response.json({ ok: true, status });
  } catch (error) {
    console.error("waitlist: écriture D1 impossible", error);
    return Response.json(
      { ok: false, error: "server", message: "Enregistrement impossible pour le moment. Réessayez." },
      { status: 503 },
    );
  }
}
