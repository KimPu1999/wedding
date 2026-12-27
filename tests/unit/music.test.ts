import { describe, expect, it } from "vitest";
import {
  clampAudioValue,
  formatAudioTime,
  getNextTrackIndex,
  shuffleTrackIds,
  validateMusic,
} from "@/lib/music";

describe("music utilities", () => {
  it("formats time and clamps volume", () => {
    expect(formatAudioTime(3665)).toBe("01:01:05");
    expect(formatAudioTime(Number.NaN)).toBe("00:00");
    expect(clampAudioValue(2)).toBe(1);
    expect(clampAudioValue(-1)).toBe(0);
  });
  it("handles repeat navigation and deterministic shuffle", () => {
    expect(getNextTrackIndex(1, 2, 1, "playlist")).toBe(0);
    expect(getNextTrackIndex(1, 2, 1, "off")).toBe(1);
    expect(shuffleTrackIds(["a", "b", "c"], () => 0)).toEqual(["b", "c", "a"]);
    expect(validateMusic([], [])).toEqual([]);
  });
});
