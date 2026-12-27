"use client";

import { useState } from "react";
import Image from "next/image";
import { VideoIntroduction } from "@/components/video/VideoIntroduction";
import { WeddingVideoPlayer } from "@/components/video-player/WeddingVideoPlayer";
import { getEnabledVideos } from "@/lib/video";
import { videoDataConfig, videoGalleryConfig } from "@/config/video.config";
import { useInvitation } from "@/contexts/InvitationContext";

export function WeddingVideoGallery() {
  const { language, t } = useInvitation();
  const [selected, setSelected] = useState<string | null>(null);
  const videos = getEnabledVideos(videoDataConfig.videos);
  if (!videoGalleryConfig.enabled || videos.length === 0) return null;
  return (
    <section id="wedding-films" className="wedding-video-gallery section-pad">
      <VideoIntroduction />
      <div className="video-grid">
        {videos.map((video) => (
          <button
            type="button"
            className="video-card"
            key={video.id}
            onClick={() => setSelected(video.id)}
          >
            <Image
              src={video.poster}
              alt={video.title[language]}
              width={960}
              height={540}
              loading="lazy"
            />
            <strong>{video.title[language]}</strong>
            <span>{t("watchFilm")}</span>
          </button>
        ))}
      </div>
      {selected && (
        <div className="video-lightbox" role="dialog" aria-modal="true">
          <button
            type="button"
            className="video-lightbox__close"
            onClick={() => setSelected(null)}
            aria-label={t("closeVideo")}
          >
            ×
          </button>
          <WeddingVideoPlayer video={videos.find((video) => video.id === selected)!} />
        </div>
      )}
    </section>
  );
}
