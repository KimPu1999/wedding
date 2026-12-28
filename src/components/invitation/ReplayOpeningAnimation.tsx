"use client";

import { RotateCcw } from "lucide-react";
import { useInvitation } from "@/contexts/InvitationContext";

export function ReplayOpeningAnimation() {
  const { t } = useInvitation();
  return (
    <button
      type="button"
      className="footer-replay"
      onClick={() => window.dispatchEvent(new Event("everafter:replay"))}
      aria-label={t("replayInvitation")}
    >
      <RotateCcw size={14} />
      {t("replayInvitation")}
    </button>
  );
}
