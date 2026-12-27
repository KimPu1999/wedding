import musicData from "@/data/music.json";
import playlistData from "@/data/music-playlists.json";
import type { MusicCategory, WeddingMusicPlaylist, WeddingMusicTrack } from "@/types/music";

export const weddingMusicConfig = {
  enabled: true,
  layout: "floating-mini-player",
  defaultVolume: 0.3,
  autoplay: false,
  invitationOptIn: true,
  favoritesEnabled: false,
} as const;
export const musicDataConfig = {
  categories: musicData.categories as MusicCategory[],
  tracks: musicData.tracks as WeddingMusicTrack[],
  playlists: playlistData.playlists as WeddingMusicPlaylist[],
};
