"use client";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { useInvitation } from "@/contexts/InvitationContext";
import { invitationConfig } from "@/config/invitation.config";
import { getGuestName } from "@/lib/guest-name";
import { transitionInvitation } from "@/lib/invitation";
import type { InvitationState } from "@/types/invitation";
import { useInvitationSession } from "@/hooks/useInvitationSession";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { Monogram, FloralCorners, Divider } from "@/components/decorations/Ornaments";
import { EnvelopeLiner, EnvelopeWaxSeal } from "@/components/invitation/EnvelopeWaxSeal";
import { InvitationCard } from "@/components/invitation/InvitationCard";
import { LanguageSwitcher, AppearanceSwitcher } from "@/components/ui/Controls";

export function InvitationOpening({ onComplete }: { onComplete: () => void }) {
  const { language, t } = useInvitation();
  const wedding = data as WeddingConfig;
  const { show, markSeen, replay } = useInvitationSession();
  useBodyScrollLock(show);
  const reduced = useReducedMotion();
  const [state, setState] = useState<InvitationState>("closed");
  const timers = useRef<number[]>([]);
  const guestName =
    typeof window === "undefined"
      ? null
      : getGuestName(
          window.location.search,
          invitationConfig.guest.queryParameter,
          invitationConfig.guest.maxNameLength,
        );
  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };
  const finish = () => {
    clearTimers();
    setState("completed");
    markSeen();
    onComplete();
  };
  const skip = () => finish();
  const open = () => {
    if (state !== "closed") return;
    if (reduced || !invitationConfig.animation.enabled) {
      setState("card-revealed");
      return;
    }
    setState(transitionInvitation("closed", "OPEN"));
    timers.current.push(
      window.setTimeout(() => setState("opening-flap"), invitationConfig.animation.sealDuration),
    );
    timers.current.push(
      window.setTimeout(
        () => setState("revealing-card"),
        invitationConfig.animation.sealDuration + invitationConfig.animation.flapDuration,
      ),
    );
    timers.current.push(
      window.setTimeout(
        () => setState("card-revealed"),
        invitationConfig.animation.sealDuration +
          invitationConfig.animation.flapDuration +
          invitationConfig.animation.cardDuration,
      ),
    );
  };
  const continueToWedding = () => {
    if (state !== "card-revealed") return;
    setState("transitioning");
    timers.current.push(
      window.setTimeout(finish, reduced ? 0 : invitationConfig.animation.transitionDuration),
    );
  };
  useEffect(() => {
    const handleReplay = () => {
      clearTimers();
      setState("closed");
      replay();
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("everafter:replay", handleReplay);
    return () => {
      clearTimers();
      window.removeEventListener("everafter:replay", handleReplay);
    };
  }, [replay]);
  if (!show || state === "completed") return null;
  const isOpening = state !== "closed";
  return (
    <div
      className={`invitation-opening invitation-opening--${state} ${reduced ? "is-reduced-motion" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-title"
    >
      <FloralCorners />
      <div className="invitation-opening__welcome">
        {invitationConfig.welcome.showBrand && <p className="opening-brand">EVERAFTER</p>}
        {invitationConfig.welcome.showMonogram && <Monogram initials={wedding.couple.initials} />}
        <p className="eyebrow">{t("welcome")}</p>
        <h1 id="opening-title">
          {wedding.couple.groom.name[language]} <em>&amp;</em> {wedding.couple.bride.name[language]}
        </h1>
        <p className="opening-message">
          {guestName ? `${t("dearGuest")} ${guestName}` : t("invitationWelcome")}
        </p>
        {invitationConfig.welcome.showWeddingDate && (
          <p className="opening-date">{wedding.wedding.date}</p>
        )}
        <Divider />
      </div>
      <div className="envelope-stage">
        {state === "card-revealed" || state === "transitioning" ? (
          <InvitationCard guestName={guestName} onContinue={continueToWedding} />
        ) : (
          <div className={`envelope envelope--${invitationConfig.envelope.style}`}>
            <div className="envelope__back" />
            <EnvelopeLiner />
            <div className="envelope__card-tease" />
            <div className="envelope__front" />
            <div className="envelope__flap" />
            {invitationConfig.waxSeal.enabled && (
              <EnvelopeWaxSeal
                initials={wedding.couple.initials}
                onOpen={open}
                disabled={isOpening}
              />
            )}
          </div>
        )}
      </div>
      <div className="invitation-opening__actions">
        {state === "closed" ? (
          <button className="button button--dark opening-open" onClick={open}>
            {t("openInvitation")} <ArrowDown size={16} />
          </button>
        ) : (
          <p className="opening-status" aria-live="polite">
            {state === "card-revealed" ? t("continueWedding") : t("openingInvitation")}
          </p>
        )}
        {invitationConfig.navigation.allowSkip && (
          <button className="opening-skip" onClick={skip}>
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
