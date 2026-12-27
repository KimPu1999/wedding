import type { WeddingEvent } from "@/types/events";

export function validateEvents(events: WeddingEvent[]) {
  const ids = new Set<string>();
  const errors: string[] = [];
  for (const event of events) {
    if (ids.has(event.id)) errors.push(`Duplicate event id: ${event.id}`);
    ids.add(event.id);
    if (event.startDateTime && Number.isNaN(Date.parse(event.startDateTime)))
      errors.push(`Invalid start time: ${event.id}`);
    if (event.endDateTime && Number.isNaN(Date.parse(event.endDateTime)))
      errors.push(`Invalid end time: ${event.id}`);
  }
  return errors;
}
