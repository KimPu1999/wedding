import type { LocalizedText } from "@/types/wedding";

export interface GalleryCategory {
  id: string;
  title: LocalizedText;
  enabled: boolean;
  order: number;
}
export interface GalleryPhoto {
  id: string;
  title?: LocalizedText;
  description?: LocalizedText;
  alt: LocalizedText;
  src: string;
  thumbnailSrc?: string;
  fullSrc?: string;
  width: number;
  height: number;
  categoryIds: string[];
  date?: string;
  location?: LocalizedText;
  featured?: boolean;
  enabled: boolean;
  downloadable?: boolean;
  shareable?: boolean;
  order: number;
}
export interface GalleryData {
  categories: GalleryCategory[];
  photos: GalleryPhoto[];
}
export type GalleryLayout =
  | "masonry"
  | "classic-grid"
  | "justified"
  | "editorial-bento"
  | "cinematic-carousel"
  | "polaroid"
  | "photo-book"
  | "monochrome";
