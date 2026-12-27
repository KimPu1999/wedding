import type { WeddingVideo, WeddingVideoChapter } from "@/types/video";

export function formatVideoTime(value: number | undefined) {
  if (!Number.isFinite(value) || value! < 0) return "00:00";
  const seconds = Math.floor(value!);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;
  return `${hours > 0 ? `${String(hours).padStart(2, "0")}:` : ""}${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}
export function clampSeek(value: number, duration: number) {
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  return Math.min(duration, Math.max(0, Number.isFinite(value) ? value : 0));
}
export function getEnabledVideos(videos: WeddingVideo[]) {
  return videos
    .filter((video) => video.enabled && video.sources.length > 0)
    .sort((a, b) => a.order - b.order);
}
export function getNextVideoIndex(index: number, total: number, direction: -1 | 1, loop = false) {
  if (total <= 0) return -1;
  const next = index + direction;
  if (loop) return (next + total) % total;
  return Math.min(total - 1, Math.max(0, next));
}
export function validateVideoChapters(chapters: WeddingVideoChapter[] = [], duration?: number) {
  const errors: string[] = [];
  let previous = -1;
  for (const chapter of chapters) {
    if (
      !chapter.id ||
      chapter.startSeconds < 0 ||
      (duration !== undefined && chapter.startSeconds > duration)
    )
      errors.push(`Invalid chapter: ${chapter.id}`);
    if (chapter.startSeconds <= previous) errors.push(`Unsorted chapter: ${chapter.id}`);
    previous = chapter.startSeconds;
  }
  return errors;
}
export function validateVideos(videos: WeddingVideo[]) {
  const ids = new Set<string>();
  const errors: string[] = [];
  for (const video of videos) {
    if (ids.has(video.id)) errors.push(`Duplicate video id: ${video.id}`);
    ids.add(video.id);
    if (video.sources.some((source) => !source.src || !source.mimeType.startsWith("video/")))
      errors.push(`Invalid video source: ${video.id}`);
    errors.push(...validateVideoChapters(video.chapters, video.durationSeconds));
  }
  return errors;
}
