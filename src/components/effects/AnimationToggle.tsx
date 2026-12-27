"use client";

import { Pause, Play } from "lucide-react";
import { useInvitation } from "@/contexts/InvitationContext";
import { useRomanticEffects } from "@/components/effects/RomanticEffectsProvider";

export function AnimationToggle() {
  const { t } = useInvitation();
  const { enabled, reducedMotion, setEnabled } = useRomanticEffects();
  return (
    <button
      className="animation-toggle"
      type="button"
      onClick={() => setEnabled(!enabled)}
      aria-pressed={enabled}
      aria-label={enabled ? t("pauseEffects") : t("enableAnimations")}
    >
      {enabled ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
      <span>
        {reducedMotion ? t("reducedMotion") : enabled ? t("pauseEffects") : t("enableAnimations")}
      </span>
    </button>
  );
}
