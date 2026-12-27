import { describe, expect, it } from "vitest";
import { calculateCountdown, getWeddingStatus, parseWeddingTimestamp } from "@/lib/countdown";

describe("countdown engine", () => {
  it("calculates precise units without negative values", () => {
    const target = Date.parse("2027-02-14T10:00:00+06:30");
    const value = calculateCountdown(target, target - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000);
    expect(value).toMatchObject({ days: 2, hours: 3, minutes: 4, seconds: 5, completed: false });
    expect(calculateCountdown(target, target + 1)?.totalSeconds).toBe(0);
  });

  it("classifies upcoming, celebration, and completed states", () => {
    const start = Date.parse("2027-02-14T10:00:00+06:30");
    expect(getWeddingStatus(start, start - 1000, "Asia/Yangon")).toBe("wedding-day-before-start");
    expect(getWeddingStatus(start, start, "Asia/Yangon")).toBe("celebrating");
    expect(getWeddingStatus(start, start + 1000, "Asia/Yangon", start + 1000)).toBe("completed");
    expect(getWeddingStatus(null, start, "Asia/Yangon")).toBe("unconfigured");
  });

  it("rejects invalid timestamps", () => {
    expect(parseWeddingTimestamp("not-a-date")).toBeNull();
    expect(calculateCountdown(Number.NaN)).toBeNull();
  });
});
