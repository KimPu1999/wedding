import type { LocalizedText } from "@/types/wedding";

export type CoupleLayout =
  | "classic-side-by-side"
  | "luxury-editorial"
  | "floral-arch"
  | "romantic-scrapbook"
  | "royal-portrait"
  | "minimal-monochrome";

export type PortraitFrame =
  "classic" | "rounded" | "arch" | "oval" | "circle" | "botanical" | "royal" | "polaroid";

export interface CouplePortrait {
  src: string;
  mobileSrc?: string;
  alt: LocalizedText;
  objectPosition?: string;
}

export interface CoupleProfileData {
  id: "groom" | "bride";
  name: LocalizedText;
  initial: string;
  role: LocalizedText;
  introduction?: LocalizedText;
  biography?: LocalizedText[];
  occupation?: LocalizedText;
  education?: LocalizedText;
  hometown?: LocalizedText;
  hobbies?: LocalizedText[];
  quote?: LocalizedText;
  signatureText?: LocalizedText;
  portrait?: CouplePortrait;
}

export interface CoupleDisplayConfig {
  enabled: boolean;
  layout: CoupleLayout;
  order: "groom-first" | "bride-first";
  profiles: {
    showPortrait: boolean;
    showBiography: boolean;
    showOccupation: boolean;
    showEducation: boolean;
    showHometown: boolean;
    showHobbies: boolean;
    showQuote: boolean;
  };
  portraits: {
    groomFrame: PortraitFrame;
    brideFrame: PortraitFrame;
    monochrome: boolean;
  };
  biography: {
    expandable: boolean;
    previewParagraphs: number;
  };
  facts: { enabled: boolean };
  loveMessages: { enabled: boolean; layout: "elegant-stationery" | "minimal" };
  animation: { enabled: boolean; respectReducedMotion: boolean };
}
