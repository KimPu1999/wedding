import type { LocalizedText } from "@/types/wedding";

export type MilestoneCategory =
  | "first-meeting"
  | "first-date"
  | "relationship"
  | "travel"
  | "celebration"
  | "proposal"
  | "engagement"
  | "wedding"
  | "custom";
export type StoryLayout =
  | "classic-vertical"
  | "horizontal-journey"
  | "romantic-scrapbook"
  | "cinematic-chapters"
  | "love-letters"
  | "memory-cards";

export interface StoryDate {
  value: string;
  precision: "year" | "month" | "day";
}

export interface StoryImage {
  id: string;
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
  objectPosition?: string;
}

export interface RelationshipMilestone {
  id: string;
  category: MilestoneCategory;
  title: LocalizedText;
  description: LocalizedText;
  story?: LocalizedText[];
  date?: StoryDate;
  dateSource?: "custom" | "wedding";
  location?: LocalizedText;
  images?: StoryImage[];
  quote?: LocalizedText;
  order: number;
  enabled: boolean;
  featured?: boolean;
}

export interface LoveStoryConfig {
  enabled: boolean;
  layout: StoryLayout;
  showDates: boolean;
  showImages: boolean;
  showProgress: boolean;
  expandable: boolean;
  relationship: { startDate: string | null; showDuration: boolean };
}
