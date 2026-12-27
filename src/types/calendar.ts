import type { Language } from "@/types/wedding";

export interface CalendarDay {
  date: number;
  weekday: number;
  isWeddingDay: boolean;
  isoDate: string;
}

export interface CalendarMonth {
  year: number;
  month: number;
  days: CalendarDay[];
  leadingEmptyCells: number;
  trailingEmptyCells: number;
}

export interface CalendarConfig {
  enabled: boolean;
  firstDayOfWeek: "sunday" | "monday";
  showCurrentDay: boolean;
  showMonthNavigation: boolean;
  numeralSystem: "locale" | "western" | "myanmar";
  language: Language;
}
