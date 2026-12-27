"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { audioPlayerConfig } from "@/config/audio-player.config";
import { clampAudioValue, formatAudioTime } from "@/lib/music";
import type { WeddingMusicTrack } from "@/types/music";
import { useInvitation } from "@/contexts/InvitationContext";

export function WeddingAudioPlayer({ track }: { track: WeddingMusicTrack }) {
  const { t } = useInvitation();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState<number>(audioPlayerConfig.defaultVolume);
  const [muted, setMuted] = useState(false);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    const onTime = () => setPosition(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, [volume]);
  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else audio.pause();
  };
  const changeVolume = (value: number) => {
    const next = clampAudioValue(value);
    setVolume(next);
    if (audioRef.current) audioRef.current.volume = next;
  };
  return (
    <div className="wedding-audio-player">
      <audio ref={audioRef} preload="none">
        {track.sources.map((source) => (
          <source src={source.src} type={source.mimeType} key={source.src} />
        ))}
      </audio>
      <div className="audio-player__controls">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? t("pauseMusic") : t("playMusic")}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <span>
          {formatAudioTime(position)} / {formatAudioTime(duration)}
        </span>
        <button
          type="button"
          onClick={() => {
            setMuted((value) => !value);
            if (audioRef.current) audioRef.current.muted = !muted;
          }}
          aria-label={muted ? t("unmuteMusic") : t("muteMusic")}
        >
          {muted ? <VolumeX /> : <Volume2 />}
        </button>
        <label>
          <span className="sr-only">{t("volume")}</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(event) => changeVolume(Number(event.target.value))}
          />
        </label>
      </div>
    </div>
  );
}
