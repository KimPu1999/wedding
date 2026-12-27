# Performance

The primary hero uses a CSS placeholder when no local image is configured; real hero media should be local, compressed WebP/AVIF, dimensioned, and loaded with priority only for the active variant. Below-the-fold images are lazy-loaded by `WeddingImage`. Lighthouse scores, LCP, CLS, and INP were not measured in this phase.
