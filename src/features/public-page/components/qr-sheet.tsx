"use client";

import * as React from "react";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/display";
import { useIsland } from "@/components/ui/island";
import { Sheet, SheetContent, SheetHeader, SheetHeaderButton } from "@/components/ui/sheet";
import { haptic } from "@/lib/haptics";

function loadLogo(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

type QrModule = typeof import("qrcode");

function drawQrToCanvas(
  QRCode: QrModule,
  canvas: HTMLCanvasElement,
  url: string,
  dark: string,
  margin = 3,
  target = 1024,
): number {
  const qr = QRCode.create(url, { errorCorrectionLevel: "H" });
  const count = qr.modules.size;
  const data = qr.modules.data as unknown as Uint8Array;
  const total = count + margin * 2;
  const scale = Math.max(2, Math.floor(target / total));
  const dim = total * scale;

  canvas.width = dim;
  canvas.height = dim;

  const ctx = canvas.getContext("2d");
  if (!ctx) return 0;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, dim, dim);
  ctx.fillStyle = dark;

  for (let row = 0; row < count; row += 1) {
    for (let col = 0; col < count; col += 1) {
      if (data[row * count + col]) {
        ctx.fillRect((col + margin) * scale, (row + margin) * scale, scale, scale);
      }
    }
  }
  return dim;
}

/** Feuille QR code (Base UI Sheet) : aperçu haute correction + téléchargement PNG/SVG + copie du lien. */
export function QrSheet({
  open,
  onOpenChange,
  url,
  pageName,
  slug,
  qrInk,
  logo,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  url: string;
  pageName: string;
  slug: string;
  qrInk: string;
  logo?: string;
}) {
  const island = useIsland();
  const [output, setOutput] = React.useState<{ png: string; svg: string } | null>(null);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!open || !url) return;
    let cancelled = false;

    const generate = async () => {
      const QRCode = (await import("qrcode")).default;
      const svg = await QRCode.toString(url, {
        type: "svg",
        margin: 3,
        errorCorrectionLevel: "H",
        color: { dark: qrInk, light: "#ffffff" },
      });

      let png = "";
      try {
        const canvas = document.createElement("canvas");
        const dim = drawQrToCanvas(QRCode, canvas, url, qrInk, 3, 1024);
        if (dim && logo) {
          try {
            const img = await loadLogo(logo);
            const ctx = canvas.getContext("2d");
            if (ctx) {
              const box = dim * 0.18;
              const pad = dim * 0.025;
              const x = (dim - box) / 2;
              const y = (dim - box) / 2;
              ctx.save();
              drawRoundedRect(ctx, x - pad, y - pad, box + pad * 2, box + pad * 2, dim * 0.035);
              ctx.fillStyle = "#ffffff";
              ctx.fill();
              ctx.clip();
              ctx.drawImage(img, x, y, box, box);
              ctx.restore();
            }
          } catch {
            /* logo facultatif */
          }
        }
        if (dim) png = canvas.toDataURL("image/png");
      } catch {
        png = "";
      }

      if (!cancelled) {
        setOutput({ png, svg });
      }
    };

    void generate();
    return () => {
      cancelled = true;
    };
  }, [open, url, qrInk, logo]);

  const previewSrc = output?.png || (output ? `data:image/svg+xml;utf8,${encodeURIComponent(output.svg)}` : "");
  const displayUrl = url.replace(/^https?:\/\//, "");

  const download = (kind: "png" | "svg") => {
    if (!output) return;
    const useSvg = kind === "svg" || !output.png;
    const href = useSvg
      ? URL.createObjectURL(new Blob([output.svg], { type: "image/svg+xml;charset=utf-8" }))
      : output.png;
    const link = document.createElement("a");
    link.href = href;
    link.download = `qr-${slug}.${kind}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (useSvg) URL.revokeObjectURL(href);
    island.success(`QR code ${kind.toUpperCase()} téléchargé`, pageName);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const area = document.createElement("textarea");
      area.value = url;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    haptic("success");
    setCopied(true);
    island.success("Lien copié", displayUrl);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader
          title="QR code"
          description={pageName}
          leading={<SheetHeaderButton kind="close" label="Fermer le QR code" />}
        />
        <div className="flex flex-col items-center gap-4 px-5 pb-6">
          <div className="grid aspect-square w-full max-w-[260px] place-items-center rounded-xl bg-white p-3.5 shadow-border squircle">
            {previewSrc ? (
              <>
                {/* oxlint-disable-next-line nextjs/no-img-element -- data URI PNG/SVG générée côté client */}
                <img
                  src={previewSrc}
                  alt={`QR code de ${pageName}`}
                  width={232}
                  height={232}
                  className="size-full rounded-sm"
                />
              </>
            ) : (
              <Skeleton className="size-full rounded-sm" />
            )}
          </div>
          <p className="max-w-full truncate text-footnote font-medium text-text-secondary">{displayUrl}</p>
          <div className="grid w-full grid-cols-2 gap-2">
            <Button variant="surface" size="lg" block disabled={!output} onClick={() => download("png")}>
              <DownloadMinimalisticIcon />
              PNG
            </Button>
            <Button variant="surface" size="lg" block disabled={!output} onClick={() => download("svg")}>
              <DownloadMinimalisticIcon />
              SVG
            </Button>
          </div>
          <Button variant="gray" size="lg" block onClick={copyLink}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? "Lien copié" : "Copier le lien"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
