# Phases 14–18 implementation report

This cumulative pass adds the frontend foundations for the five supplied briefs while preserving static hosting.

## Implemented

- Phase 14: localized venue card, address copy, Google Maps search fallback, OpenStreetMap search fallback, arrival/parking/accessibility/transport notes, travel checklist, and venue FAQ.
- Phase 15: localized garden-formal dress guidance, Myanmar traditional attire guidance, color palette swatches, and clipboard color copying.
- Phase 16: safe guest-name sanitization, URL-encoded personalized invitation links, local multiline/bulk name parsing, and a compact local invitation-link tool.
- Phase 17: RSVP attendance/decline/undecided form, guest count, plus-one, meal preference, wish text, local draft persistence, response sharing, and a local-only guestbook.
- Phase 18: centralized keys for the new experiences, English/Myanmar controls, locale-aware existing context usage, and test coverage for guest utilities.

## Static/privacy boundaries

No server submission, map tile embed, analytics, guest database, or remote guest-list import was added. RSVP and guestbook entries are explicitly browser-local. The invitation-link tool creates URLs locally and does not transmit names. The venue configuration intentionally uses the existing canonical wedding address and a map-search fallback because no precise approved coordinates or venue photography were supplied.

## Verification

`npm run format:check`, `npm run typecheck`, `npm run lint`, `npm run test`, and `npm run build` pass. Browser regression is run separately against the local static-compatible Next preview. Full real-device map behavior, external sharing behavior, and complete visual-regression matrices remain not verified.
