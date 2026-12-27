import type { LocalizedText } from "@/types/wedding";

export type MusicRepeatMode = "off" | "playlist" | "one";
export interface WeddingAudioSource {
  src: string;
  mimeType: string;
  bitrate?: number;
  fileSize?: number;
}
export interface WeddingMusicTrack {
  id: string;
  title: LocalizedText;
  artist?: LocalizedText;
  album?: LocalizedText;
  description?: LocalizedText;
  categoryIds: string[];
  sources: WeddingAudioSource[];
  artwork?: string;
  durationSeconds?: number;
  revision?: string;
  rights?: { publicationApproved: boolean; credit?: string };
  featured?: boolean;
  enabled: boolean;
  order: number;
}
export interface WeddingMusicPlaylist {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  artwork?: string;
  trackIds: string[];
  enabled: boolean;
  order: number;
}
export interface MusicCategory {
  id: string;
  title: LocalizedText;
  enabled: boolean;
  order: number;
}
