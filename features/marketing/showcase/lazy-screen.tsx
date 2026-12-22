"use client";

import * as React from "react";

/*
 * Les téléphones voisins : leur page n'est chargée qu'une fois l'accueil affiché et le
 * navigateur au repos. Le HTML servi ne contient que la première, sinon l'accueil partirait
 * avec quatre pages complètes, trop lourd en 3G. En attendant : la couverture et le nom.
 */

const Screen = React.lazy(() => import("./screen"));

const subscribe = (listener: () => void) => {
  if (ready) return () => {};
  const start = () => {
    ready = true;
    listener();
  };
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(start, { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(start, 1200);
  return () => window.clearTimeout(id);
};
let ready = false;

/** Un voisin qui n'arrive pas (réseau coupé) garde son affiche au lieu de faire tomber l'accueil. */
class KeepPoster extends React.Component<{ poster: React.ReactNode; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.poster : this.props.children;
  }
}

export function LazyScreen({ index, cover, title }: { index: number; cover?: string; title: string }) {
  const show = React.useSyncExternalStore(
    subscribe,
    () => ready,
    () => false,
  );
  const poster = (
    <div className="relative h-[820px] bg-bg-page">
      {cover ? (
        <>
          {/* oxlint-disable-next-line nextjs/no-img-element -- couverture WebP de 480 px */}
          <img
            src={cover}
            alt=""
            loading="lazy"
            className="h-[300px] w-full object-cover mask-[linear-gradient(180deg,#000_46%,transparent)]"
          />
        </>
      ) : null}
      <p className="px-5 pt-3 text-[34px] leading-[1.04] font-[570] tracking-[-0.04em]">{title}</p>
    </div>
  );
  if (!show) return poster;
  return (
    <KeepPoster poster={poster}>
      <React.Suspense fallback={poster}>
        <Screen index={index} />
      </React.Suspense>
    </KeepPoster>
  );
}
