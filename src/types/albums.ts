import type { LocalizedText } from "@/types/wedding";
export interface WeddingAlbum {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  coverPhotoId?: string;
  photoIds: string[];
  date?: string;
  featured?: boolean;
  enabled: boolean;
  order: number;
}
