# EVERAFTER

Premium, bilingual, static wedding invitation foundation for **Aiden & Elena**. Phases 01–04 provide a mobile-first Next.js App Router invitation with local JSON wedding data, English/Myanmar localization, seven wedding themes, light/dark/system appearance, responsive navigation, luxury footer, and a CSS envelope opening experience—without backend services.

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
