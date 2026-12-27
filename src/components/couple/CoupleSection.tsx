"use client";

import { Monogram, RingMark } from "@/components/decorations/Ornaments";
import { useInvitation } from "@/contexts/InvitationContext";
import { coupleConfig, coupleProfiles } from "@/config/couple.config";
import { CoupleProfileCard } from "@/components/couple/CoupleProfileCard";
import type { CoupleProfileData } from "@/types/couple";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";

const wedding = data as WeddingConfig;

export function CoupleSection() {
  const { language, t } = useInvitation();
  if (!coupleConfig.enabled) return null;
  const profiles = [...coupleProfiles].sort((a, b) => {
    const order = coupleConfig.order === "groom-first" ? ["groom", "bride"] : ["bride", "groom"];
    return order.indexOf(a.id) - order.indexOf(b.id);
  }) as CoupleProfileData[];
  return (
    <section id="couple" className={`couple couple--${coupleConfig.layout} section-pad`}>
      <div className="couple-introduction">
        <p className="eyebrow">05 &nbsp; / &nbsp; {t("meetCouple")}</p>
        <Monogram initials={wedding.couple.initials} />
        <h2>{language === "my" ? "မင်္ဂလာမောင်နှံ" : "The Happy Couple"}</h2>
        <p>{language === "my" ? "နှလုံးသားနှစ်ခု၊ ဘဝခရီးတစ်ခု။" : "Two hearts, one beautiful journey."}</p>
        <span className="profile-divider" aria-hidden="true">
          ✦
        </span>
      </div>
      <div className="couple-profile-grid">
        {profiles.map((profile) => (
          <CoupleProfileCard key={profile.id} profile={profile} config={coupleConfig} />
        ))}
      </div>
      <RingMark />
    </section>
  );
}
