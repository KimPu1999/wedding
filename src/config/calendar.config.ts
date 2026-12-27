import type { CalendarConfig } from "@/types/calendar";

export const calendarConfig = {
  enabled: true,
  firstDayOfWeek: "sunday",
  showCurrentDay: false,
  showMonthNavigation: false,
  numeralSystem: "locale",
  language: "en",
} as const satisfies CalendarConfig;
