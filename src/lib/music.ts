import type { MusicRepeatMode, WeddingMusicPlaylist, WeddingMusicTrack } from "@/types/music";

export function formatAudioTime(value: number | undefined) {
  if (!Number.isFinite(value) || value! < 0) return "00:00";
  const seconds = Math.floor(value!);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  return `${hours > 0 ? `${String(hours).padStart(2, "0")}:` : ""}${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}
export function clampAudioValue(value: number, minimum = 0, maximum = 1) {
  return Math.min(maximum, Math.max(minimum, Number.isFinite(value) ? value : minimum));
}
export function getApprovedTracks(tracks: WeddingMusicTrack[]) {
  return tracks
    .filter(
      (track) =>
        track.enabled && track.sources.length > 0 && track.rights?.publicationApproved !== false,
    )
    .sort((a, b) => a.order - b.order);
}
export function getPlaylistTracks(playlist: WeddingMusicPlaylist, tracks: WeddingMusicTrack[]) {
  const available = new Map(getApprovedTracks(tracks).map((track) => [track.id, track]));
  return playlist.trackIds
    .map((id) => available.get(id))
    .filter((track): track is WeddingMusicTrack => Boolean(track));
}
export function getNextTrackIndex(
  index: number,
  total: number,
  direction: -1 | 1,
  repeat: MusicRepeatMode,
) {
  if (total <= 0) return -1;
  const next = index + direction;
  if (repeat === "playlist") return (next + total) % total;
  return Math.min(total - 1, Math.max(0, next));
}
export function shuffleTrackIds(ids: string[], random = Math.random) {
  const result = [...ids];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}
export function validateMusic(tracks: WeddingMusicTrack[], playlists: WeddingMusicPlaylist[]) {
  const errors: string[] = [];
  const trackIds = new Set<string>();
  for (const track of tracks) {
    if (trackIds.has(track.id)) errors.push(`Duplicate track id: ${track.id}`);
    trackIds.add(track.id);
    if (track.sources.some((source) => !source.src || !source.mimeType.startsWith("audio/")))
      errors.push(`Invalid audio source: ${track.id}`);
  }
  for (const playlist of playlists)
    for (const id of playlist.trackIds) if (!trackIds.has(id)) errors.push(`Unknown track: ${id}`);
  return errors;
}
