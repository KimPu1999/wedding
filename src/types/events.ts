import type { LocalizedText } from "@/types/wedding";

export type EventCategory =
  | "engagement"
  | "traditional"
  | "religious"
  | "civil"
  | "ceremony"
  | "reception"
  | "lunch"
  | "dinner"
  | "photography"
  | "celebration"
  | "custom";
export type EventScheduleState = "confirmed" | "tentative" | "postponed" | "cancelled";
export type WeddingEventStatus =
  | "unconfigured"
  | "tentative"
  | "upcoming"
  | "scheduled-in-progress"
  | "scheduled-ended"
  | "start-time-passed"
  | "postponed"
  | "cancelled";

export interface Venue {
  id: string;
  name: LocalizedText;
  address: LocalizedText;
  description?: LocalizedText;
  mapsUrl?: string;
}
export interface WeddingEvent {
  id: string;
  category: EventCategory;
  title: LocalizedText;
  description?: LocalizedText;
  dateSource?: "wedding" | "custom";
  startDateTime?: string | null;
  endDateTime?: string | null;
  timezone?: string;
  venueId?: string;
  scheduleState: EventScheduleState;
  featured?: boolean;
  enabled: boolean;
  order: number;
}
