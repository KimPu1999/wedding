# EVERAFTER

Premium, bilingual, static wedding invitation foundation for **Aiden & Elena**. Phases 01–08 provide a mobile-first Next.js App Router invitation with local JSON wedding data, English/Myanmar localization, seven wedding themes, responsive navigation, luxury footer, a CSS envelope opening experience, a cinematic homepage, configurable couple profiles, a live browser countdown, a wedding calendar, and a romantic relationship timeline—without backend services.

## Run it

```bash
npm install
npm run dev
npm run lint && npm run typecheck && npm run test && npm run build
npm run start # serves the generated out/ directory
```

The production output is static and can be hosted on Vercel, GitHub Pages, Netlify, S3, or any static host. See `docs/STATIC-DEPLOYMENT.md`.

## Customize

Edit `src/data/wedding.json` to change names, date, venue, copy, and feature flags. Reusable UI is in `src/components`, and the design tokens live at the top of `src/app/globals.css`.

The sample content is demonstration data. Static-site content is publicly retrievable by visitors, and localStorage is preference storage—not a secure database.

## Phase 06 profiles

Couple presentation is configured in `src/config/couple.config.ts`; family and personal love-message data are intentionally empty by default in `src/data/family.json` and `src/data/love-messages.json`. See `docs/PHASE-06-IMPLEMENTATION.md`, `docs/COUPLE-PROFILE-SYSTEM.md`, and `docs/PRIVACY.md` before adding approved personal information or portraits.

## Phase 07 countdown

Countdown and calendar presentation are configured in `src/config/countdown.config.ts` and `src/config/calendar.config.ts`. See `docs/PHASE-07-IMPLEMENTATION.md`, `docs/WEDDING-COUNTDOWN.md`, and `docs/TIMEZONE-MANAGEMENT.md` for date rules and device-clock limitations.

## Phase 08 love story

Relationship milestones are configured in `src/data/love-story.json`; memories remain empty by default in `src/data/memories.json`. See `docs/PHASE-08-IMPLEMENTATION.md` and `docs/LOVE-STORY.md` before publishing approved personal history or photographs.

## Phase 09 events

The primary ceremony is configured in `src/data/events.json` and derives its schedule and venue from canonical `src/data/wedding.json`. Reception, guest instructions, venues, and program items remain empty until approved data is supplied. See `docs/PHASE-09-IMPLEMENTATION.md`.

## Phase 10 gallery

Gallery metadata is configured in `src/data/gallery.json`; it is intentionally empty until approved local photographs are supplied. See `docs/PHASE-10-IMPLEMENTATION.md`, `docs/GALLERY-CONFIGURATION.md`, and `docs/PHOTO-PRIVACY.md` before publishing media.

## Phase 11 wedding films

Video metadata is configured in `src/data/videos.json` and is intentionally empty until approved local footage and poster images are supplied. See `docs/PHASE-11-IMPLEMENTATION.md`, `docs/VIDEO-PLAYER.md`, and `docs/MEDIA-PRIVACY.md` before publishing films.

## Phase 12 wedding music

Music metadata is configured in `src/data/music.json` and is intentionally empty until approved local recordings and publication rights are supplied. See `docs/PHASE-12-IMPLEMENTATION.md`, `docs/WEDDING-MUSIC.md`, and `docs/MUSIC-LICENSING.md` before enabling audio.

## Phase 13 romantic animations

Romantic decoration uses one bounded Canvas layer, typed theme palettes, a finite invitation celebration, local animation preferences, reduced-motion support, and an SVG floral fallback. See `docs/PHASE-13-IMPLEMENTATION.md`, `docs/ROMANTIC-ANIMATION-SYSTEM.md`, and `docs/ANIMATION-PERFORMANCE.md`. Advanced cursor, touch, and section-specific effects remain disabled until they have a clear interaction need and browser coverage.

## Phases 14–18 guest experience

The invitation now includes a venue/travel guide, dress-code and palette guidance, personalized guest-link tooling, browser-local RSVP and guestbook flows, and expanded English/Myanmar labels. See `docs/PHASE-14-18-IMPLEMENTATION.md`, `docs/VENUE-AND-TRAVEL-GUIDE.md`, `docs/DRESS-CODE.md`, and `docs/RSVP-AND-GUESTBOOK.md`. Remote RSVP submission, real guest imports, precise venue coordinates, and third-party map embeds remain disabled until approved infrastructure and data exist.
