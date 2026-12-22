"use client";

import { RestartIcon } from "@solar-icons/react/linear/restart";
import * as React from "react";
import { buttonVariants } from "@/components/ui/button-variants";

/** Recharge la page entière : après une panne ou une coupure, c'est la reprise la plus sûre. */
export function RetryButton() {
  const [busy, setBusy] = React.useState(false);
  return (
    <button
      type="button"
      aria-disabled={busy}
      onClick={() => {
        if (busy) return;
        setBusy(true);
        window.location.reload();
      }}
      className={buttonVariants({ variant: "filled", size: "lg" })}
    >
      <RestartIcon />
      {busy ? "Nouvel essai…" : "Réessayer"}
    </button>
  );
}
