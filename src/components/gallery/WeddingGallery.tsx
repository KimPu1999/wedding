"use client";

import { useState } from "react";
import Image from "next/image";
import { GalleryIntroduction } from "@/components/gallery/GalleryIntroduction";
import { WeddingLightbox } from "@/components/lightbox/WeddingLightbox";
import { galleryConfig, galleryDataConfig } from "@/config/gallery.config";
import { filterPhotos, getVisibleCategories } from "@/lib/gallery";
import { useInvitation } from "@/contexts/InvitationContext";

export function WeddingGallery() {
  const { language, t } = useInvitation();
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<number | null>(null);
  if (!galleryConfig.enabled) return null;
  const photos = filterPhotos(galleryDataConfig.photos, category);
  const categories = getVisibleCategories(galleryDataConfig.categories, galleryDataConfig.photos);
  return (
    <section id="gallery" className="wedding-gallery section-pad" aria-labelledby="gallery-heading">
      <GalleryIntroduction />
      <h2 id="gallery-heading" className="sr-only">
        {t("weddingGallery")}
      </h2>
      {categories.length > 0 && (
        <div className="gallery-filters">
          <button
            type="button"
            className={category === "all" ? "is-active" : ""}
            onClick={() => setCategory("all")}
          >
            {t("allPhotos")}
          </button>
          {categories.map((item) => (
            <button
              type="button"
              className={category === item.id ? "is-active" : ""}
              onClick={() => setCategory(item.id)}
              key={item.id}
            >
              {item.title[language]}
            </button>
          ))}
        </div>
      )}
      {photos.length === 0 ? (
        <div className="gallery-empty">
          <span aria-hidden="true">✦</span>
          <p>{t("galleryComingSoon")}</p>
        </div>
      ) : (
        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              type="button"
              className="gallery-photo"
              key={photo.id}
              onClick={() => setSelected(index)}
            >
              <Image
                src={photo.thumbnailSrc || photo.src}
                alt={photo.alt[language]}
                width={photo.width}
                height={photo.height}
                loading="lazy"
              />
              <span>{photo.title?.[language]}</span>
            </button>
          ))}
        </div>
      )}
      {selected !== null && (
        <WeddingLightbox
          photos={photos}
          index={selected}
          onClose={() => setSelected(null)}
          onChange={setSelected}
        />
      )}
    </section>
  );
}
