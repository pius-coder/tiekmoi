"use client";

import { Dialog } from "@base-ui/react/dialog";
import { AltArrowLeftIcon } from "@solar-icons/react/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { CloseIcon } from "@solar-icons/react/linear/close";
import * as React from "react";
import { haptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import type { GalleryPhoto } from "../types";

/*
 * La visionneuse, en plein écran (HIG : une photo se regarde en plein écran, pas dans une
 * feuille). La vignette touchée grandit jusqu'à sa place, et y retourne quand on ferme.
 *
 * - Ouverture et fermeture : l'image finale part du cadre de la vignette, par transform et
 *   clip-path (jamais par largeur ou hauteur). La vignette est cachée pendant ce temps : on
 *   croit à un seul objet.
 * - Balayage horizontal natif ; tirer vers le bas suit le doigt, le fond s'éclaircit, et
 *   relâcher assez loin (ou assez vite) renvoie la photo dans sa vignette.
 * - Échap, flèches, bouton ; le focus revient à la vignette (Base UI).
 */

interface LightboxApi {
  open: (index: number) => void;
  register: (index: number, node: HTMLElement | null) => void;
  photos: readonly GalleryPhoto[];
  hidden: number | null;
  /** Dans un téléphone dessiné : la petite version suffit. */
  small: boolean;
}

const LightboxContext = React.createContext<LightboxApi | null>(null);

function useLightbox() {
  const api = React.use(LightboxContext);
  if (!api) throw new Error("PhotoThumb doit être placé dans un LightboxProvider");
  return api;
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const SHEET = "cubic-bezier(0.32, 0.72, 0, 1)";

/** Image clé qui place l'image `full` exactement sur le cadre `thumb` (recadrage compris). */
export function fromThumb(full: DOMRect, thumb: DOMRect, radius: number): Keyframe {
  const scale = Math.max(thumb.width / full.width, thumb.height / full.height);
  const x = thumb.left + thumb.width / 2 - (full.left + full.width / 2);
  const y = thumb.top + thumb.height / 2 - (full.top + full.height / 2);
  const cropX = (full.width - thumb.width / scale) / 2;
  const cropY = (full.height - thumb.height / scale) / 2;
  return {
    transform: `translate(${x}px, ${y}px) scale(${scale})`,
    clipPath: `inset(${cropY}px ${cropX}px round ${radius / scale}px)`,
  };
}

const pictureOf = (track: HTMLElement | null, i: number) =>
  track?.children[i]?.querySelector<HTMLElement>("[data-picture]") ?? null;

function fadeOut(stage: HTMLElement | null) {
  for (const node of stage?.querySelectorAll<HTMLElement>("[data-fade]") ?? []) {
    node.animate([{ opacity: getComputedStyle(node).opacity }, { opacity: 0 }], {
      duration: 260,
      easing: "ease-out",
      fill: "forwards",
    });
  }
}

/** Cadre de la vignette, si elle est encore à l'écran. */
function frameOf(node: HTMLElement | undefined) {
  const rect = node?.getBoundingClientRect();
  if (!node || !rect || rect.width === 0 || rect.bottom < 0 || rect.top > window.innerHeight) return null;
  return { rect, radius: Number.parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0 };
}

export function LightboxProvider({
  photos,
  name,
  small = false,
  children,
}: {
  photos: readonly GalleryPhoto[];
  name: string;
  small?: boolean;
  children: React.ReactNode;
}) {
  const [index, setIndex] = React.useState<number | null>(null);
  const [visible, setVisible] = React.useState(0);
  const thumbs = React.useRef(new Map<number, HTMLElement>());
  const track = React.useRef<HTMLDivElement>(null);
  const stage = React.useRef<HTMLDivElement>(null);
  const closing = React.useRef(false);
  const drag = React.useRef<{ x: number; y: number; t: number; on: boolean; dy: number } | null>(null);

  const register = React.useCallback((i: number, node: HTMLElement | null) => {
    if (node) thumbs.current.set(i, node);
    else thumbs.current.delete(i);
  }, []);

  const open = React.useCallback((i: number) => {
    haptic("light");
    closing.current = false;
    setVisible(i);
    setIndex(i);
  }, []);

  /* Entrée : l'image déjà posée à sa place part du cadre de la vignette. */
  const enter = React.useCallback((node: HTMLDivElement | null) => {
    track.current = node;
    if (!node) return;
    const start = Number(node.dataset.start);
    node.scrollLeft = start * node.clientWidth;
    const image = node.children[start]?.querySelector<HTMLElement>("[data-picture]");
    const source = thumbs.current.get(start);
    if (!image?.animate || !source || reducedMotion()) return;
    const radius = Number.parseFloat(getComputedStyle(source).borderTopLeftRadius) || 0;
    image.animate(
      [
        fromThumb(image.getBoundingClientRect(), source.getBoundingClientRect(), radius),
        { transform: "none", clipPath: "inset(0px 0px round 0px)" },
      ],
      { duration: 460, easing: SHEET },
    );
  }, []);

  const close = React.useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const i = track.current ? Math.round(track.current.scrollLeft / track.current.clientWidth) : 0;
    const image = pictureOf(track.current, i);
    const done = () => {
      setIndex(null);
      closing.current = false;
    };
    if (!image?.animate || reducedMotion()) return done();
    const from = getComputedStyle(image).transform;
    image.style.transform = "none";
    const target = frameOf(thumbs.current.get(i));
    const end: Keyframe = target
      ? fromThumb(image.getBoundingClientRect(), target.rect, target.radius)
      : { transform: "translateY(40px) scale(0.92)", clipPath: "inset(0px 0px round 0px)", opacity: 0 };
    fadeOut(stage.current);
    const animation = image.animate(
      [{ transform: from === "none" ? "none" : from, clipPath: "inset(0px 0px round 0px)" }, end],
      { duration: target ? 360 : 220, easing: SHEET, fill: "forwards" },
    );
    animation.finished.then(done, done);
  }, []);

  const step = (delta: number) => {
    const root = track.current;
    if (!root) return;
    const next = Math.max(0, Math.min(photos.length - 1, visible + delta));
    root.scrollTo({ left: next * root.clientWidth, behavior: reducedMotion() ? "auto" : "smooth" });
  };

  const onPointerDown = (event: React.PointerEvent) => {
    if ((event.target as HTMLElement).closest("button")) return;
    drag.current = { x: event.clientX, y: event.clientY, t: event.timeStamp, on: false, dy: 0 };
  };
  const onPointerMove = (event: React.PointerEvent) => {
    const state = drag.current;
    if (!state) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.on) {
      if (Math.abs(dy) < 8 || Math.abs(dy) < Math.abs(dx) * 1.2) return;
      state.on = true;
      stage.current?.setPointerCapture(event.pointerId);
    }
    state.dy = dy;
    const image = pictureOf(track.current, visible);
    const progress = Math.min(1, Math.abs(dy) / 420);
    if (image) image.style.transform = `translate(${dx * 0.7}px, ${dy}px) scale(${1 - progress * 0.24})`;
    stage.current?.style.setProperty("--dim", String(1 - progress * 0.85));
  };
  const onPointerUp = (event: React.PointerEvent) => {
    const state = drag.current;
    drag.current = null;
    if (!state?.on) return;
    const speed = Math.abs(state.dy) / Math.max(1, event.timeStamp - state.t);
    if (Math.abs(state.dy) > 110 || speed > 0.6) {
      haptic("light");
      close();
      return;
    }
    const image = pictureOf(track.current, visible);
    if (!image) return;
    const from = image.style.transform;
    image.style.transform = "";
    image.animate?.([{ transform: from }, { transform: "none" }], { duration: 420, easing: SHEET });
    stage.current?.style.setProperty("--dim", "1");
  };

  const api = React.useMemo<LightboxApi>(
    () => ({ open, register, photos, hidden: index === null ? null : visible, small }),
    [open, register, photos, index, visible, small],
  );
  const current = photos[visible];

  return (
    <LightboxContext value={api}>
      {children}
      <Dialog.Root
        open={index !== null}
        onOpenChange={(next) => {
          if (!next) close();
        }}
      >
        <Dialog.Portal>
          <Dialog.Popup
            ref={stage}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") step(-1);
              if (event.key === "ArrowRight") step(1);
            }}
            initialFocus={false}
            tabIndex={-1}
            className="fixed inset-0 z-[90] touch-pan-x overflow-hidden text-white outline-none select-none [--dim:1]"
          >
            <div
              data-fade=""
              className="absolute inset-0 animate-[tm-fade_0.28s_ease-out] bg-black/95 opacity-(--dim)"
            />
            {index === null ? null : (
              <div
                ref={enter}
                data-start={index}
                onScroll={(event) => {
                  const root = event.currentTarget;
                  const next = Math.round(root.scrollLeft / root.clientWidth);
                  if (next !== visible && next >= 0 && next < photos.length) {
                    haptic("selection");
                    setVisible(next);
                  }
                }}
                className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-contain [scrollbar-width:none]"
              >
                {photos.map((photo, i) => (
                  <div key={photo.url} className="grid size-full shrink-0 snap-center snap-always place-items-center">
                    <div
                      data-picture=""
                      className="will-change-transform"
                      style={{
                        aspectRatio: `${photo.width} / ${photo.height}`,
                        width: `min(100vw, calc((100dvh - 11rem) * ${photo.width / photo.height}), 68rem)`,
                      }}
                    >
                      {/* oxlint-disable-next-line nextjs/no-img-element -- photos WebP en deux tailles, sans surcoût client */}
                      <img
                        src={photo.url}
                        style={{ backgroundImage: `url(${photo.thumb ?? photo.url})` }}
                        alt={photo.alt}
                        loading={Math.abs(i - index) <= 1 ? "eager" : "lazy"}
                        draggable={false}
                        className="size-full bg-cover object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div
              data-fade=""
              className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3 pt-[max(0.75rem,env(safe-area-inset-top))] opacity-(--dim)"
            >
              <Dialog.Close
                aria-label="Fermer la photo"
                className="pointer-events-auto grid size-11 place-items-center rounded-full bg-white/14 transition-[scale,background-color] duration-200 ease-out hover:bg-white/22 pressed:scale-[0.94] [&_svg]:size-5"
              >
                <CloseIcon />
              </Dialog.Close>
              <Dialog.Title className="text-[15px] font-medium tabular">
                {visible + 1} sur {photos.length}
                <span className="sr-only">, photos de {name}</span>
              </Dialog.Title>
              <span className="size-11" />
            </div>
            <div
              data-fade=""
              className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] opacity-(--dim)"
            >
              <p
                key={visible}
                className="tm-enter text-center text-[15px] text-pretty text-white/90"
                aria-live="polite"
              >
                {current?.caption}
                {current?.credit ? (
                  <span className="mt-1 block text-[12px] text-white/55">Photo : {current.credit}</span>
                ) : null}
              </p>
              <div aria-hidden="true" className="flex gap-1.5">
                {photos.map((photo, i) => (
                  <span
                    key={photo.url}
                    className={cn(
                      "h-[5px] w-[5px] origin-center rounded-full bg-white transition-[opacity,scale] duration-300",
                      i === visible ? "scale-125 opacity-100" : "opacity-35",
                    )}
                  />
                ))}
              </div>
            </div>
            {[
              { label: "Photo précédente", side: "left-4", delta: -1, icon: <AltArrowLeftIcon /> },
              { label: "Photo suivante", side: "right-4", delta: 1, icon: <AltArrowRightIcon /> },
            ].map((arrow) => (
              <button
                key={arrow.side}
                type="button"
                aria-label={arrow.label}
                disabled={visible + arrow.delta < 0 || visible + arrow.delta >= photos.length}
                onClick={() => step(arrow.delta)}
                className={cn(
                  "absolute top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/14 transition-[opacity,background-color,scale] duration-200 hover:bg-white/22 pressed:scale-95 disabled:pointer-events-none disabled:opacity-0 pointer-fine:grid [&_svg]:size-5",
                  arrow.side,
                )}
              >
                {arrow.icon}
              </button>
            ))}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </LightboxContext>
  );
}

/** Une vignette. À placer n'importe où dans la page : elle ouvre la visionneuse sur sa photo. */
export function PhotoThumb({
  index,
  className,
  imageClassName,
  children,
  eager = false,
  primary = true,
  sizes = "(min-width: 48rem) 320px, 50vw",
}: {
  index: number;
  className?: string;
  imageClassName?: string;
  children?: React.ReactNode;
  eager?: boolean;
  /** Une seule vignette par photo sert de point de retour. */
  primary?: boolean;
  sizes?: string;
}) {
  const { open, register, photos, hidden, small } = useLightbox();
  const photo = photos[index];
  const ref = React.useCallback(
    (node: HTMLButtonElement | null) => {
      if (primary) register(index, node);
    },
    [index, primary, register],
  );
  if (!photo) return null;
  return (
    <button
      ref={ref}
      type="button"
      aria-label={`Agrandir : ${photo.caption ?? photo.alt}`}
      onClick={() => open(index)}
      className={cn(
        "group/thumb relative block overflow-hidden bg-bg-fill img-outline transition-[scale] duration-200 ease-out pressed:scale-[0.98]",
        className,
      )}
      style={hidden === index && primary ? { opacity: 0 } : undefined}
    >
      {/* oxlint-disable-next-line nextjs/no-img-element -- photos WebP en deux tailles, sans surcoût client */}
      <img
        src={photo.thumb ?? photo.url}
        srcSet={photo.thumb && !small ? `${photo.thumb} 480w, ${photo.url} 1200w` : undefined}
        sizes={sizes}
        alt={photo.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={cn(
          "size-full object-cover transition-[scale] duration-500 ease-out group-hover/thumb:scale-[1.03]",
          imageClassName,
        )}
      />
      {children}
    </button>
  );
}
