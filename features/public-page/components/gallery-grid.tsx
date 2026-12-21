"use client";

import * as React from "react";
import { AltArrowLeftIcon } from "@solar-icons/react/linear/alt-arrow-left";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { IconButton } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetHeaderButton } from "@/components/ui/sheet";
import { haptic } from "@/lib/haptics";
import type { GalleryPhoto } from "../types";

/**
 * Grille photo 3 colonnes (RG-14 : jusqu'à 12 images) + visionneuse dans une feuille Base UI
 * avec navigation au clavier et boutons ronds iOS.
 */
export function GalleryGrid({ photos, pageName }: { photos: GalleryPhoto[]; pageName: string }) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const headingId = React.useId();

  const count = photos.length;
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  const showPrev = React.useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || count <= 1) return prev;
      haptic("selection");
      return (prev - 1 + count) % count;
    });
  }, [count]);

  const showNext = React.useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || count <= 1) return prev;
      haptic("selection");
      return (prev + 1) % count;
    });
  }, [count]);

  React.useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, showPrev, showNext]);

  if (count === 0) return null;

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-1.5">
      <h2 id={headingId} className="px-4 text-subhead font-semibold text-text-secondary">
        Galerie
      </h2>
      <div className="grid grid-cols-3 gap-1.5">
        {photos.slice(0, 12).map((photo, index) => (
          <button
            key={`${photo.url}-${index}`}
            type="button"
            aria-label={photo.caption ? `Agrandir : ${photo.caption}` : `Agrandir la photo ${index + 1} de ${pageName}`}
            onClick={() => {
              haptic("selection");
              setActiveIndex(index);
            }}
            className="group relative aspect-square overflow-hidden rounded-md bg-bg-fill img-outline squircle transition-[scale] duration-200 ease-out pressed:scale-[0.97]"
          >
            {/* oxlint-disable-next-line nextjs/no-img-element -- vignettes WebP / R2 IMAGES sans surcoût client */}
            <img
              src={photo.url}
              alt={photo.alt}
              loading={index < 3 ? "eager" : "lazy"}
              decoding="async"
              className="size-full object-cover transition-[transform] duration-300 ease-out group-hover:scale-[1.04]"
            />
          </button>
        ))}
      </div>

      <Sheet
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <SheetContent>
          <SheetHeader
            title={activeIndex !== null ? `Photo ${activeIndex + 1} / ${count}` : "Galerie"}
            description={activePhoto?.caption ?? pageName}
            leading={<SheetHeaderButton kind="close" label="Fermer la photo" />}
          />
          {activePhoto ? (
            <div className="flex flex-col gap-4 px-4 pb-6">
              <div className="relative overflow-hidden rounded-xl bg-bg-sunken img-outline squircle">
                {/* oxlint-disable-next-line nextjs/no-img-element -- visionneuse plein écran WebP / R2 IMAGES */}
                <img
                  src={activePhoto.url}
                  alt={activePhoto.alt}
                  decoding="async"
                  className="max-h-[60dvh] w-full object-contain"
                />
              </div>
              {activePhoto.caption ? (
                <p className="text-center text-subhead text-text-secondary text-pretty">{activePhoto.caption}</p>
              ) : null}
              {count > 1 ? (
                <div className="flex items-center justify-center gap-3">
                  <IconButton variant="surface" size="lg" aria-label="Photo précédente" onClick={showPrev}>
                    <AltArrowLeftIcon />
                  </IconButton>
                  <span className="min-w-14 text-center text-footnote font-medium text-text-secondary tabular">
                    {(activeIndex ?? 0) + 1} / {count}
                  </span>
                  <IconButton variant="surface" size="lg" aria-label="Photo suivante" onClick={showNext}>
                    <AltArrowRightIcon />
                  </IconButton>
                </div>
              ) : null}
            </div>
          ) : null}
        </SheetContent>
      </Sheet>
    </section>
  );
}
