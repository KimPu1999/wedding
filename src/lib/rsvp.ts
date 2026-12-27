import type { RsvpResponse } from "@/types/rsvp";

export function validateRsvp(response: Partial<RsvpResponse>): string[] {
  const errors: string[] = [];
  if (!response.guestName?.trim()) errors.push("guestName");
  if (!response.status) errors.push("status");
  if (
    !Number.isInteger(response.guestCount) ||
    (response.guestCount ?? 0) < 1 ||
    (response.guestCount ?? 0) > 12
  )
    errors.push("guestCount");
  return errors;
}

export function formatRsvp(response: RsvpResponse): string {
  return [
    response.guestName,
    response.status,
    `Guests: ${response.guestCount}`,
    response.plusOne ? "Plus-one: yes" : "Plus-one: no",
    response.mealPreference,
    response.note,
  ]
    .filter(Boolean)
    .join(" — ");
}
