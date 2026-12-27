"use client";

import { useInvitation } from "@/contexts/InvitationContext";
import { familyConfig, familyProfiles, hasFamilyContent } from "@/config/family.config";

export function FamilySection() {
  const { language } = useInvitation();
  if (!familyConfig.enabled || !hasFamilyContent(familyProfiles)) return null;
  const profiles = familyProfiles.filter((family) => family.enabled);
  return (
    <section id="family" className="family section-pad">
      <div className="section-heading section-heading--center">
        <p className="eyebrow">
          06 &nbsp; / &nbsp; {language === "my" ? "မိသားစုများ" : "Meet Our Families"}
        </p>
        <h2>{language === "my" ? "မိသားစုများ၏ မေတ္တာနှင့် မင်္ဂလာ" : "With the love of our families."}</h2>
      </div>
      <div className="family-grid">
        {profiles.map((family) => {
          const members = family.members.filter(
            (member) => member.enabled !== false && Boolean(member.name[language]),
          );
          return (
            <article className="family-card" key={family.id}>
              <p className="eyebrow">
                {family.partnerId === "groom"
                  ? language === "my"
                    ? "သတို့သား၏ မိသားစု"
                    : "The Groom's Family"
                  : language === "my"
                    ? "သတို့သမီး၏ မိသားစု"
                    : "The Bride's Family"}
              </p>
              {family.familyName?.[language] && <h3>{family.familyName[language]}</h3>}
              {family.introduction?.[language] && <p>{family.introduction[language]}</p>}
              {members.length > 0 && (
                <ul>
                  {members.map((member) => (
                    <li key={member.id}>
                      {member.honorific?.[language] ? `${member.honorific[language]} ` : ""}
                      {member.name[language]}
                    </li>
                  ))}
                </ul>
              )}
              {familyConfig.showBlessings && family.blessing?.[language] && (
                <blockquote>“{family.blessing[language]}”</blockquote>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
