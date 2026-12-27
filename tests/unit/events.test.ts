import { describe, expect, it } from "vitest";
import weddingData from "@/data/wedding.json";
import eventsData from "@/data/events.json";
import { getEventDurationMinutes, getEventStatus, resolveEventStart } from "@/lib/events";
import type { WeddingConfig } from "@/types/wedding";
import type { WeddingEvent } from "@/types/events";

const wedding = weddingData as WeddingConfig;
const event = eventsData.events[0] as WeddingEvent;

describe("wedding event schedule", () => {
  it("resolves the primary event from canonical wedding data", () => {
    expect(resolveEventStart(event, wedding)).toBe(Date.parse(wedding.wedding.dateTime));
    expect(getEventStatus(event, wedding, Date.parse(wedding.wedding.dateTime) - 1)).toBe(
      "upcoming",
    );
    expect(getEventStatus(event, wedding, Date.parse(wedding.wedding.dateTime))).toBe(
      "start-time-passed",
    );
  });

  it("handles explicit event status overrides and invalid duration", () => {
    expect(getEventStatus({ ...event, scheduleState: "tentative" }, wedding)).toBe("tentative");
    expect(getEventStatus({ ...event, scheduleState: "postponed" }, wedding)).toBe("postponed");
    expect(getEventDurationMinutes(event, wedding)).toBeNull();
  });
});
