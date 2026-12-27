"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Appearance, Language } from "@/types/wedding";
import { t as translate, type TranslationKey } from "@/data/translations";

type ContextValue = {
  language: Language;
  setLanguage: (value: Language) => void;
  appearance: Appearance;
  setAppearance: (value: Appearance) => void;
  t: (key: TranslationKey) => string;
};
const Context = createContext<ContextValue | null>(null);

export function InvitationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("my");
  const [appearance, setAppearance] = useState<Appearance>("light");
  useEffect(() => {
    const savedLanguage = localStorage.getItem("everafter-language");
    const savedAppearance = localStorage.getItem("everafter-appearance");
    if (savedLanguage === "en" || savedLanguage === "my") setLanguage(savedLanguage);
    if (savedAppearance === "light" || savedAppearance === "dark" || savedAppearance === "system")
      setAppearance(savedAppearance);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language === "my" ? "my" : "en";
    document.documentElement.dataset.appearance = appearance;
    localStorage.setItem("everafter-language", language);
    localStorage.setItem("everafter-appearance", appearance);
  }, [language, appearance]);
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      appearance,
      setAppearance,
      t: (key: TranslationKey) => translate(language, key),
    }),
    [language, appearance],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useInvitation() {
  const value = useContext(Context);
  if (!value) throw new Error("useInvitation must be used inside InvitationProvider");
  return value;
}
