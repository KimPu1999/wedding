import type { RelationshipMilestone, StoryDate } from "@/types/love-story";

export function sortMilestones(milestones: RelationshipMilestone[]) {
  return [...milestones].sort((a, b) => a.order - b.order);
}

export function resolveStoryDate(
  date: StoryDate | undefined,
  dateSource: RelationshipMilestone["dateSource"],
  weddingDate: string,
): StoryDate | undefined {
  if (dateSource === "wedding") return { value: weddingDate, precision: "day" };
  return date;
}

export function formatStoryDate(date: StoryDate | undefined, language: "en" | "my") {
  if (!date || !/^\d{4}(-\d{2})?(-\d{2})?$/.test(date.value)) return "";
  const parsed = new Date(
    `${date.value}${date.value.length === 4 ? "-01-01" : date.value.length === 7 ? "-01" : ""}T12:00:00Z`,
  );
  if (Number.isNaN(parsed.getTime())) return "";
  const options: Intl.DateTimeFormatOptions =
    date.precision === "year"
      ? { year: "numeric" }
      : date.precision === "month"
        ? { month: "long", year: "numeric" }
        : { day: "numeric", month: "long", year: "numeric" };
  return new Intl.DateTimeFormat(language === "my" ? "my-MM" : "en-US", options).format(parsed);
}

export function getStoryProgress(index: number, total: number) {
  if (total <= 0) return 0;
  return Math.min(1, Math.max(0, (index + 1) / total));
}
