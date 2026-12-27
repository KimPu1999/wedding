import type {
  AnimationPreferences,
  EffectPalette,
  EffectPreset,
  RomanticEffectsConfig,
} from "@/types/effects";
import type { ThemeId } from "@/types/design-system";

export const romanticEffectsConfig = {
  enabled: true,
  defaultPreset: "royal-romance",
  defaultIntensity: "gentle",
  defaultSpeed: "gentle",
  guestCustomization: { enabled: false, showAnimationToggle: true },
  ambient: { opacity: 0.62, wind: 0.08 },
  celebration: { enabled: true, durationMs: 3000, maxParticles: 64 },
  accessibility: { respectReducedMotion: true, allowGuestDisable: true },
} as const satisfies RomanticEffectsConfig;

export const animationPreferencesStorageKey = "everafter-animation-preferences-v1";

export const intensityMultipliers = {
  off: 0,
  gentle: 0.55,
  balanced: 0.8,
  rich: 1,
} as const;

export const speedMultipliers = { slow: 0.5, gentle: 0.75, normal: 1, enhanced: 1.25 } as const;

export const presetEffects: Record<
  EffectPreset,
  { primary: keyof EffectPalette; secondary?: keyof EffectPalette }
> = {
  "royal-romance": { primary: "petals", secondary: "sparkles" },
  "garden-wedding": { primary: "leaves", secondary: "blossoms" },
  "cherry-blossom-dream": { primary: "blossoms", secondary: "petals" },
  "midnight-celebration": { primary: "fireflies", secondary: "sparkles" },
  "minimal-elegance": { primary: "petals" },
};

export const themePalettes: Record<ThemeId, EffectPalette> = {
  "royal-ivory-gold": {
    petals: ["#d8a2ad", "#f8eee0", "#c7a36a"],
    blossoms: ["#e4b5bd", "#fff7e9"],
    hearts: ["#d49aa7", "#d3af73"],
    leaves: ["#8d9a74"],
    sparkles: ["#ecd08e"],
    fireflies: ["#f4d996"],
    bokeh: ["#f7dfb1"],
  },
  "romantic-rose": {
    petals: ["#e8a8b5", "#f8d9df", "#c97889"],
    blossoms: ["#f2b7c2", "#fff1f2"],
    hearts: ["#d98598", "#e5b0ba"],
    leaves: ["#91a57b"],
    sparkles: ["#e6c09a"],
    fireflies: ["#f4d3aa"],
    bokeh: ["#f3bec8"],
  },
  "sage-garden": {
    petals: ["#d6b7a5", "#f4ead9", "#caa274"],
    blossoms: ["#e8c5c4", "#fff8ed"],
    hearts: ["#c98f91", "#c6a76a"],
    leaves: ["#7d9877", "#a9b99a"],
    sparkles: ["#dec68c"],
    fireflies: ["#e9d78f"],
    bokeh: ["#d8d7af"],
  },
  "lavender-dream": {
    petals: ["#c7aedc", "#f2eafa", "#d4b7c5"],
    blossoms: ["#d6bde8", "#fffaff"],
    hearts: ["#b997ca", "#dcc28d"],
    leaves: ["#91a58b"],
    sparkles: ["#ead9a5"],
    fireflies: ["#eedca0"],
    bokeh: ["#d4c1e8"],
  },
  "luxury-burgundy": {
    petals: ["#9b4a5d", "#ead9c5", "#c6a267"],
    blossoms: ["#b96776", "#f8eee1"],
    hearts: ["#9f4058", "#d3ab6c"],
    leaves: ["#76866d"],
    sparkles: ["#e7ca8b"],
    fireflies: ["#f1d58f"],
    bokeh: ["#b47a73"],
  },
  "classic-white": {
    petals: ["#e7dfe0", "#ffffff", "#c6c0b8"],
    blossoms: ["#f4eff1", "#ffffff"],
    hearts: ["#d9c8cd", "#c7bda9"],
    leaves: ["#9aa496"],
    sparkles: ["#d9c99f"],
    fireflies: ["#eee0b7"],
    bokeh: ["#e9e5df"],
  },
  "midnight-romance": {
    petals: ["#d5a6b2", "#f4e8d1", "#b7935e"],
    blossoms: ["#d8aebd", "#fff1dc"],
    hearts: ["#d798aa", "#d8b978"],
    leaves: ["#7e8d79"],
    sparkles: ["#f0d487"],
    fireflies: ["#f6dc91"],
    bokeh: ["#bba073"],
  },
};

export const ambientBudget = { smallMobile: 16, mobile: 24, tablet: 40, desktop: 64 } as const;

export function getAmbientBudget(width: number): number {
  if (width < 360) return ambientBudget.smallMobile;
  if (width < 768) return ambientBudget.mobile;
  if (width < 1100) return ambientBudget.tablet;
  return ambientBudget.desktop;
}

export function clampAnimationSpeed(speed: number): number {
  return Number.isFinite(speed) ? Math.min(1.25, Math.max(0.5, speed)) : 0.75;
}

export function readAnimationPreferences(raw: string | null): Partial<AnimationPreferences> {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return {};
    const candidate = value as Record<string, unknown>;
    return {
      enabled: typeof candidate.enabled === "boolean" ? candidate.enabled : undefined,
      preset:
        typeof candidate.preset &&
        [
          "royal-romance",
          "garden-wedding",
          "cherry-blossom-dream",
          "midnight-celebration",
          "minimal-elegance",
        ].includes(candidate.preset as string)
          ? (candidate.preset as EffectPreset)
          : undefined,
      intensity:
        typeof candidate.intensity &&
        ["off", "gentle", "balanced", "rich"].includes(candidate.intensity as string)
          ? (candidate.intensity as AnimationPreferences["intensity"])
          : undefined,
      speed:
        typeof candidate.speed &&
        ["slow", "gentle", "normal", "enhanced"].includes(candidate.speed as string)
          ? (candidate.speed as AnimationPreferences["speed"])
          : undefined,
    };
  } catch {
    return {};
  }
}

export function getDefaultPreferences() {
  return {
    enabled: romanticEffectsConfig.enabled,
    preset: romanticEffectsConfig.defaultPreset,
    intensity: romanticEffectsConfig.defaultIntensity,
    speed: romanticEffectsConfig.defaultSpeed,
  } as const;
}
