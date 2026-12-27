# Lightbox system

The lightbox is a static client-side dialog with stable photo IDs, previous/next buttons, Escape handling, keyboard arrows, localized captions, and zoom clamped by `src/config/lightbox.config.ts`. It falls back to the overlay presentation when native fullscreen is unavailable; native fullscreen, touch pan, and slideshow remain future extensions.
