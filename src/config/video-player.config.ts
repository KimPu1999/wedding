import type { VideoPlayerConfig } from "@/types/video-player";
export const videoPlayerConfig = {
  skipSeconds: 10,
  allowedSpeeds: [0.5, 0.75, 1, 1.25, 1.5, 2],
  maxVolume: 1,
  resumePlayback: false,
} as const satisfies VideoPlayerConfig;
