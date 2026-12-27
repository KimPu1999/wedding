import type { LocalizedText } from "@/types/wedding";
export type HeroVariant =
  | "full-screen-cinematic"
  | "luxury-editorial-split"
  | "romantic-floral-frame"
  | "cinematic-video"
  | "romantic-slideshow"
  | "minimal-invitation";
export interface WeddingHeroImage {
  id: string;
  desktopSrc: string;
  mobileSrc?: string;
  alt: LocalizedText;
  objectPosition?: string;
  mobileObjectPosition?: string;
}
export interface HomepageSection {
  id: string;
  enabled: boolean;
  order: number;
}
export interface HomepageConfig {
  hero: {
    enabled: boolean;
    variant: HeroVariant;
    showMonogram: boolean;
    showEyebrow: boolean;
    showCoupleNames: boolean;
    showWeddingDate: boolean;
    showWeddingTime: boolean;
    showInvitationMessage: boolean;
    showGuestWelcome: boolean;
    showScrollIndicator: boolean;
    media: {
      type: "image" | "video";
      image: { desktopSrc: string; mobileSrc?: string; objectPosition: string };
      slideshow: {
        enabled: boolean;
        interval: number;
        transitionDuration: number;
        loop: boolean;
        kenBurns: boolean;
      };
      video: {
        enabled: boolean;
        mp4?: string;
        webm?: string;
        poster?: string;
        autoplay: boolean;
        muted: boolean;
        loop: boolean;
        mobileEnabled: boolean;
      };
    };
    overlay: {
      enabled: boolean;
      variant: "cinematic-gradient" | "soft-dark" | "warm-ivory" | "bottom-gradient";
      opacity: number;
    };
    animation: {
      enabled: boolean;
      textReveal: boolean;
      parallax: boolean;
      respectReducedMotion: boolean;
    };
  };
  sections: HomepageSection[];
}
