"use client";

import { useInvitation } from "@/contexts/InvitationContext";
import { getEventStatus, resolveEventStart } from "@/lib/events";
import type { WeddingConfig } from "@/types/wedding";
import type { WeddingEvent } from "@/types/events";
import { WeddingDateDisplay } from "@/components/wedding/WeddingDateDisplay";

export function EventCard({ event, wedding }: { event: WeddingEvent; wedding: WeddingConfig }) {
  const { language, t } = useInvitation();
  const start = resolveEventStart(event, wedding);
  const status = getEventStatus(event, wedding);
  return (
    <article className="event-card">
      <p className="eyebrow">
        {event.category === "ceremony" ? t("weddingCeremony") : t("weddingEvents")}
      </p>
      <h3>{event.title[language]}</h3>
      {Number.isFinite(start) && (
        <WeddingDateDisplay
          date={new Date(start).toISOString().slice(0, 10)}
          language={language}
          time={new Intl.DateTimeFormat(language === "my" ? "my-MM" : "en-US", {
            timeZone: wedding.wedding.timezone,
            hour: "numeric",
            minute: "2-digit",
          }).format(new Date(start))}
        />
      )}
      <p>{event.description?.[language]}</p>
      <div className="event-card__venue">
        <span>{t("weddingVenue")}</span>
        <strong>{wedding.wedding.venue[language]}</strong>
        <small>{wedding.wedding.address[language]}</small>
      </div>
      {status === "tentative" && <small className="event-card__status">{t("tentative")}</small>}
    </article>
  );
}
