# Myanmar content and typography audit

## Completed

- Refined the shared Myanmar interface copy in `src/data/translations.ts` for formal, respectful wedding language.
- Refined the configured invitation, event, love-story, venue, and dress-code Myanmar copy without changing owner data such as names, date, time, venue, or address.
- Updated the welcome prompt to `ချစ်ခြင်းဖြင့် ဖွင့်ပါ` and retained the heart opening experience.
- Added Myanmar typography rules for normal Unicode word flow, reduced tracking, comfortable line height, responsive headings, and safe wrapping.
- The font stack now prefers local `Noto Serif Myanmar` and `Noto Sans Myanmar` faces when installed, then falls back to `Myanmar Text` and generic serif/sans-serif fonts.

## Owner information still required

These fields are empty or disabled in the current configuration and were intentionally not invented:

- `src/data/family.json`: parents and family members are disabled and contain no names or relationships.
- `src/data/program.json`: ceremony and reception schedule items are empty.
- `src/data/gallery.json`: photo categories, images, and captions are empty.
- `src/data/videos.json`: video categories, videos, and descriptions are empty.
- `src/data/love-messages.json`: guest wishes are disabled and empty.
- `src/data/wedding.json`: `mapsUrl` is empty, so no directions link can be published.
- `src/data/wedding.json`: music is disabled in `features.music`, and the music configuration is not enabled.
- No owner-provided religious or Bible verse content exists, so no religious wording was added.
- The repository contains no webfont files; local system Noto Myanmar faces are preferred by CSS, but deployable `.woff2` assets still need to be supplied if the static site must render identically on every device.

## Recommended owner-supplied additions

Provide the missing family names and honorifics, ceremony/reception times and program items, approved photo/video assets with captions, guest-wish content, a verified map URL, music files and licensing approval, and any exact religious text. Once supplied, the existing components are already wired to render those datasets without a backend.
