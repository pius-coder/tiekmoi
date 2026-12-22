"use client";

import { Crash } from "@/features/errors/crash";

/* Placé au-dessus de `[slug]` : il couvre aussi une panne du layout, qui lit le commerce. */
export default function PublicBusinessError({ error }: { error: Error & { digest?: string } }) {
  return <Crash error={error} shop />;
}
