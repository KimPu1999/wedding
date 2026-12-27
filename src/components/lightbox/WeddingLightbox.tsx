"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Minus, Plus, RotateCcw, X } from "lucide-react";
import { lightboxConfig } from "@/config/lightbox.config";
import { clampZoom, getAdjacentPhotoIndex } from "@/lib/gallery";
import type { GalleryPhoto } from "@/types/gallery";
import { useInvitation } from "@/contexts/InvitationContext";

export function WeddingLightbox({
  photos,
  index,
  onClose,
  onChange,
}: {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const { language, t } = useInvitation();
  const [zoom, setZoom] = useState(1);
  const photo = photos[index];
  useEffect(() => {
    setZoom(1);
  }, [index]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft")
        onChange(getAdjacentPhotoIndex(index, photos.length, -1, lightboxConfig.loop));
      if (event.key === "ArrowRight")
        onChange(getAdjacentPhotoIndex(index, photos.length, 1, lightboxConfig.loop));
      if (event.key === "+")
        setZoom((value) => clampZoom(value + lightboxConfig.zoomStep, 1, lightboxConfig.maxZoom));
      if (event.key === "-")
        setZoom((value) => clampZoom(value - lightboxConfig.zoomStep, 1, lightboxConfig.maxZoom));
      if (event.key === "0") setZoom(1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, onChange, onClose, photos.length]);
  if (!photo) return null;
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title?.[language] ?? photo.alt[language]}
    >
      <button
        className="lightbox__close"
        type="button"
        onClick={onClose}
        aria-label={t("closePhoto")}
      >
        <X />
      </button>
      <button
        className="lightbox__prev"
        type="button"
        onClick={() =>
          onChange(getAdjacentPhotoIndex(index, photos.length, -1, lightboxConfig.loop))
        }
        aria-label={t("previousPhoto")}
      >
        <ChevronLeft />
      </button>
      <div className="lightbox__stage">
        <Image
          src={photo.fullSrc || photo.src}
          alt={photo.alt[language]}
          width={photo.width}
          height={photo.height}
          priority
          style={{ transform: `scale(${zoom})` }}
        />
        <div className="lightbox__caption">
          {photo.title?.[language] && <strong>{photo.title[language]}</strong>}
          <span>
            {index + 1} / {photos.length}
          </span>
        </div>
      </div>
      <button
        className="lightbox__next"
        type="button"
        onClick={() =>
          onChange(getAdjacentPhotoIndex(index, photos.length, 1, lightboxConfig.loop))
        }
        aria-label={t("nextPhoto")}
      >
        <ChevronRight />
      </button>
      <div className="lightbox__toolbar">
        <button
          type="button"
          onClick={() =>
            setZoom((value) =>
              clampZoom(value - lightboxConfig.zoomStep, 1, lightboxConfig.maxZoom),
            )
          }
          aria-label={t("zoomOut")}
        >
          <Minus />
        </button>
        <button type="button" onClick={() => setZoom(1)} aria-label={t("resetZoom")}>
          <RotateCcw />
        </button>
        <button
          type="button"
          onClick={() =>
            setZoom((value) =>
              clampZoom(value + lightboxConfig.zoomStep, 1, lightboxConfig.maxZoom),
            )
          }
          aria-label={t("zoomIn")}
        >
          <Plus />
        </button>
      </div>
    </div>
  );
}
