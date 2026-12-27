"use client";

import { Check, Clipboard, ExternalLink, MapPin } from "lucide-react";
import venueData from "@/data/venue-guide.json";
import { useInvitation } from "@/contexts/InvitationContext";
import { getMapSearchUrl, getOpenStreetMapUrl } from "@/lib/venue-guide";
import { useState } from "react";

export function VenueGuideSection() {
  const { language, t } = useInvitation();
  const [copied, setCopied] = useState(false);
  const venue = venueData.venues[0];
  if (!venue) return null;
  const address = venue.address[language];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section id="venue" className="venue-guide section-pad" aria-labelledby="venue-heading">
      <div className="section-heading section-heading--center">
        <p className="eyebrow">{t("venueGuide")}</p>
        <h2 id="venue-heading">{venue.name[language]}</h2>
        <p>{venue.description[language]}</p>
      </div>
      <div className="venue-guide__card">
        <div className="venue-guide__address">
          <MapPin size={18} aria-hidden="true" />
          <div>
            <span>{t("venueAddress")}</span>
            <strong>{address}</strong>
          </div>
        </div>
        <div className="venue-guide__actions">
          <a
            className="button button--dark"
            href={venue.mapsUrl || getMapSearchUrl(address)}
            target="_blank"
            rel="noreferrer"
          >
            {t("getDirections")} <ExternalLink size={14} aria-hidden="true" />
          </a>
          <button className="button button--outline" type="button" onClick={copy}>
            {copied ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Clipboard size={14} aria-hidden="true" />
            )}
            {copied ? t("addressCopied") : t("copyAddress")}
          </button>
        </div>
        <div className="venue-guide__map-links">
          <a href={getOpenStreetMapUrl(address)} target="_blank" rel="noreferrer">
            {t("openStreetMap")}
          </a>
          <span>{venue.transport[language]}</span>
        </div>
      </div>
      <div className="venue-guide__details">
        <article>
          <h3>{t("arrivalInformation")}</h3>
          <p>{venue.arrival[language]}</p>
        </article>
        <article>
          <h3>{t("parkingInformation")}</h3>
          <p>{venue.parking[language]}</p>
        </article>
        <article>
          <h3>{t("accessibilityInformation")}</h3>
          <p>{venue.accessibility[language]}</p>
        </article>
      </div>
      <div className="travel-checklist">
        <h3>{t("travelChecklist")}</h3>
        <ul>
          {[t("confirmRoute"), t("arriveEarly"), t("bringInvitation")].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="venue-faq">
        <h3>{t("venueFaq")}</h3>
        {venueData.faq.map((faq) => (
          <details key={faq.question.en}>
            <summary>{faq.question[language]}</summary>
            <p>{faq.answer[language]}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
