# Autoplay handling

Audible autoplay is disabled. Playback must originate from a guest interaction and can still be rejected by the browser. The invitation remains usable without music, and a future opt-in control must treat a failed `audio.play()` promise as a normal fallback rather than an application error.
