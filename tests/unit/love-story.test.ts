import { describe, expect, it } from "vitest";
import { getEnabledMilestones } from "@/config/love-story.config";
import { formatStoryDate, getStoryProgress, resolveStoryDate } from "@/lib/love-story";
import { calculateRelationshipDuration } from "@/lib/relationship";

describe("love story utilities", () => {
  it("keeps enabled milestones in explicit order and resolves the wedding date", () => {
    const milestones = getEnabledMilestones([
      {
        id: "b",
        category: "custom",
        title: { en: "B", my: "ဘီ" },
        description: { en: "B", my: "ဘီ" },
        order: 2,
        enabled: true,
      },
      {
        id: "a",
        category: "custom",
        title: { en: "A", my: "အေ" },
        description: { en: "A", my: "အေ" },
        order: 1,
        enabled: true,
      },
      {
        id: "empty",
        category: "custom",
        title: { en: "", my: "" },
        description: { en: "", my: "" },
        order: 0,
        enabled: true,
      },
    ]);
    expect(milestones.map((milestone) => milestone.id)).toEqual(["a", "b"]);
    expect(resolveStoryDate(undefined, "wedding", "2027-02-14")?.value).toBe("2027-02-14");
  });

  it("formats date precision and clamps story progress", () => {
    expect(formatStoryDate({ value: "2027", precision: "year" }, "en")).toBe("2027");
    expect(formatStoryDate({ value: "2027-02", precision: "month" }, "en")).toContain("February");
    expect(getStoryProgress(4, 5)).toBe(1);
    expect(getStoryProgress(0, 0)).toBe(0);
  });

  it("calculates calendar-aware relationship durations without inventing invalid dates", () => {
    expect(calculateRelationshipDuration("2020-02-29", "2021-02-28")).toMatchObject({
      years: 0,
      months: 11,
      days: 30,
    });
    expect(calculateRelationshipDuration("later", "2021-02-28")).toBeNull();
  });
});
