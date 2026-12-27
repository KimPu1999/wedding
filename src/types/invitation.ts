export type InvitationState =
  | "initializing"
  | "closed"
  | "releasing-seal"
  | "opening-flap"
  | "revealing-card"
  | "card-revealed"
  | "transitioning"
  | "completed";
export type InvitationDisplayPolicy =
  "always" | "once-per-session" | "once-until-replayed" | "disabled";
export type EnvelopeStyle =
  "classic-luxury" | "botanical" | "romantic-rose" | "royal" | "minimal" | "midnight";
export type WaxSealStyle =
  | "classic-round"
  | "royal-crest"
  | "floral-wreath"
  | "heart"
  | "wedding-rings"
  | "interlocking-initials"
  | "minimal-monogram";
export interface InvitationConfig {
  enabled: boolean;
  version: string;
  displayPolicy: InvitationDisplayPolicy;
  welcome: {
    showBrand: boolean;
    showMonogram: boolean;
    showCoupleNames: boolean;
    showWeddingDate: boolean;
    showGuestName: boolean;
    showLanguageSwitcher: boolean;
    showAppearanceSwitcher: boolean;
  };
  envelope: {
    style: EnvelopeStyle;
    paper: "ivory" | "blush" | "sage" | "midnight";
    liner: "botanical" | "gold" | "minimal";
    texture: "fine-grain" | "matte";
    showRibbon: boolean;
  };
  waxSeal: {
    enabled: boolean;
    style: WaxSealStyle;
    color: "champagne-gold" | "rose-gold" | "burgundy" | "ivory" | "sage" | "midnight-gold";
    showMonogram: boolean;
  };
  card: {
    style:
      | "royal-floral"
      | "classic-stationery"
      | "botanical"
      | "romantic-rose"
      | "minimal-editorial"
      | "ornamental-gold"
      | "midnight-romance";
    showMonogram: boolean;
    showParents: boolean;
    showWeddingDate: boolean;
    showWeddingTime: boolean;
    showVenue: boolean;
    showQuote: boolean;
  };
  animation: {
    enabled: boolean;
    respectReducedMotion: boolean;
    sealDuration: number;
    flapDuration: number;
    cardDuration: number;
    transitionDuration: number;
  };
  effects: { floralReveal: boolean; celebrationParticles: boolean; particleCount: number };
  guest: { enabled: boolean; queryParameter: string; maxNameLength: number };
  music: { enabled: boolean; requireExplicitOptIn: boolean };
  navigation: {
    allowSkip: boolean;
    allowReplay: boolean;
    autoEnterHomepage: boolean;
    skipForDeepLinks: boolean;
  };
}
