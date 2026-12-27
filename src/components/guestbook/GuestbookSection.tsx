"use client";

import { useEffect, useState } from "react";
import entries from "@/data/guestbook.json";
import { useInvitation } from "@/contexts/InvitationContext";
import { rsvpConfig } from "@/config/rsvp.config";
import type { GuestbookEntry } from "@/types/rsvp";

export function GuestbookSection() {
  const { t } = useInvitation();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [localEntries, setLocalEntries] = useState<GuestbookEntry[]>([]);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(rsvpConfig.guestbookStorageKey);
      if (saved) setLocalEntries(JSON.parse(saved));
    } catch {
      /* optional local entries */
    }
  }, []);
  const add = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;
    const entry = {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      name: name.trim().slice(0, 80),
      message: message.trim().slice(0, 500),
      createdAt: new Date().toISOString(),
    };
    const next = [entry, ...localEntries];
    setLocalEntries(next);
    setName("");
    setMessage("");
    try {
      localStorage.setItem(rsvpConfig.guestbookStorageKey, JSON.stringify(next));
    } catch {
      /* optional local entries */
    }
  };
  const staticEntries = entries.entries as GuestbookEntry[];
  return (
    <section
      id="guestbook"
      className="guestbook-section section-pad"
      aria-labelledby="guestbook-heading"
    >
      <div className="section-heading section-heading--center">
        <p className="eyebrow">{t("guestbook")}</p>
        <h2 id="guestbook-heading">{t("guestbookHeading")}</h2>
        <p>{t("guestbookIntro")}</p>
      </div>
      <div className="guestbook-grid">
        {[...localEntries, ...staticEntries].map((entry) => (
          <article className="guestbook-card" key={entry.id}>
            <p>{entry.message}</p>
            <strong>{entry.name}</strong>
            {localEntries.some((item) => item.id === entry.id) && (
              <small>{t("localOnlyEntry")}</small>
            )}
          </article>
        ))}
      </div>
      <form className="guestbook-form" onSubmit={add}>
        <label>
          {t("yourName")}
          <input
            className="wedding-input"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label>
          {t("yourWish")}
          <textarea
            className="wedding-input wedding-textarea"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>
        <button className="button button--dark" type="submit">
          {t("leaveWish")}
        </button>
      </form>
    </section>
  );
}
