import data from "@/data/wedding.json";
import type { CoupleDisplayConfig, CoupleProfileData } from "@/types/couple";
import type { WeddingConfig } from "@/types/wedding";

const wedding = data as WeddingConfig;

export const coupleProfiles: CoupleProfileData[] = [
  {
    id: "groom",
    ...wedding.couple.groom,
    biography: [wedding.couple.groom.bio],
    quote: { en: "My forever begins with you.", my: "မင်းနဲ့အတူ ဘဝခရီးသစ်ကို စတင်ချင်တယ်။" },
  },
  {
    id: "bride",
    ...wedding.couple.bride,
    biography: [wedding.couple.bride.bio],
    quote: { en: "You are my favorite chapter.", my: "မင်းဟာ ကိုယ့်ဘဝရဲ့ အနှစ်သက်ဆုံး အခန်းကဏ္ဍလေးပါ။" },
  },
];

export const coupleConfig = {
  enabled: true,
  layout: "classic-side-by-side",
  order: "groom-first",
  profiles: {
    showPortrait: true,
    showBiography: true,
    showOccupation: false,
    showEducation: false,
    showHometown: false,
    showHobbies: false,
    showQuote: true,
  },
  portraits: { groomFrame: "arch", brideFrame: "arch", monochrome: false },
  biography: { expandable: true, previewParagraphs: 2 },
  facts: { enabled: false },
  loveMessages: { enabled: false, layout: "elegant-stationery" },
  animation: { enabled: true, respectReducedMotion: true },
} as const satisfies CoupleDisplayConfig;
