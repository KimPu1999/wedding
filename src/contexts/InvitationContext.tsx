"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Appearance, Language } from "@/types/wedding";
import type { ThemeId } from "@/types/design-system";
import { weddingDesignConfig } from "@/config/design.config";
import {
  resolveAppearance,
  resolveTheme,
  THEME_STORAGE_KEY,
  APPEARANCE_STORAGE_KEY,
} from "@/lib/theme";
import { t as translate, type TranslationKey } from "@/data/translations";

type ContextValue = {
  language: Language;
  setLanguage: (value: Language) => void;
  appearance: Appearance;
  setAppearance: (value: Appearance) => void;
  theme: ThemeId;
  setTheme: (value: ThemeId) => void;
  resetTheme: () => void;
  t: (key: TranslationKey) => string;
};
const Context = createContext<ContextValue | null>(null);

export function InvitationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("my");
  const [appearance, setAppearance] = useState<Appearance>(weddingDesignConfig.defaultAppearance);
  const [theme, setTheme] = useState<ThemeId>(weddingDesignConfig.defaultTheme);
  useEffect(() => {
    const savedLanguage = localStorage.getItem("everafter-language");
    const savedAppearance = localStorage.getItem(APPEARANCE_STORAGE_KEY);
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedLanguage === "en" || savedLanguage === "my") setLanguage(savedLanguage);
    setAppearance(resolveAppearance(savedAppearance));
    setTheme(resolveTheme(savedTheme));
  }, []);
  useEffect(() => {
    document.documentElement.lang = language === "my" ? "my" : "en";
    document.documentElement.dataset.appearance = appearance;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("everafter-language", language);
    localStorage.setItem(APPEARANCE_STORAGE_KEY, appearance);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [language, appearance, theme]);
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      appearance,
      setAppearance,
      theme,
      setTheme,
      resetTheme: () => setTheme(weddingDesignConfig.defaultTheme),
      t: (key: TranslationKey) => translate(language, key),
    }),
    [language, appearance, theme],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useInvitation() {
  const value = useContext(Context);
  if (!value) throw new Error("useInvitation must be used inside InvitationProvider");
  return value;
}
