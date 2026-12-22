"use client";

import * as React from "react";
import { ErrorScreen } from "./error-screen";

const subscribe = (listener: () => void) => {
  window.addEventListener("online", listener);
  window.addEventListener("offline", listener);
  return () => {
    window.removeEventListener("online", listener);
    window.removeEventListener("offline", listener);
  };
};

/**
 * Ce que montrent tous les `error.tsx`. Sans réseau, l'écran le dit au lieu d'accuser le
 * service, puis la page se recharge seule au retour de la connexion.
 */
export function Crash({
  error,
  shop = false,
  brand = false,
}: {
  error: Error & { digest?: string };
  shop?: boolean;
  brand?: boolean;
}) {
  const online = React.useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );

  React.useEffect(() => {
    const reload = () => window.location.reload();
    window.addEventListener("online", reload);
    return () => window.removeEventListener("online", reload);
  }, []);

  return (
    <div role="alert">
      <ErrorScreen
        state={online ? (shop ? "commerce-en-panne" : "panne") : "hors-connexion"}
        shop={shop}
        brand={brand}
        reference={online ? error.digest : undefined}
      />
    </div>
  );
}
