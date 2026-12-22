"use client";

import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/*
 * Aperçu et export d'un QR code (PNG 1024 px et SVG vectoriel), calculés dans le navigateur
 * avec la bibliothèque `qrcode` déjà utilisée par la feuille QR des pages publiques. Correction
 * d'erreur « M » par défaut : assez solide pour une vitrine, plus léger à scanner que « H ».
 */

type Output = { png: string; svg: string };

async function render(value: string, ink: string): Promise<Output> {
  const QRCode = (await import("qrcode")).default;
  const options = { errorCorrectionLevel: "M" as const, margin: 3, color: { dark: ink, light: "#ffffff" } };
  const [png, svg] = await Promise.all([
    QRCode.toDataURL(value, { ...options, width: 1024 }),
    QRCode.toString(value, { ...options, type: "svg" }),
  ]);
  return { png, svg };
}

export function QrOutput({
  value,
  fileName,
  ink = "#1b2350",
  emptyLabel = "Remplissez le formulaire : le QR code apparaît ici.",
  className,
}: {
  value: string;
  fileName: string;
  ink?: string;
  emptyLabel?: string;
  className?: string;
}) {
  const [output, setOutput] = React.useState<Output | null>(null);
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    if (!value) return;
    let alive = true;
    const timer = window.setTimeout(() => {
      render(value, ink)
        .then((next) => {
          if (!alive) return;
          setOutput(next);
          setError(false);
        })
        .catch(() => {
          if (alive) setError(true);
        });
    }, 160);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [value, ink]);

  const download = (kind: "png" | "svg") => {
    if (!output) return;
    const href =
      kind === "png"
        ? output.png
        : URL.createObjectURL(new Blob([output.svg], { type: "image/svg+xml;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = href;
    link.download = `${fileName}.${kind}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    if (kind === "svg") window.setTimeout(() => URL.revokeObjectURL(href), 1000);
    haptic("success");
  };

  const ready = Boolean(value && output && !error);
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="relative mx-auto grid aspect-square w-full max-w-[17rem] place-items-center rounded-[26px] bg-white p-4 shadow-raised">
        {ready && output ? (
          // oxlint-disable-next-line nextjs/no-img-element -- image générée dans le navigateur (data URL)
          <img
            src={output.png}
            alt="Aperçu du QR code"
            className="size-full motion-safe:animate-[pop_0.4s_var(--ease-spring)_both]"
          />
        ) : (
          <span className="px-6 text-center text-subhead text-[oklch(0.45_0.02_263)] text-pretty">
            {error ? "Ce contenu est trop long pour un QR code. Raccourcissez-le." : emptyLabel}
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="surface" size="lg" disabled={!ready} onClick={() => download("png")}>
          <DownloadMinimalisticIcon />
          PNG
        </Button>
        <Button variant="surface" size="lg" disabled={!ready} onClick={() => download("svg")}>
          <DownloadMinimalisticIcon />
          SVG
        </Button>
      </div>
    </div>
  );
}
