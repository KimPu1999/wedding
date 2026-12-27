# Romantic animation system

Phase 13 adds one shared, frontend-only decorative layer. `RomanticEffectsProvider` owns local preferences and lifecycle state; `RomanticEffectsLayer` owns one Canvas 2D loop; `particle-engine.ts` contains the pure, deterministic particle math. React never stores per-frame particle state.

The default preset is **Royal Romance** at **Gentle** intensity. It uses a bounded rose-petal budget with theme-aware colors. The invitation completion callback requests one finite celebration burst. The canvas has `pointer-events: none` and `aria-hidden="true"`, so it cannot block navigation, gallery gestures, or media controls.

Available presets are `royal-romance`, `garden-wedding`, `cherry-blossom-dream`, `midnight-celebration`, and `minimal-elegance`. Palettes for all seven existing themes are centralized in `src/config/effects.config.ts`. Add a new effect by extending the typed effect union, palette, preset mapping, and renderer shape branch; do not create a second animation loop.

The visible pause control is intentionally small and only changes the local browser preference stored under `everafter-animation-preferences-v1`. Invalid or inaccessible storage is ignored. Operating-system reduced motion always wins: continuous Canvas effects and the invitation celebration are skipped, while the static floral SVG remains.

## Performance and accessibility

Ambient budgets are 16 particles on very small screens, 24 on mobile, 40 on tablet, and 64 on desktop. Canvas device-pixel-ratio is capped at 1.5. Frame deltas are capped at 50ms after page visibility resumes, preventing tab-suspension jumps. The layer is cleaned up on unmount and is suspended while the document is hidden.

This is a decorative enhancement, not an accessibility requirement. Essential wedding information remains normal document content. No pointer movement, hardware data, animation metrics, or preferences leave the browser. A full Lighthouse or real-device performance claim has not been made in this phase.
