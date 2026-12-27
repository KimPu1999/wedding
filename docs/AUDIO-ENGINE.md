# Audio engine

The player foundation uses one native `HTMLAudioElement` per active player path and is designed for a future shared provider. Current production data is empty, so no audio element is mounted on the guest page. Browser autoplay restrictions and platform volume limitations must be handled explicitly when real tracks are supplied.
