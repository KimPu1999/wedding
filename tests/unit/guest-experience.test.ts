import { describe, expect, it } from "vitest";
import {
  createGuestInvitationUrl,
  parseGuestNames,
  sanitizeGuestName,
} from "@/lib/guest-invitation";
import { getMapSearchUrl, getOpenStreetMapUrl } from "@/lib/venue-guide";
import { formatRsvp, validateRsvp } from "@/lib/rsvp";

describe("guest experience utilities", () => {
  it("sanitizes guest names and creates encoded invitation URLs", () => {
    expect(sanitizeGuestName("  A <E>   Guest  ")).toBe("A E Guest");
    expect(createGuestInvitationUrl("https://example.test/invite", "Aiden & Elena")).toContain(
      "guest=Aiden+%26+Elena",
    );
    expect(parseGuestNames("Aiden\nElena, Family")).toEqual(["Aiden", "Elena", "Family"]);
  });

  it("creates privacy-conscious map links from the configured address", () => {
    expect(getMapSearchUrl("Yangon Garden")).toContain("Yangon%20Garden");
    expect(getOpenStreetMapUrl("Yangon Garden")).toContain("query=Yangon%20Garden");
  });

  it("validates and formats local RSVP responses", () => {
    expect(validateRsvp({ guestName: "", guestCount: 0 })).toEqual([
      "guestName",
      "status",
      "guestCount",
    ]);
    expect(
      formatRsvp({
        guestName: "Elena",
        status: "attending",
        guestCount: 2,
        plusOne: true,
        mealPreference: "Vegetarian",
        note: "With love",
        savedAt: "",
      }),
    ).toContain("Elena — attending — Guests: 2");
  });
});
