"use client";

import { CheckIcon } from "@solar-icons/react/linear/check";
import { QrCodeIcon } from "@solar-icons/react/linear/qr-code";
import { ShareIcon } from "@solar-icons/react/linear/share";
import { UserPlusIcon } from "@solar-icons/react/linear/user-plus";
import * as React from "react";
import { useIsland } from "@/components/ui/island";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import { computePageAccentTheme, buildVCard } from "../utils";
import type { PublicPage } from "../types";
import { LiveDot, useLive } from "./live";

type QrSheetComponent = typeof import("./qr-sheet").QrSheet;

/* Partager, enregistrer le contact, afficher le QR code : une seule logique pour les trois designs. */

export function usePageActions(page: PublicPage, pageUrl: string) {
  const island = useIsland();
  const [done, setDone] = React.useState<"share" | "contact" | null>(null);
  const flash = (kind: "share" | "contact") => {
    setDone(kind);
    window.setTimeout(() => setDone(null), 1800);
  };

  const share = async () => {
    const url = window.location.pathname.startsWith("/b/") ? window.location.href : pageUrl;
    haptic("light");
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: page.name, text: page.tagline ?? page.category, url });
      } catch {
        /* partage annulé */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      flash("share");
      island.success("Lien copié", url.replace(/^https?:\/\//, ""));
    } catch {
      island.info("Lien de la page", url.replace(/^https?:\/\//, ""));
    }
  };

  const saveContact = () => {
    const blob = new Blob([buildVCard(page, pageUrl)], { type: "text/vcard;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = `${page.slug}.vcf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(href);
    flash("contact");
    island.success("Contact enregistré", page.name);
  };

  return { share, saveContact, done };
}

function Swap({ on, a, b }: { on: boolean; a: React.ReactNode; b: React.ReactNode }) {
  return (
    <span className="tm-swap">
      <span data-on={!on}>{a}</span>
      <span data-on={on}>{b}</span>
    </span>
  );
}

const round =
  "relative grid size-10 place-items-center rounded-full transition-[scale,background-color,color] duration-200 ease-out pressed:scale-[0.92] [--solar-stroke-width:1.75] [&_svg]:size-5 after:absolute after:-inset-0.5";

/**
 * La barre du haut. En haut de page : des boutons ronds posés sur la couverture. Dès que le
 * nom sort de l'écran, il se replie dans la barre avec le logo et le point de statut : on
 * sait toujours chez qui l'on est.
 */
export function TopBar({
  page,
  pageUrl,
  mark,
  overlay = "photo",
  className,
}: {
  page: PublicPage;
  pageUrl: string;
  mark: React.ReactNode;
  /** Fond des boutons avant le repli : sur une photo ou sur la page. */
  overlay?: "photo" | "surface";
  className?: string;
}) {
  const root = React.useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = React.useState(false);
  const [qr, setQr] = React.useState(false);
  const [QrSheet, setQrSheet] = React.useState<QrSheetComponent | null>(null);
  const island = useIsland();
  const { share, saveContact, done } = usePageActions(page, pageUrl);
  const live = useLive(page.hours, page.timezone);

  /* La feuille QR (et sa bibliothèque) ne se charge qu'au premier appui : elle ne pèse rien à
     l'arrivée. Si le réseau coupe à ce moment, on le dit et la page reste en place. */
  const openQr = async () => {
    try {
      if (!QrSheet) {
        const loaded = await import("./qr-sheet");
        setQrSheet(() => loaded.QrSheet);
      }
      setQr(true);
    } catch {
      island.info("QR code indisponible", "Vérifiez la connexion, puis réessayez");
    }
  };

  React.useEffect(() => {
    const title = root.current?.closest("[data-page]")?.querySelector("[data-title]");
    if (!title || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setCollapsed(!entry.isIntersecting && entry.boundingClientRect.top < (entry.rootBounds?.height ?? 600) / 2),
      { rootMargin: "-64px 0px 0px 0px" },
    );
    observer.observe(title);
    return () => observer.disconnect();
  }, []);

  const button = cn(
    round,
    collapsed
      ? "text-text-primary hover:bg-bg-fill"
      : overlay === "photo"
        ? "bg-black/38 text-white hover:bg-black/50"
        : "bg-bg-surface text-text-primary shadow-(--shadow-border) hover:shadow-(--shadow-border-hover)",
  );

  return (
    <div ref={root} data-collapsed={collapsed} className={cn("sticky top-0 z-30 h-0", className)}>
      <div className="relative">
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 top-0 h-[calc(var(--safe-top,0px)+3.5rem)] bg-bg-page transition-opacity duration-200",
            collapsed ? "opacity-100" : "opacity-0",
          )}
        />
        <div className="relative mx-auto box-content flex h-14 max-w-(--page-width,34rem) items-center gap-2 px-3 pt-(--safe-top,0px)">
          <a
            href="#haut"
            tabIndex={collapsed ? undefined : -1}
            aria-hidden={!collapsed}
            onClick={(event) => {
              event.preventDefault();
              const top = root.current?.closest("[data-page]");
              top?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              });
            }}
            className={cn(
              "flex min-w-0 flex-1 items-center gap-2.5 rounded-full py-1 ps-1 pe-3 transition-[opacity,translate,filter] duration-300 ease-spring",
              !collapsed && "pointer-events-none translate-y-2.5 opacity-0 blur-[3px]",
            )}
          >
            <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-(--page-accent-subtle) text-(--page-accent-text)">
              {mark}
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-[15px] font-[560] tracking-[-0.01em]">{page.name}</span>
              <span className="flex items-center gap-1.5 text-[12.5px] text-text-secondary">
                {page.hours.length > 0 ? <LiveDot state={live} className="size-1.5" /> : null}
                <span className="truncate">{page.hours.length > 0 ? live.label : page.category}</span>
              </span>
            </span>
          </a>
          <span className="ms-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={saveContact}
              aria-label="Enregistrer le contact"
              className={cn(button, "max-[340px]:hidden")}
            >
              <Swap on={done === "contact"} a={<UserPlusIcon />} b={<CheckIcon />} />
            </button>
            <button type="button" onClick={openQr} aria-label="Afficher le QR code" className={button}>
              <QrCodeIcon />
            </button>
            <button type="button" onClick={share} aria-label="Partager la page" className={button}>
              <Swap on={done === "share"} a={<ShareIcon />} b={<CheckIcon />} />
            </button>
          </span>
        </div>
      </div>
      {QrSheet ? (
        <QrSheet
          open={qr}
          onOpenChange={setQr}
          url={pageUrl}
          pageName={page.name}
          slug={page.slug}
          qrInk={computePageAccentTheme(page.accent).qrInk}
          logo={page.logo}
        />
      ) : null}
    </div>
  );
}
