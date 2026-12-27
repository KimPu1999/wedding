import { describe, expect, it } from "vitest";
import { familyConfig, familyProfiles, hasFamilyContent } from "@/config/family.config";

describe("family profile configuration", () => {
  it("does not publish empty family sections", () => {
    expect(familyConfig.enabled).toBe(true);
    expect(familyProfiles).toHaveLength(2);
    expect(hasFamilyContent(familyProfiles)).toBe(false);
  });

  it("recognizes explicitly supplied family content", () => {
    expect(
      hasFamilyContent([
        {
          id: "groom-family",
          partnerId: "groom",
          enabled: true,
          members: [{ id: "parent", relationship: "parent", name: { en: "A Parent", my: "မိဘ" } }],
        },
      ]),
    ).toBe(true);
  });
});
