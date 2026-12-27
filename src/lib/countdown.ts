import type { CountdownValue, WeddingStatus } from "@/types/countdown";

export function calculateCountdown(
  targetTimestamp: number,
  nowTimestamp = Date.now(),
): CountdownValue | null {
  if (!Number.isFinite(targetTimestamp) || !Number.isFinite(nowTimestamp)) return null;
  const remainingMs = Math.max(0, targetTimestamp - nowTimestamp);
  const totalSeconds = Math.ceil(remainingMs / 1000);
  return {
    remainingMs,
    totalSeconds,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    completed: remainingMs === 0,
  };
}

export function parseWeddingTimestamp(dateTime: string) {
  const timestamp = Date.parse(dateTime);
  return Number.isFinite(timestamp) ? timestamp : null;
}

function formatLocalDate(timestamp: number, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(timestamp));
}

export function getWeddingStatus(
  startTimestamp: number | null,
  nowTimestamp: number,
  timeZone: string,
  endTimestamp?: number | null,
): WeddingStatus {
  if (startTimestamp === null || !Number.isFinite(startTimestamp)) return "unconfigured";
  if (nowTimestamp < startTimestamp) {
    return formatLocalDate(nowTimestamp, timeZone) === formatLocalDate(startTimestamp, timeZone)
      ? "wedding-day-before-start"
      : "upcoming";
  }
  if (endTimestamp !== null && endTimestamp !== undefined && nowTimestamp >= endTimestamp)
    return "completed";
  return "celebrating";
}

export function formatNumber(
  value: number,
  numeralSystem: "locale" | "western" | "myanmar",
  language: "en" | "my",
) {
  const digits = String(Math.max(0, Math.floor(value))).padStart(2, "0");
  if (numeralSystem === "myanmar" || (numeralSystem === "locale" && language === "my"))
    return digits.replace(/[0-9]/g, (digit) => "၀၁၂၃၄၅၆၇၈၉"[Number(digit)]);
  return digits;
}
