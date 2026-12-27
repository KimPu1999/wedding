import type { CalendarDay, CalendarMonth } from "@/types/calendar";

export function daysInMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

export function createCalendarMonth(
  year: number,
  month: number,
  weddingDate: string,
  firstDayOfWeek: "sunday" | "monday" = "sunday",
): CalendarMonth {
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const offset = firstDayOfWeek === "monday" ? (firstWeekday + 6) % 7 : firstWeekday;
  const totalDays = daysInMonth(year, month);
  const days: CalendarDay[] = Array.from({ length: totalDays }, (_, index) => {
    const date = index + 1;
    const isoDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}`;
    return {
      date,
      weekday: (firstWeekday + index) % 7,
      isoDate,
      isWeddingDay: isoDate === weddingDate,
    };
  });
  const totalCells = Math.ceil((offset + totalDays) / 7) * 7;
  return {
    year,
    month,
    days,
    leadingEmptyCells: offset,
    trailingEmptyCells: totalCells - offset - totalDays,
  };
}

export function getCalendarMonthFromDate(date: string) {
  const match = /^(\d{4})-(\d{2})-\d{2}$/.exec(date);
  if (!match) return null;
  return { year: Number(match[1]), month: Number(match[2]) - 1 };
}
