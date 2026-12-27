import type { Language } from "@/types/wedding";
export function WeddingDateDisplay({
  date,
  language,
  time,
  stacked = false,
}: {
  date: string;
  language: Language;
  time?: string;
  stacked?: boolean;
}) {
  const parsed = new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return <p className="date-fallback">{date}</p>;
  const day = new Intl.DateTimeFormat(language === "my" ? "my-MM" : "en-US", {
    weekday: "long",
  }).format(parsed);
  const month = new Intl.DateTimeFormat(language === "my" ? "my-MM" : "en-US", {
    month: "long",
  }).format(parsed);
  return (
    <time className={`wedding-date-display ${stacked ? "is-stacked" : ""}`} dateTime={date}>
      <span>{day}</span>
      <strong>{parsed.getDate()}</strong>
      <span>
        {month} {parsed.getFullYear()}
      </span>
      {time && <small>{time}</small>}
    </time>
  );
}
