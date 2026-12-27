"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { useInvitation } from "@/contexts/InvitationContext";
import { WeddingImage } from "@/components/wedding/WeddingImage";
import type { CoupleDisplayConfig, CoupleProfileData, PortraitFrame } from "@/types/couple";

const frameMap: Record<PortraitFrame, "editorial" | "arch" | "oval" | "circle" | "vintage"> = {
  classic: "editorial",
  rounded: "editorial",
  arch: "arch",
  oval: "oval",
  circle: "circle",
  botanical: "arch",
  royal: "oval",
  polaroid: "vintage",
};

export function CoupleProfileCard({
  profile,
  config,
}: {
  profile: CoupleProfileData;
  config: CoupleDisplayConfig;
}) {
  const { language, t } = useInvitation();
  const [expanded, setExpanded] = useState(false);
  const biography = profile.biography?.filter((paragraph) => paragraph[language].trim()) ?? [];
  const visibleBiography =
    config.biography.expandable && !expanded
      ? biography.slice(0, config.biography.previewParagraphs)
      : biography;
  const frame = profile.id === "groom" ? config.portraits.groomFrame : config.portraits.brideFrame;
  const detail = [
    config.profiles.showOccupation && profile.occupation
      ? [language === "my" ? "အလုပ်အကိုင်" : "Occupation", profile.occupation[language]]
      : null,
    config.profiles.showEducation && profile.education
      ? [language === "my" ? "ပညာရေး" : "Education", profile.education[language]]
      : null,
    config.profiles.showHometown && profile.hometown
      ? [language === "my" ? "ဇာတိ" : "Hometown", profile.hometown[language]]
      : null,
  ].filter((item): item is [string, string] => Boolean(item?.[1]));

  return (
    <article className={`profile-card profile-card--${profile.id}`}>
      {config.profiles.showPortrait && (
        <WeddingImage
          src={profile.portrait?.src}
          alt={profile.portrait?.alt[language] ?? `${profile.role[language]} portrait`}
          frame={frameMap[frame]}
        />
      )}
      <p className="eyebrow">{profile.role[language]}</p>
      <h3>{profile.name[language]}</h3>
      {profile.introduction?.[language] && (
        <p className="profile-card__intro">{profile.introduction[language]}</p>
      )}
      {config.profiles.showBiography && visibleBiography.length > 0 && (
        <div className="profile-card__biography">
          {visibleBiography.map((paragraph, index) => (
            <p key={`${profile.id}-bio-${index}`}>{paragraph[language]}</p>
          ))}
          {config.biography.expandable && biography.length > config.biography.previewParagraphs && (
            <button
              type="button"
              className="text-button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
            >
              {expanded ? t("readLess") : t("readMore")}
            </button>
          )}
        </div>
      )}
      {detail.length > 0 && (
        <dl className="profile-details">
          {detail.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {config.profiles.showQuote && profile.quote?.[language] && (
        <blockquote className="profile-card__quote">
          <Quote aria-hidden="true" size={15} /> “{profile.quote[language]}”
        </blockquote>
      )}
    </article>
  );
}
