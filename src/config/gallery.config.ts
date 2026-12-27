import galleryData from "@/data/gallery.json";
import type { GalleryData, GalleryLayout } from "@/types/gallery";

export const galleryConfig = {
  enabled: true,
  layout: "masonry" as GalleryLayout,
  filtersEnabled: true,
  showCaptions: false,
  initialBatch: 12,
  favoritesEnabled: false,
} as const;
export const galleryDataConfig = galleryData as GalleryData;
