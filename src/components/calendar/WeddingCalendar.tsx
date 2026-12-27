"use client";

import { useInvitation } from "@/contexts/InvitationContext";
import { calendarConfig } from "@/config/calendar.config";
import { createCalendarMonth, getCalendarMonthFromDate } from "@/lib/calendar";
import { formatNumber } from "@/lib/countdown";

const weekdays = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  my: ["တနင်္ဂနွေ", "တနင်္လာ", "အင်္ဂါ", "ဗုဒ္ဓဟူး", "ကြာသပတေး", "သောကြာ", "စနေ"],
};

export function WeddingCalendar({ date }: { date: string }) {
  const { language, t } = useInvitation();
  const parsed = getCalendarMonthFromDate(date);
  if (!parsed) return <p className="calendar-fallback">{t("countdownUnavailable")}</p>;
  const calendar = createCalendarMonth(
    parsed.year,
    parsed.month,
    date,
    calendarConfig.firstDayOfWeek,
  );
  const monthName = new Intl.DateTimeFormat(language === "my" ? "my-MM" : "en-US", {
    month: "long",
  }).format(new Date(Date.UTC(parsed.year, parsed.month, 1)));
  const cells = [
    ...Array(calendar.leadingEmptyCells).fill(null),
    ...calendar.days,
    ...Array(calendar.trailingEmptyCells).fill(null),
  ];
  return (
    <section
      id="wedding-calendar"
      className="wedding-calendar section-pad"
      aria-labelledby="calendar-heading"
    >
      <div className="section-heading section-heading--center">
        <p className="eyebrow">{t("weddingCalendar")}</p>
        <h2 id="calendar-heading">
          {monthName} <i>{calendar.year}</i>
        </h2>
      </div>
      <div className="calendar-shell">
        <div className="calendar-weekdays">
          {weekdays[language].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="calendar-grid" role="grid" aria-label={`${monthName} ${calendar.year}`}>
          {cells.map((day, index) =>
            day ? (
              <span
                className={day.isWeddingDay ? "calendar-day is-wedding-day" : "calendar-day"}
                role="gridcell"
                aria-label={day.isWeddingDay ? `${day.isoDate}, ${t("weddingDate")}` : day.isoDate}
                key={day.isoDate}
              >
                {formatNumber(day.date, calendarConfig.numeralSystem, language)}
              </span>
            ) : (
              <span className="calendar-day is-empty" aria-hidden="true" key={`empty-${index}`} />
            ),
          )}
        </div>
        <p className="calendar-legend">
          <span aria-hidden="true">♥</span> {t("weddingDate")}
        </p>
      </div>
    </section>
  );
}
