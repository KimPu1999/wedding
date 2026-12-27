# Wedding countdown

The live countdown is browser-driven and reads the canonical `wedding.dateTime` and `wedding.timezone` values from `src/data/wedding.json`. It recalculates from `Date.now()` every second, pauses while the page is hidden, and immediately resynchronizes on visibility or focus.

Configure presentation in `src/config/countdown.config.ts`. The current verified default is `royal-classic`; the typed variants also include `luxury-flip`, `circular`, `minimal-editorial`, `romantic-floral`, and `cinematic`. The date itself must only be edited in `wedding.json`.
