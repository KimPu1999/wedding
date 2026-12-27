"use client";
import Image from "next/image";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { useInvitation } from "@/contexts/InvitationContext";
import { homepageConfig } from "@/config/homepage.config";
import { invitationConfig } from "@/config/invitation.config";
import { getGuestName } from "@/lib/guest-name";
import { Monogram, Divider } from "@/components/decorations/Ornaments";
import { WeddingDateDisplay } from "@/components/wedding/WeddingDateDisplay";
import { ArrowDown } from "lucide-react";

export function WeddingHero() {
  const { language, t } = useInvitation();
  const wedding = data as WeddingConfig;
  const guestName =
    typeof window === "undefined"
      ? null
      : getGuestName(
          window.location.search,
          invitationConfig.guest.queryParameter,
          invitationConfig.guest.maxNameLength,
        );
  const mediaSrc = homepageConfig.hero.media.image.desktopSrc;
  return (
    <section
      id="top"
      className={`cinematic-hero cinematic-hero--${homepageConfig.hero.variant}`}
      aria-labelledby="hero-title"
    >
      <div className="cinematic-hero__media" aria-hidden="true">
        {mediaSrc ? (
          <Image src={mediaSrc} alt="" width={1920} height={1080} priority sizes="100vw" />
        ) : (
          <div className="cinematic-hero__placeholder">
            <span>
              {wedding.couple.groom.initial} <i>&amp;</i> {wedding.couple.bride.initial}
            </span>
          </div>
        )}
      </div>
      <div className="cinematic-hero__overlay" aria-hidden="true" />
      <div className="cinematic-hero__content">
        {homepageConfig.hero.showMonogram && <Monogram initials={wedding.couple.initials} />}
        {homepageConfig.hero.showEyebrow && (
          <p className="eyebrow">{language === "my" ? "မင်္ဂလာမောင်နှံ" : "THE WEDDING OF"}</p>
        )}
        {homepageConfig.hero.showCoupleNames && (
          <h1 id="hero-title">
            {wedding.couple.groom.name[language]} <em>&amp;</em>{" "}
            {wedding.couple.bride.name[language]}
          </h1>
        )}
        <Divider />
        <p className="cinematic-hero__tagline">{wedding.site.tagline}</p>
        {guestName && homepageConfig.hero.showGuestWelcome && (
          <p className="cinematic-hero__guest">
            {t("dearGuest")} {guestName}
          </p>
        )}
        {homepageConfig.hero.showInvitationMessage && (
          <p className="cinematic-hero__message">{wedding.invitation.message[language]}</p>
        )}
        {homepageConfig.hero.showWeddingDate && (
          <WeddingDateDisplay
            date={wedding.wedding.date}
            language={language}
            time={homepageConfig.hero.showWeddingTime ? wedding.wedding.time : undefined}
          />
        )}
        <a className="button button--dark cinematic-hero__action" href="#invitation">
          {t("viewInvitation")} <ArrowDown size={16} />
        </a>
      </div>
      {homepageConfig.hero.showScrollIndicator && (
        <a className="hero-scroll-indicator" href="#invitation" aria-label={t("scrollToExplore")}>
          <span />
          {t("scrollToExplore")}
        </a>
      )}
    </section>
  );
}
