import type { Appearance, WeddingTheme } from "@/types/wedding";

export type ThemeId = WeddingTheme;
export type MonogramStyle =
  | "minimal"
  | "classic"
  | "royal"
  | "circular"
  | "floral"
  | "botanical"
  | "ornamental"
  | "interlocking"
  | "double-initial"
  | "wedding-crest";
export type DecorationDensity = "low" | "medium" | "high";
export type MotionIntensity = "gentle" | "cinematic";
export type LayoutStyle = "editorial" | "classic" | "minimal";

export interface WeddingDesignConfig {
  defaultTheme: ThemeId;
  defaultAppearance: Appearance;
  allowGuestThemeSwitching: boolean;
  allowGuestAppearanceSwitching: boolean;
  typography: {
    headingStyle: "editorial" | "classic";
    coupleNameStyle: "romantic" | "editorial";
    bodyStyle: "modern" | "editorial";
  };
  decoration: {
    enabled: boolean;
    style: "botanical" | "floral" | "minimal";
    density: DecorationDensity;
    goldAccents: boolean;
    floralCorners: boolean;
    ornamentalDividers: boolean;
    paperTexture: boolean;
  };
  motion: { enabled: boolean; intensity: MotionIntensity; respectReducedMotion: boolean };
  layout: {
    style: LayoutStyle;
    sectionSpacing: "compact" | "comfortable" | "airy";
    contentWidth: "reading" | "wide";
  };
  monogram: { enabled: boolean; style: MonogramStyle; animation: boolean };
}
