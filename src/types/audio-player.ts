export type AudioPlaybackStatus =
  "idle" | "loading" | "ready" | "playing" | "paused" | "buffering" | "ended" | "error";
export interface AudioPlayerConfig {
  defaultVolume: number;
  skipSeconds: number;
  allowedSpeeds: number[];
  resumePlayback: boolean;
}
