"use client";

import * as React from "react";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { QrCodeIcon } from "@solar-icons/react/linear/qr-code";
import { ShareIcon } from "@solar-icons/react/linear/share";
import { UserCircleIcon } from "@solar-icons/react/linear/user-circle";
import { useIsland } from "@/components/ui/island";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import type { PublicPage } from "../types";
import { buildVCard } from "../utils";
import { QrSheet } from "./qr-sheet";

/**
 * Dock flottant iOS 26/27 (sans Liquid Glass : flou givré material-regular) pour la page publique.
 * Trois actions : Contact (.vcf), QR code (feuille Base UI), Partager (Web Share / copie).
 */
export function MobileDock({
  page,
  pageUrl,
  qrInk,
  primary,
}: {
  page: PublicPage;
  pageUrl: string;
  qrInk: string;
  /** Action principale collée en bas (style Vitrine) : les trois autres passent en icônes. */
  primary?: { href: string; label: string; icon: React.ReactNode };
}) {
  const compact = Boolean(primary);
  const island = useIsland();
  const [contactSaved, setContactSaved] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [qrOpen, setQrOpen] = React.useState(false);

  const saveContact = () => {
    const liveUrl = typeof window === "undefined" ? pageUrl : window.location.href;
    const vcard = buildVCard(page, liveUrl);
    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const filename = `${(page.vcard?.fullName || page.name || "contact")
      .replace(/[^\w\u00C0-\u024F -]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .toLowerCase()}.vcf`;

    const link = document.createElement("a");
    link.href = href;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);

    setContactSaved(true);
    island.success("Contact enregistré", page.name);
    window.setTimeout(() => setContactSaved(false), 2200);
  };

  const sharePage = async () => {
    const liveUrl = typeof window === "undefined" ? pageUrl : window.location.href;
    const displayUrl = liveUrl.replace(/^https?:\/\//, "");
    haptic("light");

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: page.name,
          text: page.tagline || `${page.name} — ${page.category}`,
          url: liveUrl,
        });
        return;
      } catch {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(liveUrl);
      setShared(true);
      island.success("Lien copié", displayUrl);
      window.setTimeout(() => setShared(false), 1800);
    } catch {
      island.info("Lien de la page", displayUrl);
    }
  };

  return (
    <>
      <nav
        aria-label="Actions de la page"
        className={cn(
          "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-[30rem] items-center gap-1 rounded-full border border-border-separator p-1.5",
          "material-thick shadow-raised sm:inset-x-auto sm:left-1/2 sm:w-auto sm:max-w-none sm:-translate-x-1/2",
        )}
      >
        {primary ? (
          <a
            href={primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "btn-solid inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-4 text-subhead font-semibold whitespace-nowrap select-none sm:flex-initial sm:px-5",
              "[--btn-color:var(--color-whatsapp-solid)] [--btn-color-hover:var(--color-whatsapp-solid)]",
              "transition-[scale] duration-200 ease-out pressed:scale-[0.96] [&_svg]:size-[19px] [&_svg]:shrink-0",
            )}
          >
            {primary.icon}
            <span className="truncate">{primary.label}</span>
          </a>
        ) : null}
        <button
          type="button"
          onClick={saveContact}
          className={cn(
            "inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-3 text-subhead font-semibold whitespace-nowrap text-text-primary select-none sm:flex-initial sm:px-4",
            "transition-[scale,background-color] duration-200 ease-out hover:bg-bg-fill pressed:scale-[0.96] pressed:bg-bg-fill-strong [--solar-stroke-width:1.75] [&_svg]:size-[19px] [&_svg]:shrink-0",
            compact && "w-11 flex-none px-0 sm:px-0",
          )}
        >
          {contactSaved ? <CheckIcon /> : <UserCircleIcon />}
          <span className={compact ? "sr-only" : "hidden sm:inline"}>
            {contactSaved ? "Contact enregistré" : "Ajouter au contact"}
          </span>
          {compact ? null : <span className="sm:hidden">{contactSaved ? "Enregistré" : "Contact"}</span>}
        </button>

        <button
          type="button"
          onClick={() => {
            haptic("selection");
            setQrOpen(true);
          }}
          aria-label="Afficher le QR code"
          className={cn(
            "inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-3 text-subhead font-semibold whitespace-nowrap text-text-primary select-none sm:flex-initial sm:px-4",
            "transition-[scale,background-color] duration-200 ease-out hover:bg-bg-fill pressed:scale-[0.96] pressed:bg-bg-fill-strong [--solar-stroke-width:1.75] [&_svg]:size-[19px] [&_svg]:shrink-0",
            compact && "w-11 flex-none px-0 sm:px-0",
          )}
        >
          <QrCodeIcon />
          {compact ? null : <span className="hidden sm:inline">QR code</span>}
          {compact ? null : <span className="sm:hidden">QR</span>}
        </button>

        <button
          type="button"
          onClick={sharePage}
          style={
            {
              "--btn-color": "var(--page-accent)",
              "--btn-color-hover": "var(--page-accent)",
              "--color-text-on-accent": "var(--page-accent-ink)",
            } as React.CSSProperties
          }
          className={cn(
            "btn-solid inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-3.5 text-subhead font-semibold whitespace-nowrap select-none sm:flex-initial sm:px-5",
            "transition-[scale,opacity] duration-200 ease-out pressed:scale-[0.96] [--solar-stroke-width:1.75] [&_svg]:size-[19px] [&_svg]:shrink-0",
            compact && "w-11 flex-none px-0 sm:px-0",
          )}
        >
          {shared ? <CheckIcon /> : <ShareIcon />}
          <span className={compact ? "sr-only" : undefined}>{shared ? "Copié" : "Partager"}</span>
        </button>
      </nav>

      <QrSheet
        open={qrOpen}
        onOpenChange={setQrOpen}
        url={pageUrl}
        pageName={page.name}
        slug={page.slug}
        qrInk={qrInk}
        logo={page.logo}
      />
    </>
  );
}
