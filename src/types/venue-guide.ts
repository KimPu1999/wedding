import type { LocalizedText } from "@/types/wedding";

export interface VenueGuideRecord {
  id: string;
  name: LocalizedText;
  address: LocalizedText;
  description: LocalizedText;
  mapsUrl: string;
  latitude?: number;
  longitude?: number;
  parking: LocalizedText;
  arrival: LocalizedText;
  accessibility: LocalizedText;
  transport: LocalizedText;
}

export interface TravelFaq {
  question: LocalizedText;
  answer: LocalizedText;
}
