"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { videoPlayerConfig } from "@/config/video-player.config";
import { clampSeek, formatVideoTime } from "@/lib/video";
import type { WeddingVideo } from "@/types/video";
import { useInvitation } from "@/contexts/InvitationContext";

export function WeddingVideoPlayer({ video }: { video: WeddingVideo }) {
  const { t } = useInvitation();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const onTime = () => setCurrent(element.currentTime);
    const onLoaded = () => setDuration(element.duration);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    element.addEventListener("timeupdate", onTime);
    element.addEventListener("loadedmetadata", onLoaded);
    element.addEventListener("play", onPlay);
    element.addEventListener("pause", onPause);
    return () => {
      element.removeEventListener("timeupdate", onTime);
      element.removeEventListener("loadedmetadata", onLoaded);
      element.removeEventListener("play", onPlay);
      element.removeEventListener("pause", onPause);
    };
  }, []);
  const toggle = async () => {
    const element = ref.current;
    if (!element) return;
    if (element.paused) {
      try {
        await element.play();
      } catch {
        setPlaying(false);
      }
    } else element.pause();
  };
  const seek = (delta: number) => {
    if (ref.current) ref.current.currentTime = clampSeek(ref.current.currentTime + delta, duration);
  };
  return (
    <div className="wedding-video-player">
      <video ref={ref} poster={video.poster} preload="metadata" playsInline>
        {video.sources.map((source) => (
          <source src={source.src} type={source.mimeType} key={source.src} />
        ))}
        {video.subtitles?.map((track) => (
          <track
            kind={track.kind}
            src={track.src}
            srcLang={track.language}
            label={track.label.en}
            default={track.default}
            key={track.id}
          />
        ))}
      </video>
      <div className="video-player__controls">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? t("pauseVideo") : t("playVideo")}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <button
          type="button"
          onClick={() => seek(-videoPlayerConfig.skipSeconds)}
          aria-label={t("skipBackward")}
        >
          <RotateCcw />
        </button>
        <button
          type="button"
          onClick={() => seek(videoPlayerConfig.skipSeconds)}
          aria-label={t("skipForward")}
        >
          <RotateCw />
        </button>
        <span>
          {formatVideoTime(current)} / {formatVideoTime(duration)}
        </span>
        <label>
          <span className="sr-only">{t("playbackSpeed")}</span>
          <select
            value={speed}
            onChange={(event) => {
              const next = Number(event.target.value);
              setSpeed(next);
              if (ref.current) ref.current.playbackRate = next;
            }}
          >
            {videoPlayerConfig.allowedSpeeds.map((value) => (
              <option value={value} key={value}>
                {value}x
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
