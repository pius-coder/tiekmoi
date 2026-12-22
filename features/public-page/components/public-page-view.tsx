import { ChatRoundDotsIcon } from "@solar-icons/react/bold/chat-round-dots";
import type { PublicPage } from "../types";
import { buildPageModel } from "../model";
import { MobileDock } from "./mobile-dock";
import { CarteStyle, ProfilStyle, VitrineStyle } from "./page-styles";

/**
 * Page publique d'un établissement (/b/[slug]) : un des trois styles (Profil, Vitrine,
 * Carte, `page.style`), le dock flottant Contact · QR · Partager, et en Vitrine l'action
 * WhatsApp collée en bas. Server Component : seuls le statut ouvert, la galerie, le dock et
 * la feuille QR sont des îlots client.
 */
export function PublicPageView({ page, pageUrl }: { page: PublicPage; pageUrl: string }) {
  const model = buildPageModel(page);
  const Style = model.style === "vitrine" ? VitrineStyle : model.style === "carte" ? CarteStyle : ProfilStyle;

  return (
    <main data-style={model.style} className="relative min-h-dvh overflow-x-clip pb-32" style={model.themeVars}>
      <Style page={page} model={model} />
      <MobileDock
        page={page}
        pageUrl={pageUrl}
        qrInk={model.theme.qrInk}
        primary={
          model.style === "vitrine" && model.waHref
            ? { href: model.waHref, label: "WhatsApp", icon: <ChatRoundDotsIcon /> }
            : undefined
        }
      />
    </main>
  );
}
