# Gallery architecture

Gallery metadata is defined in `src/data/gallery.json`, presentation is configured in `src/config/gallery.config.ts`, and `WeddingGallery` owns category filtering and the selected-photo collection. `WeddingLightbox` is the shared overlay entry point for gallery, albums, profiles, story images, and event images.
