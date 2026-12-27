import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import type { Language } from "@/types/wedding";
import { Monogram, Divider } from "@/components/decorations/Ornaments";
import { useInvitation } from "@/contexts/InvitationContext";
import { invitationConfig } from "@/config/invitation.config";
import { useEffect, useRef } from "react";
function dateText(date: string, language: Language) {
  return new Intl.DateTimeFormat(language === "my" ? "my-MM" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}
export function InvitationCard({
  guestName,
  onContinue,
}: {
  guestName: string | null;
  onContinue: () => void;
}) {
  const { language, t } = useInvitation();
  const wedding = data as WeddingConfig;
  const continueRef = useRef<HTMLButtonElement>(null);
  useEffect(() => continueRef.current?.focus(), []);
  const couple = `${wedding.couple.groom.name[language]} & ${wedding.couple.bride.name[language]}`;
  return (
    <article className="invitation-card" aria-labelledby="invitation-card-title">
      <div className="invitation-card__frame">
        <div className="invitation-card__ornament" aria-hidden="true">
          ❦
        </div>
        {invitationConfig.card.showMonogram && <Monogram initials={wedding.couple.initials} />}
        <p className="eyebrow">
          {guestName ? `${t("dearGuest")} ${guestName}` : t("invitationWelcome")}
        </p>
        <h2 id="invitation-card-title">{couple}</h2>
        <Divider />
        <p className="invitation-card__message">{wedding.invitation.message[language]}</p>
        {invitationConfig.card.showWeddingDate && (
          <p className="invitation-card__date">{dateText(wedding.wedding.date, language)}</p>
        )}
        {invitationConfig.card.showWeddingTime && (
          <p className="invitation-card__time">10:00 AM · {t("ceremony")}</p>
        )}
        {invitationConfig.card.showVenue && (
          <p className="invitation-card__venue">
            {wedding.wedding.venue[language]}
            <br />
            <small>{wedding.wedding.address[language]}</small>
          </p>
        )}
        {invitationConfig.card.showQuote && (
          <blockquote>“{wedding.invitation.quote[language]}”</blockquote>
        )}
        <p className="invitation-card__signature">
          With love,
          <br />
          <span>{couple}</span>
        </p>
        <button ref={continueRef} className="invitation-card__continue" onClick={onContinue}>
          {t("continueWedding")}
        </button>
        <small className="invitation-card__hash">{wedding.invitation.hashtag}</small>
      </div>
    </article>
  );
}
