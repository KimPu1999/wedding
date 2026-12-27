import videoData from "@/data/videos.json";
import type { WeddingVideo, VideoCategory } from "@/types/video";

export const videoGalleryConfig = {
  enabled: true,
  layout: "featured-cinema",
  featuredVideoId: null,
  filtersEnabled: true,
  initialBatchSize: 6,
} as const;
export const videoDataConfig = videoData as { categories: VideoCategory[]; videos: WeddingVideo[] };
