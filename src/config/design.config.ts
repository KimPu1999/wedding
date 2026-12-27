import type { WeddingDesignConfig } from "@/types/design-system";

export const weddingDesignConfig = {
  defaultTheme: "royal-ivory-gold",
  defaultAppearance: "light",
  allowGuestThemeSwitching: false,
  allowGuestAppearanceSwitching: true,
  typography: { headingStyle: "editorial", coupleNameStyle: "romantic", bodyStyle: "modern" },
  decoration: {
    enabled: true,
    style: "botanical",
    density: "medium",
    goldAccents: true,
    floralCorners: true,
    ornamentalDividers: true,
    paperTexture: true,
  },
  motion: { enabled: true, intensity: "gentle", respectReducedMotion: true },
  layout: { style: "editorial", sectionSpacing: "comfortable", contentWidth: "wide" },
  monogram: { enabled: true, style: "floral", animation: true },
} as const satisfies WeddingDesignConfig;
