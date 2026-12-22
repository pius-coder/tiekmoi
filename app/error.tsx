"use client";

import { Crash } from "@/features/errors/crash";

/* Toute zone sans `error.tsx` à elle : authentification, catalogue. */
export default function RootError({ error }: { error: Error & { digest?: string } }) {
  return <Crash error={error} brand />;
}
