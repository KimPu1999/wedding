# Wedding events architecture

Events are defined in `src/data/events.json` and rendered by `WeddingEvents`/`EventCard`. The primary ceremony uses `dateSource: "wedding"`, so its start timestamp and venue remain synchronized with `wedding.json`. Optional event categories, venues, program items, and guest instructions have separate static extension files and are hidden when empty.
