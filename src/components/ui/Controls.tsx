"use client";
import { ArrowUp, Moon, Sun, Monitor, Languages } from "lucide-react";
import { useInvitation } from "@/contexts/InvitationContext";
export function LanguageSwitcher() {
  const { language, setLanguage, t } = useInvitation();
  return (
    <button
      className="control-button"
      onClick={() => setLanguage(language === "en" ? "my" : "en")}
      aria-label={t("changeLanguage")}
    >
      <Languages size={15} />
      <span>{language === "en" ? "MM" : "EN"}</span>
    </button>
  );
}
export function AppearanceSwitcher() {
  const { appearance, setAppearance, t } = useInvitation();
  const next = appearance === "light" ? "dark" : appearance === "dark" ? "system" : "light";
  const Icon = appearance === "light" ? Sun : appearance === "dark" ? Moon : Monitor;
  return (
    <button
      className="control-button"
      onClick={() => setAppearance(next)}
      aria-label={t("switchAppearance")}
    >
      <Icon size={15} />
      <span>{appearance}</span>
    </button>
  );
}
export function BackToTop() {
  return (
    <button
      className="back-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <ArrowUp size={17} />
    </button>
  );
}
