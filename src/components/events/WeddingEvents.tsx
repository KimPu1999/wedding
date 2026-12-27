"use client";

import { Monogram } from "@/components/decorations/Ornaments";
import { EventCard } from "@/components/events/EventCard";
import { getEnabledEvents, weddingEvents, weddingEventsConfig } from "@/config/events.config";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { useInvitation } from "@/contexts/InvitationContext";

const wedding = data as WeddingConfig;

export function WeddingEvents() {
  const { language, t } = useInvitation();
  const events = getEnabledEvents(weddingEvents);
  if (!weddingEventsConfig.enabled || events.length === 0) return null;
  return (
    <section
      id="events"
      className={`wedding-events section-pad wedding-events--${weddingEventsConfig.layout}`}
      aria-labelledby="events-heading"
    >
      <div className="event-introduction">
        <p className="eyebrow">{t("weddingEvents")}</p>
        <Monogram initials={wedding.couple.initials} />
        <h2 id="events-heading">
          {language === "my" ? "ကျွန်ုပ်တို့နှင့်အတူ မင်္ဂလာပွဲကို ဆင်နွှဲကြပါစို့။" : "Celebrate With Us."}
        </h2>
        <p>{wedding.invitation.message[language]}</p>
      </div>
      <div className="event-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} wedding={wedding} />
        ))}
      </div>
    </section>
  );
}
