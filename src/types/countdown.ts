export type WeddingStatus =
  "unconfigured" | "upcoming" | "wedding-day-before-start" | "celebrating" | "completed";
export type CountdownVariant =
  | "royal-classic"
  | "luxury-flip"
  | "circular"
  | "minimal-editorial"
  | "romantic-floral"
  | "cinematic";

export interface CountdownValue {
  remainingMs: number;
  totalSeconds: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

export interface CountdownConfig {
  enabled: boolean;
  variant: CountdownVariant;
  updateInterval: number;
  pauseWhenHidden: boolean;
  showSeconds: boolean;
  numeralSystem: "locale" | "western" | "myanmar";
  celebrationEnabled: boolean;
  postWeddingEnabled: boolean;
  marriageDurationEnabled: boolean;
  anniversaryEnabled: boolean;
}
