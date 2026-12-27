import type { LocalizedText } from "@/types/wedding";

export interface Memory {
  id: string;
  category: string;
  title: LocalizedText;
  description: LocalizedText;
  date?: string;
  image?: { src: string; alt: LocalizedText };
  enabled: boolean;
}

export interface MemoryCollection {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  memoryIds: string[];
  enabled: boolean;
}
