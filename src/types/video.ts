import type { LocalizedText } from "@/types/wedding";

export interface WeddingVideoSource {
  src: string;
  mimeType: string;
  quality?: "360p" | "480p" | "720p" | "1080p";
  width?: number;
  height?: number;
}
export interface WeddingVideoSubtitle {
  id: string;
  src: string;
  language: "en" | "my";
  label: LocalizedText;
  kind: "subtitles" | "captions";
  default?: boolean;
}
export interface WeddingVideoChapter {
  id: string;
  title: LocalizedText;
  startSeconds: number;
  description?: LocalizedText;
}
export interface WeddingVideo {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  categoryIds: string[];
  poster: string;
  sources: WeddingVideoSource[];
  durationSeconds?: number;
  subtitles?: WeddingVideoSubtitle[];
  chapters?: WeddingVideoChapter[];
  eventId?: string;
  milestoneId?: string;
  featured?: boolean;
  enabled: boolean;
  downloadable?: boolean;
  shareable?: boolean;
  order: number;
}
export interface VideoCategory {
  id: string;
  title: LocalizedText;
  enabled: boolean;
  order: number;
}
