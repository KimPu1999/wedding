"use client";

import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { useInvitation } from "@/contexts/InvitationContext";
import { invitationConfig } from "@/config/invitation.config";
import { getGuestName } from "@/lib/guest-name";
import { useInvitationSession } from "@/hooks/useInvitationSession";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useEffect, useRef, useState } from "react";
import { FloralCorners } from "@/components/decorations/Ornaments";
import { HeartOpeningAnimation } from "@/components/invitation/HeartOpeningAnimation";
import { LanguageSwitcher, AppearanceSwitcher } from "@/components/ui/Controls";

export function HeartWelcomeScreen({ onComplete }: { onComplete: () => void }) {
  const { language, t } = useInvitation();
  const wedding = data as WeddingConfig;
  const { show, markSeen, replay } = useInvitationSession();
  const reduced = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const timer = useRef<number | null>(null);
  useBodyScrollLock(show);

  const guestName =
    typeof window === "undefined"
      ? null
      : getGuestName(
          window.location.search,
          invitationConfig.guest.queryParameter,
          invitationConfig.guest.maxNameLength,
        );

  const finish = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setOpening(false);
    markSeen();
    onComplete();
  };

  const open = () => {
    if (opening) return;
    if (reduced || !invitationConfig.animation.enabled) {
      finish();
      return;
    }
    setOpening(true);
    timer.current = window.setTimeout(finish, 1050);
  };

  useEffect(() => {
    if (show) document.documentElement.dataset.invitationOpening = "true";
    else delete document.documentElement.dataset.invitationOpening;
    const handleReplay = () => {
      if (timer.current) window.clearTimeout(timer.current);
      setOpening(false);
      replay();
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("everafter:replay", handleReplay);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
      window.removeEventListener("everafter:replay", handleReplay);
      delete document.documentElement.dataset.invitationOpening;
    };
  }, [replay, show]);

  if (!show) return null;
  return (
    <div
      className={`heart-welcome-screen ${opening ? "is-opening" : ""} ${reduced ? "is-reduced-motion" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="heart-welcome-title"
    >
      <FloralCorners />
      <div className="heart-welcome-screen__petals" aria-hidden="true" />
      <div className="heart-welcome-screen__content">
        <p className="opening-brand">EVERAFTER</p>
        <p className="eyebrow">{t("welcome")}</p>
        <h1 id="heart-welcome-title">
          {wedding.couple.groom.name[language]} <em>&amp;</em> {wedding.couple.bride.name[language]}
        </h1>
        <p className="heart-welcome-screen__message">
          {guestName ? `${t("dearGuest")} ${guestName}` : t("invitationWelcome")}
        </p>
        <HeartOpeningAnimation
          initials={wedding.couple.initials}
          opening={opening}
          reducedMotion={reduced}
          onOpen={open}
        />
        <p className="heart-welcome-screen__prompt" aria-live="polite">
          {opening ? t("openingInvitation") : t("openWithLove")}
        </p>
        <p className="opening-date">{wedding.wedding.date}</p>
      </div>
      <div className="heart-welcome-screen__actions">
        {invitationConfig.navigation.allowSkip && (
          <button type="button" className="opening-skip" onClick={finish}>
            {t("skipIntroduction")}
          </button>
        )}
        {invitationConfig.welcome.showLanguageSwitcher && (
          <div className="opening-controls">
            <LanguageSwitcher />
            {invitationConfig.welcome.showAppearanceSwitcher && <AppearanceSwitcher />}
          </div>
        )}
      </div>
    </div>
  );
}
