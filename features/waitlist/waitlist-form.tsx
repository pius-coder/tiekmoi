"use client";

import { CheckCircleIcon } from "@solar-icons/react/bold/check-circle";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel, TextField } from "@/components/ui/field";
import { NdopMotifGlyph } from "@/components/ui/ndop";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/*
 * Formulaire « Rejoindre la liste d'attente ». Envoie à /api/waitlist (D1). Un champ piège
 * caché et la durée de remplissage écartent les robots sans gêner personne. Après l'envoi, le
 * formulaire laisse place à une confirmation (motif Ndop qui se pose, tic haptique).
 */

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; already: boolean }
  | { kind: "error"; message: string; field?: "email" | "consent" };

export function WaitlistForm({
  source,
  withSector = true,
  className,
}: {
  /** Page d'origine, en minuscules : « inscription », « outils/generateur-qr-code »… */
  source: string;
  withSector?: boolean;
  className?: string;
}) {
  const id = React.useId();
  const shownAt = React.useRef(0);
  const [state, setState] = React.useState<State>({ kind: "idle" });
  const [consent, setConsent] = React.useState(false);

  React.useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!consent) {
      setState({ kind: "error", field: "consent", message: "Cochez la case pour être prévenu par email." });
      haptic("warning");
      return;
    }
    setState({ kind: "sending" });
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          sector: form.get("sector") || undefined,
          city: form.get("city") || undefined,
          website: form.get("website"),
          consent: true,
          source,
          elapsed: Date.now() - shownAt.current,
        }),
      });
      const result = (await response.json()) as { ok: boolean; status?: string; error?: string; message?: string };
      if (!result.ok) {
        setState({
          kind: "error",
          field: result.error === "email" ? "email" : undefined,
          message: result.message ?? "Envoi impossible. Réessayez.",
        });
        haptic("error");
        return;
      }
      setState({ kind: "done", already: result.status === "exists" });
      haptic("success");
    } catch {
      setState({ kind: "error", message: "Pas de connexion. Vérifiez votre réseau et réessayez." });
      haptic("error");
    }
  };

  if (state.kind === "done") {
    return (
      <output
        className={cn(
          "flex flex-col items-center gap-3 rounded-[24px] bg-bg-surface px-6 py-8 text-center shadow-(--shadow-border)",
          className,
        )}
      >
        <span className="relative grid size-16 place-items-center motion-safe:animate-[pop_0.6s_var(--ease-spring)_both]">
          <NdopMotifGlyph motif="roue" stitched className="absolute inset-0 size-full text-accent-text opacity-35" />
          <CheckCircleIcon className="relative size-8 text-success-text" />
        </span>
        <span className="text-headline">{state.already ? "Vous êtes déjà sur la liste." : "C'est noté."}</span>
        <span className="max-w-xs text-subhead text-text-secondary text-pretty">
          Nous vous écrivons dès l&apos;ouverture. Pas d&apos;autre email, et un lien pour vous désinscrire.
        </span>
      </output>
    );
  }

  const emailError = state.kind === "error" && state.field === "email";
  return (
    <form
      onSubmit={submit}
      noValidate
      className={cn(
        "flex flex-col gap-4 rounded-[24px] bg-bg-surface p-5 shadow-(--shadow-border) sm:p-6",
        className,
      )}
    >
      <Field className="flex flex-col gap-1.5" invalid={emailError}>
        <FieldLabel>Votre email</FieldLabel>
        <TextField
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="vous@exemple.com"
          leading={<LetterIcon />}
          aria-describedby={state.kind === "error" ? `${id}-error` : undefined}
        />
      </Field>
      {withSector ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field className="flex flex-col gap-1.5">
            <FieldLabel>Votre activité (facultatif)</FieldLabel>
            <TextField name="sector" autoComplete="organization-title" placeholder="Restaurant, salon…" />
          </Field>
          <Field className="flex flex-col gap-1.5">
            <FieldLabel>Votre ville (facultatif)</FieldLabel>
            <TextField name="city" autoComplete="address-level2" placeholder="Douala, Yaoundé…" />
          </Field>
        </div>
      ) : null}
      {/* Piège à robots : invisible et hors du parcours clavier. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute size-px overflow-hidden opacity-0"
      />
      <label className="flex items-start gap-3 text-subhead text-text-secondary">
        <Checkbox
          checked={consent}
          onCheckedChange={(checked) => setConsent(checked === true)}
          className="mt-0.5"
          aria-label="J'accepte d'être prévenu par email"
        />
        <span className="text-pretty">
          J&apos;accepte d&apos;être prévenu par email de l&apos;ouverture de tiekMoi. Désinscription à tout moment,{" "}
          <a href="/legal/confidentialite" className="font-medium text-accent-text underline-offset-4 hover:underline">
            détails
          </a>
          .
        </span>
      </label>
      {state.kind === "error" ? (
        <p id={`${id}-error`} role="alert" className="text-footnote font-medium text-danger-text">
          {state.message}
        </p>
      ) : null}
      <Button
        type="submit"
        variant="filled"
        size="xl"
        block
        loading={state.kind === "sending"}
        loadingLabel="Envoi…"
      >
        Rejoindre la liste d&apos;attente
      </Button>
    </form>
  );
}
