# Couple profile system

Phase 06 replaces the homepage's placeholder couple cards with `CoupleSection` and reusable `CoupleProfileCard` components. Names and initials remain owned by `src/data/wedding.json`; presentation and optional profile fields are defined in `src/config/couple.config.ts`.

## Editing profiles

Update the canonical names, role labels, biographies, and initials in `wedding.json`. Add intentional optional information to `coupleProfiles` only when the wedding owner has supplied and approved it. Portraits use the existing `WeddingImage` fallback and should point to authorized local assets under `public/images`.

The supported layout values are `classic-side-by-side`, `luxury-editorial`, `floral-arch`, `romantic-scrapbook`, `royal-portrait`, and `minimal-monochrome`. The current default is the verified classic layout. Frame values are mapped through the existing lightweight image component; inactive variants do not load media.

Biography expansion is keyboard accessible and uses localized Read More/Read Less labels. Empty optional fields are omitted rather than rendered as placeholders.
