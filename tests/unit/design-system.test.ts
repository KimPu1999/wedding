import { describe, expect, it } from "vitest";
import { themeOptions, isThemeId } from "@/config/theme.config";
import { resolveAppearance, resolveTheme } from "@/lib/theme";
describe("design system configuration", () => {
  it("provides all seven wedding themes", () => {
    expect(themeOptions).toHaveLength(7);
    expect(new Set(themeOptions.map((theme) => theme.id)).size).toBe(7);
  });
  it("recovers invalid theme and appearance preferences", () => {
    expect(resolveTheme("not-a-theme")).toBe("royal-ivory-gold");
    expect(resolveAppearance("not-an-appearance")).toBe("light");
    expect(isThemeId("sage-garden")).toBe(true);
  });
});
