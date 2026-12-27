import { describe, expect, it } from "vitest";
import {
  clampSeek,
  formatVideoTime,
  getNextVideoIndex,
  validateVideoChapters,
  validateVideos,
} from "@/lib/video";

describe("video utilities", () => {
  it("formats safe media times and clamps seeking", () => {
    expect(formatVideoTime(65)).toBe("01:05");
    expect(formatVideoTime(3665)).toBe("01:01:05");
    expect(formatVideoTime(Number.NaN)).toBe("00:00");
    expect(clampSeek(99, 60)).toBe(60);
  });
  it("handles playlist boundaries and validates chapters", () => {
    expect(getNextVideoIndex(0, 2, -1, false)).toBe(0);
    expect(getNextVideoIndex(1, 2, 1, true)).toBe(0);
    expect(
      validateVideoChapters([
        { id: "one", title: { en: "One", my: "တစ်" }, startSeconds: 4 },
        { id: "two", title: { en: "Two", my: "နှစ်" }, startSeconds: 2 },
      ]),
    ).toContain("Unsorted chapter: two");
    expect(validateVideos([])).toEqual([]);
  });
});
