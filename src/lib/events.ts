import type { WeddingConfig } from "@/types/wedding";
import type { WeddingEvent, WeddingEventStatus } from "@/types/events";

export function resolveEventStart(event: WeddingEvent, wedding: WeddingConfig) {
  return event.dateSource === "wedding"
    ? Date.parse(wedding.wedding.dateTime)
    : event.startDateTime
      ? Date.parse(event.startDateTime)
      : Number.NaN;
}
export function resolveEventEnd(event: WeddingEvent) {
  return event.endDateTime ? Date.parse(event.endDateTime) : Number.NaN;
}
export function getEventStatus(
  event: WeddingEvent,
  wedding: WeddingConfig,
  now = Date.now(),
): WeddingEventStatus {
  if (!event.enabled) return "unconfigured";
  if (event.scheduleState === "cancelled") return "cancelled";
  if (event.scheduleState === "postponed") return "postponed";
  if (event.scheduleState === "tentative") return "tentative";
  const start = resolveEventStart(event, wedding);
  if (!Number.isFinite(start)) return "unconfigured";
  const end = resolveEventEnd(event);
  if (now < start) return "upcoming";
  if (Number.isFinite(end)) return now < end ? "scheduled-in-progress" : "scheduled-ended";
  return "start-time-passed";
}
export function getEventDurationMinutes(event: WeddingEvent, wedding: WeddingConfig) {
  const start = resolveEventStart(event, wedding);
  const end = resolveEventEnd(event);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return null;
  return Math.round((end - start) / 60000);
}
