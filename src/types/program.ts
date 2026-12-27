import type { LocalizedText } from "@/types/wedding";

export interface ProgramItem {
  id: string;
  eventId: string;
  category: string;
  title: LocalizedText;
  description?: LocalizedText;
  startDateTime?: string | null;
  endDateTime?: string | null;
  enabled: boolean;
  order: number;
}
