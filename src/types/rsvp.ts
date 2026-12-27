export type RsvpStatus = "attending" | "declined" | "undecided";

export interface RsvpResponse {
  guestName: string;
  status: RsvpStatus;
  guestCount: number;
  plusOne: boolean;
  mealPreference: string;
  note: string;
  savedAt: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}
