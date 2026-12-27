import type { WeddingEvent } from "@/types/events";
import eventsData from "@/data/events.json";

export const weddingEventsConfig = {
  enabled: true,
  layout: "royal-classic",
  showStatus: false,
  showDetails: true,
} as const;
export const weddingEvents = eventsData.events as WeddingEvent[];

export function getEnabledEvents(events: WeddingEvent[]) {
  return [...events]
    .filter((event) => event.enabled && event.scheduleState !== "cancelled")
    .sort((a, b) => a.order - b.order);
}
