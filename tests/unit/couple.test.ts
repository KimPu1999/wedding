import { describe, expect, it } from "vitest";
import { coupleConfig, coupleProfiles } from "@/config/couple.config";

describe("couple profile configuration", () => {
  it("keeps the canonical wedding identity in profile order", () => {
    expect(coupleProfiles.map((profile) => profile.id)).toEqual(["groom", "bride"]);
    expect(coupleProfiles.map((profile) => profile.name.en)).toEqual(["Aiden", "Elena"]);
  });

  it("uses a safe classic presentation with optional fields disabled", () => {
    expect(coupleConfig.layout).toBe("classic-side-by-side");
    expect(coupleConfig.profiles.showOccupation).toBe(false);
    expect(coupleConfig.biography.expandable).toBe(true);
  });
});
