import type { LocalizedText } from "@/types/wedding";

export type AttireLevel = "formal" | "semi-formal" | "traditional";

export interface DressCodePalette {
  id: string;
  name: LocalizedText;
  colors: string[];
  note: LocalizedText;
}

export interface AttireGuide {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  details: LocalizedText[];
  level: AttireLevel;
}
