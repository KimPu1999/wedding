"use client";

import { Copy, Link2 } from "lucide-react";
import { useState } from "react";
import { useInvitation } from "@/contexts/InvitationContext";
import { createGuestInvitationUrl, parseGuestNames } from "@/lib/guest-invitation";

export function GuestInvitationTools() {
  const { t } = useInvitation();
  const [names, setNames] = useState("");
  const [links, setLinks] = useState<string[]>([]);
  const generate = () => {
    if (typeof window === "undefined") return;
    setLinks(
      parseGuestNames(names).map((name) =>
        createGuestInvitationUrl(window.location.origin + window.location.pathname, name),
      ),
    );
  };
  return (
    <details className="invitation-tools">
      <summary>
        <Link2 size={15} aria-hidden="true" />
        {t("invitationTools")}
      </summary>
      <p>{t("invitationToolsHint")}</p>
      <textarea
        className="wedding-input wedding-textarea"
        value={names}
        onChange={(event) => setNames(event.target.value)}
        placeholder={t("guestNamesPlaceholder")}
        aria-label={t("guestNamesPlaceholder")}
      />
      <button className="button button--dark" type="button" onClick={generate}>
        {t("generateLinks")}
      </button>
      {links.length > 0 && (
        <div className="invitation-tools__links">
          {links.map((link) => (
            <button type="button" key={link} onClick={() => navigator.clipboard?.writeText(link)}>
              <Copy size={13} aria-hidden="true" />
              {link}
            </button>
          ))}
        </div>
      )}
    </details>
  );
}
