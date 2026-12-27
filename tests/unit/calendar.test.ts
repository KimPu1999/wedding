import { describe, expect, it } from "vitest";
import { createCalendarMonth, daysInMonth } from "@/lib/calendar";

describe("wedding calendar", () => {
  it("handles common and leap February", () => {
    expect(daysInMonth(2027, 1)).toBe(28);
    expect(daysInMonth(2028, 1)).toBe(29);
  });

  it("generates a Sunday-first grid and marks the wedding date", () => {
    const calendar = createCalendarMonth(2027, 1, "2027-02-14", "sunday");
    expect(calendar.leadingEmptyCells).toBe(1);
    expect(calendar.days.find((day) => day.isWeddingDay)?.date).toBe(14);
    expect(
      (calendar.leadingEmptyCells + calendar.days.length + calendar.trailingEmptyCells) % 7,
    ).toBe(0);
  });

  it("supports Monday-first calendars", () => {
    const calendar = createCalendarMonth(2027, 1, "2027-02-14", "monday");
    expect(calendar.leadingEmptyCells).toBe(0);
  });
});
