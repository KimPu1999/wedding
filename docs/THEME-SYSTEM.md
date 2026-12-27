# Theme system

EVERAFTER includes seven semantic CSS-variable presets: Royal Ivory Gold, Romantic Rose, Sage Garden, Lavender Dream, Luxury Burgundy, Classic White, and Midnight Romance. `src/config/theme.config.ts` is the typed option list, `src/styles/themes.css` maps each theme to semantic colors, and `src/lib/theme.ts` validates stored preferences. Theme is independent from light/dark/system appearance and persists in `everafter-theme`.

Guest theme switching is disabled by default in `src/config/design.config.ts`; the internal preview can still exercise every theme without changing wedding content.
