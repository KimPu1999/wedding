import { describe, expect, it } from "vitest";
import { clampZoom, filterPhotos, getAdjacentPhotoIndex, validateGallery } from "@/lib/gallery";

const photo = {
  id: "one",
  alt: { en: "Photo", my: "ဓာတ်ပုံ" },
  src: "/one.webp",
  width: 1200,
  height: 900,
  categoryIds: ["wedding"],
  enabled: true,
  order: 1,
};

describe("gallery utilities", () => {
  it("filters enabled photos and handles navigation boundaries", () => {
    expect(filterPhotos([photo], "wedding")).toHaveLength(1);
    expect(getAdjacentPhotoIndex(0, 3, -1, false)).toBe(0);
    expect(getAdjacentPhotoIndex(2, 3, 1, false)).toBe(2);
    expect(getAdjacentPhotoIndex(2, 3, 1, true)).toBe(0);
  });
  it("clamps zoom and validates dimensions/references", () => {
    expect(clampZoom(9)).toBe(4);
    expect(
      validateGallery({
        categories: [
          { id: "wedding", title: { en: "Wedding", my: "မင်္ဂလာ" }, enabled: true, order: 1 },
        ],
        photos: [photo],
      }),
    ).toEqual([]);
    expect(validateGallery({ categories: [], photos: [{ ...photo, width: 0 }] })).toContain(
      "Invalid dimensions: one",
    );
  });
});
