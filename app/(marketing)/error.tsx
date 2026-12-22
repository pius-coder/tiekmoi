"use client";

import { Crash } from "@/features/errors/crash";

/* L'en-tête et le pied de page viennent du layout : ils restent utilisables. */
export default function MarketingError({ error }: { error: Error & { digest?: string } }) {
  return <Crash error={error} />;
}
