import type { ThemeId } from "@/types/design-system";

export type RomanticEffectType =
  | "rose-petals"
  | "cherry-blossoms"
  | "hearts"
  | "butterflies"
  | "leaves"
  | "golden-sparkles"
  | "fireflies"
  | "bokeh";

export type EffectPreset =
  | "royal-romance"
  | "garden-wedding"
  | "cherry-blossom-dream"
  | "midnight-celebration"
  | "minimal-elegance";

export type AnimationIntensity = "off" | "gentle" | "balanced" | "rich";
export type AnimationSpeed = "slow" | "gentle" | "normal" | "enhanced";

export interface Particle {
  id: number;
  type: RomanticEffectType;
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  rotation: number;
  rotationSpeed: number;
  size: number;
  opacity: number;
  color: string;
  age: number;
  lifetime: number;
  phase: number;
}

export interface ParticleSettings {
  enabled: boolean;
  maxParticles: number;
  spawnRate: number;
  speedMultiplier: number;
  gravity: number;
  wind: number;
  minSize: number;
  maxSize: number;
}

export interface AnimationPreferences {
  enabled: boolean;
  preset: EffectPreset;
  intensity: AnimationIntensity;
  speed: AnimationSpeed;
}

export interface RomanticEffectsConfig {
  enabled: boolean;
  defaultPreset: EffectPreset;
  defaultIntensity: AnimationIntensity;
  defaultSpeed: AnimationSpeed;
  guestCustomization: {
    enabled: boolean;
    showAnimationToggle: boolean;
  };
  ambient: { opacity: number; wind: number };
  celebration: { enabled: boolean; durationMs: number; maxParticles: number };
  accessibility: { respectReducedMotion: boolean; allowGuestDisable: boolean };
}

export interface EffectPalette {
  petals: string[];
  blossoms: string[];
  hearts: string[];
  leaves: string[];
  sparkles: string[];
  fireflies: string[];
  bokeh: string[];
}

export interface EffectsRuntime {
  theme: ThemeId;
  reducedMotion: boolean;
  pageVisible: boolean;
}
