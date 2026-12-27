# Love story

Relationship milestones live in `src/data/love-story.json` and render through the typed `LoveStorySection` and `RelationshipTimeline`. Only enabled milestones with localized titles and descriptions appear. Dates support year, month, and day precision; `dateSource: "wedding"` derives the date from canonical `wedding.json` data.

The default production fixture contains only a future-oriented wedding chapter. Add approved first-meeting, first-date, travel, proposal, or engagement details to the same file when the couple wants them published. Do not add private memories or photographs to disabled records: static JSON and media remain retrievable from the published site.
