# Video gallery architecture

Video metadata belongs in `src/data/videos.json`; player behavior is configured in `src/config/video-player.config.ts`. `WeddingVideoGallery` filters enabled records and opens the shared `WeddingVideoPlayer` path. The current dataset is empty by design.
