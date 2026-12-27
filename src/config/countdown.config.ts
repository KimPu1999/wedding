import type { CountdownConfig } from "@/types/countdown";

export const countdownConfig = {
  enabled: true,
  variant: "royal-classic",
  updateInterval: 1000,
  pauseWhenHidden: true,
  showSeconds: true,
  numeralSystem: "locale",
  celebrationEnabled: true,
  postWeddingEnabled: true,
  marriageDurationEnabled: false,
  anniversaryEnabled: false,
} as const satisfies CountdownConfig;
