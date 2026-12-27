export interface RelationshipDuration {
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

export function calculateRelationshipDuration(
  startDate: string,
  endDate: string,
  timeZone = "UTC",
): RelationshipDuration | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) return null;
  const start = new Date(`${startDate}T12:00:00Z`);
  const end = new Date(`${endDate}T12:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return null;
  let years = end.getUTCFullYear() - start.getUTCFullYear();
  let months = end.getUTCMonth() - start.getUTCMonth();
  let days = end.getUTCDate() - start.getUTCDate();
  if (days < 0) {
    months -= 1;
    const previousMonthDays = new Date(
      Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0),
    ).getUTCDate();
    days += previousMonthDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  void timeZone;
  return {
    years,
    months,
    days,
    totalDays: Math.floor((end.getTime() - start.getTime()) / 86400000),
  };
}
