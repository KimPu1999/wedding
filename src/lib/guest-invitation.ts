export function sanitizeGuestName(value: string, maxLength = 80): string {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function createGuestInvitationUrl(origin: string, guestName: string): string {
  const url = new URL(origin);
  url.searchParams.set("guest", sanitizeGuestName(guestName));
  return url.toString();
}

export function parseGuestNames(csv: string): string[] {
  return csv
    .split(/[\n,]/)
    .map((name) => sanitizeGuestName(name))
    .filter(Boolean);
}
