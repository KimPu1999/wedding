"use client";
import { Share2 } from "lucide-react";
import { AppearanceSwitcher, LanguageSwitcher } from "@/components/ui/Controls";
import { useInvitation } from "@/contexts/InvitationContext";
import { shareInvitation } from "@/lib/sharing";
import { useState } from "react";
export function HeaderActions({ showShare = false }: { showShare?: boolean }) {
  const { t } = useInvitation();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const onShare = async () => {
    const result = await shareInvitation("EVERAFTER — A Celebration of Love", t("invitation"));
    setStatus(result === "copied" || result === "shared" ? "copied" : "failed");
    window.setTimeout(() => setStatus("idle"), 2200);
  };
  return (
    <div className="header-actions">
      <LanguageSwitcher />
      <AppearanceSwitcher />
      {showShare && (
        <button className="control-button" onClick={onShare} aria-label={t("shareInvitation")}>
          <Share2 size={15} />
          <span>{status === "copied" ? t("linkCopied") : t("shareInvitation")}</span>
        </button>
      )}
    </div>
  );
}
