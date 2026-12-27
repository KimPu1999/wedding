import type { Language } from "@/types/wedding";

export const translations = {
  en: {
    welcome: "Welcome to our beginning",
    invitation: "Together with our families, we joyfully invite you to celebrate our wedding.",
    viewInvitation: "View invitation",
    ourStory: "Our story",
    meetCouple: "Meet the couple",
    theDay: "The day",
    ceremony: "Ceremony",
    time: "Time",
    venue: "Venue",
    close: "Close",
    changeLanguage: "Change language",
    switchAppearance: "Switch appearance",
    light: "Light",
    dark: "Dark",
    system: "System",
    thankYou: "Thank you for being part of our story.",
    saveTheDate: "Save the date",
    days: "days",
    hours: "hours",
    minutes: "minutes",
    seconds: "seconds",
    scrollToExplore: "Scroll to explore",
  },
  my: {
    welcome: "ကျွန်ုပ်တို့၏အစသစ်မှ ကြိုဆိုပါသည်",
    invitation: "မိသားစုများနှင့်အတူ ကျွန်ုပ်တို့၏ မင်္ဂလာပွဲသို့ တက်ရောက်ချီးမြှင့်ပေးပါရန် လှိုက်လှဲစွာ ဖိတ်ကြားအပ်ပါသည်။",
    viewInvitation: "ဖိတ်စာကို ကြည့်ရှုရန်",
    ourStory: "ကျွန်ုပ်တို့၏ဇာတ်လမ်း",
    meetCouple: "စုံတွဲကို တွေ့ဆုံပါ",
    theDay: "မင်္ဂလာနေ့",
    ceremony: "မင်္ဂလာအခမ်းအနား",
    time: "အချိန်",
    venue: "နေရာ",
    close: "ပိတ်ရန်",
    changeLanguage: "ဘာသာစကား ပြောင်းရန်",
    switchAppearance: "အသွင်အပြင် ပြောင်းရန်",
    light: "အလင်း",
    dark: "အမှောင်",
    system: "စနစ်",
    thankYou: "ကျွန်ုပ်တို့၏ဇာတ်လမ်းတွင် ပါဝင်ပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်။",
    saveTheDate: "နေ့ရက်ကို မှတ်ထားပါ",
    days: "ရက်",
    hours: "နာရီ",
    minutes: "မိနစ်",
    seconds: "စက္ကန့်",
    scrollToExplore: "ဆက်လက်လေ့လာရန်",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;
export function t(language: Language, key: TranslationKey): string {
  return translations[language][key] ?? translations.en[key];
}
