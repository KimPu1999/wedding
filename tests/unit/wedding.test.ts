import { describe, expect, it } from "vitest";
import data from "@/data/wedding.json";
import { t } from "@/data/translations";
describe("EVERAFTER wedding foundation", () => {
  it("contains a valid ISO wedding date", () => {
    expect(Number.isNaN(new Date(data.wedding.dateTime).getTime())).toBe(false);
  });
  it("has an English translation", () => {
    expect(t("en", "welcome")).toBe("Welcome to our beginning");
  });
  it("keeps feature flags explicit", () => {
    expect(data.features.countdown).toBe(true);
    expect(data.features.rsvp).toBe(false);
  });
});
