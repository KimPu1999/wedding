import { describe, expect, it } from "vitest";
import data from "@/data/wedding.json";
import { getNavigationItems } from "@/config/navigation.config";
import { calculateScrollProgress } from "@/hooks/useScrollProgress";
describe("navigation system", () => {
  it("only exposes existing enabled footer sections", () => {
    const items = getNavigationItems("footer", data.features);
    expect(items.map((item) => item.sectionId)).toEqual([
      "top",
      "invitation",
      "couple",
      "countdown",
      "love-story",
      "events",
      "gallery",
      "day",
      "venue",
      "dress-code",
      "story",
    ]);
  });
  it("clamps scroll progress and handles zero scroll range", () => {
    expect(calculateScrollProgress(50, 100, 100)).toBe(0);
    expect(calculateScrollProgress(50, 1000, 500)).toBe(0.1);
    expect(calculateScrollProgress(900, 1000, 500)).toBe(1);
  });
});
