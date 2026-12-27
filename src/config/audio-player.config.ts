import type { AudioPlayerConfig } from "@/types/audio-player";
export const audioPlayerConfig = {
  defaultVolume: 0.3,
  skipSeconds: 10,
  allowedSpeeds: [0.5, 0.75, 1, 1.25, 1.5, 2],
  resumePlayback: false,
} as const satisfies AudioPlayerConfig;
