# Navigation system

`src/config/navigation.config.ts` is the single source of truth for section links. It filters disabled items and future feature-gated items before rendering, so the current header/footer only link to `top`, `invitation`, `couple`, `day`, and `story`. `NavigationLink` performs validated smooth scrolling and updates the hash without full-page reloads.

`useActiveSection` uses Intersection Observer to update `aria-current` indicators without moving keyboard focus. Add a new section by giving it a stable `id`, adding a translation key, and enabling a navigation item only after the section exists.
