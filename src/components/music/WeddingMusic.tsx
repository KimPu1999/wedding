"use client";

import { getApprovedTracks } from "@/lib/music";
import { musicDataConfig, weddingMusicConfig } from "@/config/music.config";
import { useInvitation } from "@/contexts/InvitationContext";

export function WeddingMusic() {
  const { language } = useInvitation();
  if (!weddingMusicConfig.enabled || getApprovedTracks(musicDataConfig.tracks).length === 0)
    return null;
  return (
    <section id="wedding-music" className="wedding-music section-pad">
      <div className="music-introduction">
        <p className="eyebrow">{language === "my" ? "မင်္ဂလာတေးသီချင်းများ" : "Wedding Music"}</p>
        <h2>{language === "my" ? "ကျွန်ုပ်တို့၏ မင်္ဂလာတေးသံများ" : "Our Wedding Melodies"}</h2>
      </div>
    </section>
  );
}
