import type * as React from "react";
import { buildPageModel } from "../model";
import type { PageStyle, PublicPage } from "../types";
import { DesignComptoir } from "./design-comptoir";
import { DesignDevanture } from "./design-devanture";
import { DesignQuartier } from "./design-quartier";
import { LightboxProvider } from "./lightbox";
import { OrderDock, OrderProvider } from "./order";
import "./page.css";

const designs = { devanture: DesignDevanture, comptoir: DesignComptoir, quartier: DesignQuartier } as const;

/**
 * La page d'un commerce (/b/[slug]), dans son style (`page.style`, RG-21). Une seule
 * implémentation : la page publique et l'écran du téléphone de la landing (`embedded`). La
 * mise en page suit la largeur du conteneur (`@container`), pas celle de la fenêtre : dans
 * un téléphone dessiné, elle reste celle d'un téléphone.
 */
export function PublicPageView({
  page,
  pageUrl,
  style,
  embedded = false,
}: {
  page: PublicPage;
  pageUrl: string;
  /** Force un style (démonstration). Par défaut, celui de la page. */
  style?: PageStyle;
  embedded?: boolean;
}) {
  const model = buildPageModel(page);
  const Design = designs[style ?? model.style];
  return (
    <div
      data-page={style ?? model.style}
      className="@container/page relative min-h-full bg-bg-page text-start text-text-primary"
      style={
        {
          ...model.themeVars,
          "--page-width": "34rem",
          "--safe-top": embedded ? "50px" : "env(safe-area-inset-top, 0px)",
        } as React.CSSProperties
      }
    >
      <OrderProvider services={page.services ?? []}>
        <LightboxProvider photos={page.gallery} name={page.name} small={embedded}>
          <Design page={page} model={model} pageUrl={pageUrl} embedded={embedded} />
          <OrderDock page={page} />
        </LightboxProvider>
      </OrderProvider>
    </div>
  );
}
