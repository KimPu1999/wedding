import type { GalleryCategory, GalleryPhoto } from "@/types/gallery";

export function getEnabledPhotos(photos: GalleryPhoto[]) {
  return photos.filter((photo) => photo.enabled).sort((a, b) => a.order - b.order);
}
export function getVisibleCategories(categories: GalleryCategory[], photos: GalleryPhoto[]) {
  const ids = new Set(getEnabledPhotos(photos).flatMap((photo) => photo.categoryIds));
  return categories
    .filter((category) => category.enabled && ids.has(category.id))
    .sort((a, b) => a.order - b.order);
}
export function filterPhotos(photos: GalleryPhoto[], categoryId: string) {
  return categoryId === "all"
    ? getEnabledPhotos(photos)
    : getEnabledPhotos(photos).filter((photo) => photo.categoryIds.includes(categoryId));
}
export function clampZoom(value: number, minimum = 1, maximum = 4) {
  return Math.min(maximum, Math.max(minimum, value));
}
export function getPhotoIndex(id: string, photos: GalleryPhoto[]) {
  return photos.findIndex((photo) => photo.id === id);
}
export function getAdjacentPhotoIndex(
  index: number,
  total: number,
  direction: -1 | 1,
  loop = true,
) {
  if (total <= 0) return -1;
  const next = index + direction;
  if (loop) return (next + total) % total;
  return Math.min(total - 1, Math.max(0, next));
}
export function validateGallery(data: { categories: GalleryCategory[]; photos: GalleryPhoto[] }) {
  const errors: string[] = [];
  const photoIds = new Set<string>();
  const categoryIds = new Set(data.categories.map((category) => category.id));
  for (const photo of data.photos) {
    if (photoIds.has(photo.id)) errors.push(`Duplicate photo id: ${photo.id}`);
    photoIds.add(photo.id);
    if (!photo.width || !photo.height || photo.width < 1 || photo.height < 1)
      errors.push(`Invalid dimensions: ${photo.id}`);
    if (photo.categoryIds.some((id) => !categoryIds.has(id)))
      errors.push(`Unknown category: ${photo.id}`);
  }
  return errors;
}
