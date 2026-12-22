import type * as React from "react";
import { buildPageModel } from "../model";
import type { PageV3 as Page } from "./data";
import { DesignComptoir } from "./design-comptoir";
import { DesignQuartier } from "./design-quartier";
import { DesignRue } from "./design-rue";
import { LightboxProvider } from "./lightbox";
import { OrderDock, OrderProvider } from "./order";
import "./page-v3.css";

export type DesignKey = "rue" | "comptoir" | "quartier";

const designs = { rue: DesignRue, comptoir: DesignComptoir, quartier: DesignQuartier } as const;

/**
 * La page d'un commerce. Une seule implémentation : la page publique et l'écran du téléphone
 * de la landing (`embedded`). La mise en page suit la largeur du conteneur (`@container`),
 * pas celle de la fenêtre : dans un téléphone dessiné, elle reste celle d'un téléphone.
 */
export function PageV3View({
  page,
  design,
  pageUrl,
  embedded = false,
}: {
  page: Page;
  design: DesignKey;
  pageUrl: string;
  embedded?: boolean;
}) {
  const model = buildPageModel(page);
  const Design = designs[design];
  return (
    <div
      data-page-v3={design}
      className="@container/page relative min-h-full bg-bg-page text-start text-text-primary"
      style={
        {
          ...model.themeVars,
          "--page-width": "34rem",
          "--safe-top": embedded ? "50px" : "env(safe-area-inset-top, 0px)",
        } as React.CSSProperties
      }
    >
      <OrderProvider services={page.extra.services}>
        <LightboxProvider photos={page.extra.photos} slug={page.slug} name={page.name}>
          <Design page={page} model={model} pageUrl={pageUrl} embedded={embedded} />
          <OrderDock page={page} />
        </LightboxProvider>
      </OrderProvider>
    </div>
  );
}
