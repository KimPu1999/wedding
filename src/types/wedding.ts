export type Language = "en" | "my";
export type Appearance = "light" | "dark" | "system";
export type WeddingTheme =
  | "royal-ivory-gold"
  | "romantic-rose"
  | "sage-garden"
  | "lavender-dream"
  | "luxury-burgundy"
  | "classic-white"
  | "midnight-romance";

export interface LocalizedText {
  en: string;
  my: string;
}
export interface Person {
  name: LocalizedText;
  initial: string;
  role: LocalizedText;
  bio: LocalizedText;
}
export interface WeddingConfig {
  site: {
    name: string;
    tagline: string;
    defaultLanguage: Language;
    defaultTheme: WeddingTheme;
    defaultAppearance: Appearance;
    description: string;
  };
  couple: { groom: Person; bride: Person; initials: string };
  wedding: {
    date: string;
    time: string;
    timezone: string;
    dateTime: string;
    venue: LocalizedText;
    address: LocalizedText;
    mapsUrl: string;
  };
  invitation: { message: LocalizedText; quote: LocalizedText; hashtag: string };
  features: {
    countdown: boolean;
    loveStory: boolean;
    gallery: boolean;
    ceremony: boolean;
    music: boolean;
    rsvp: boolean;
    dressCode: boolean;
    sharing: boolean;
    venueGuide?: boolean;
  };
}
