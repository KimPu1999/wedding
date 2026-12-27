"use client";

import { Heart, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useInvitation } from "@/contexts/InvitationContext";
import { rsvpConfig } from "@/config/rsvp.config";
import { formatRsvp, validateRsvp } from "@/lib/rsvp";
import type { RsvpResponse } from "@/types/rsvp";
import { shareInvitation } from "@/lib/sharing";

const initial: RsvpResponse = {
  guestName: "",
  status: "attending",
  guestCount: 1,
  plusOne: false,
  mealPreference: "",
  note: "",
  savedAt: "",
};
export function RsvpSection() {
  const { t } = useInvitation();
  const [response, setResponse] = useState<RsvpResponse>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(rsvpConfig.localStorageKey);
      if (saved) setResponse({ ...initial, ...JSON.parse(saved) });
    } catch {
      /* optional local draft */
    }
  }, []);
  const update = <K extends keyof RsvpResponse>(key: K, value: RsvpResponse[K]) => {
    const next = { ...response, [key]: value };
    setResponse(next);
    try {
      localStorage.setItem(rsvpConfig.localStorageKey, JSON.stringify(next));
    } catch {
      /* optional local draft */
    }
  };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (validateRsvp(response).length) {
      setError(true);
      return;
    }
    const next = { ...response, savedAt: new Date().toISOString() };
    setResponse(next);
    setSubmitted(true);
    setError(false);
    try {
      localStorage.setItem(rsvpConfig.localStorageKey, JSON.stringify(next));
    } catch {
      /* optional local draft */
    }
  };
  if (!rsvpConfig.enabled) return null;
  return (
    <section id="rsvp" className="rsvp-section section-pad" aria-labelledby="rsvp-heading">
      <div className="section-heading section-heading--center">
        <p className="eyebrow">{t("rsvp")}</p>
        <h2 id="rsvp-heading">{submitted ? t("rsvpThankYou") : t("rsvpHeading")}</h2>
        <p>{submitted ? t("rsvpSavedLocally") : t("rsvpIntro")}</p>
      </div>
      {submitted ? (
        <div className="rsvp-success">
          <Heart size={22} aria-hidden="true" />
          <p>{formatRsvp(response)}</p>
          <div>
            <button
              className="button button--outline"
              type="button"
              onClick={() => setSubmitted(false)}
            >
              {t("editResponse")}
            </button>
            <button
              className="button button--dark"
              type="button"
              onClick={() => shareInvitation(t("rsvp"), formatRsvp(response))}
            >
              <Share2 size={14} aria-hidden="true" />
              {t("shareResponse")}
            </button>
          </div>
        </div>
      ) : (
        <form className="rsvp-form" onSubmit={submit} noValidate>
          <label>
            {t("guestNameLabel")}
            <input
              className="wedding-input"
              value={response.guestName}
              onChange={(event) => update("guestName", event.target.value)}
              required
            />
          </label>
          <fieldset>
            <legend>{t("attendanceQuestion")}</legend>
            <div className="rsvp-options">
              {(
                [
                  ["attending", t("attending")],
                  ["declined", t("declined")],
                  ["undecided", t("undecided")],
                ] as const
              ).map(([value, label]) => (
                <label key={value}>
                  <input
                    type="radio"
                    name="status"
                    checked={response.status === value}
                    onChange={() => update("status", value)}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            {t("guestCountLabel")}
            <input
              className="wedding-input"
              type="number"
              min="1"
              max="12"
              value={response.guestCount}
              onChange={(event) => update("guestCount", Number(event.target.value))}
            />
          </label>
          {rsvpConfig.allowPlusOne && (
            <label className="rsvp-check">
              <input
                type="checkbox"
                checked={response.plusOne}
                onChange={(event) => update("plusOne", event.target.checked)}
              />
              {t("plusOne")}
            </label>
          )}
          <label>
            {t("mealPreference")}
            <input
              className="wedding-input"
              value={response.mealPreference}
              onChange={(event) => update("mealPreference", event.target.value)}
            />
          </label>
          <label>
            {t("weddingWish")}
            <textarea
              className="wedding-input wedding-textarea"
              value={response.note}
              onChange={(event) => update("note", event.target.value)}
            />
          </label>
          {error && (
            <p className="wedding-field__error" role="alert">
              {t("rsvpValidation")}
            </p>
          )}
          <button className="button button--dark" type="submit">
            {t("reviewResponse")}
          </button>
        </form>
      )}
    </section>
  );
}
