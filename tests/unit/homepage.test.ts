import { describe, expect, it } from "vitest";
import { homepageConfig } from "@/config/homepage.config";
describe("homepage configuration", () => {
  it("uses a safe cinematic hero default", () => {
    expect(homepageConfig.hero.enabled).toBe(true);
    expect(homepageConfig.hero.variant).toBe("full-screen-cinematic");
    expect(homepageConfig.hero.media.image.desktopSrc).toBe("");
  });
  it("keeps section ordering deterministic", () => {
    const orders = homepageConfig.sections.map((section) => section.order);
    expect([...orders].sort((a, b) => a - b)).toEqual(orders);
  });
});
