# Venue and travel guide

Venue data lives in `src/data/venue-guide.json`. The guide uses the canonical wedding address from the existing invitation configuration, a Google Maps search URL, and an OpenStreetMap search fallback. It does not embed a third-party map by default, so the invitation remains lightweight and avoids unexpected external tracking.

Add approved coordinates, parking rules, hotel recommendations, shuttle details, or venue photography to the local configuration before publishing those details. The current guide keeps practical fallback instructions visible even when external maps are unavailable.
