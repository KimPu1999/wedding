"use client";
import { useEffect, useState } from "react";
import { invitationConfig } from "@/config/invitation.config";
import type { InvitationDisplayPolicy } from "@/types/invitation";
const key = `everafter-invitation-v${invitationConfig.version}`;
export function useInvitationSession() {
  const displayPolicy = invitationConfig.displayPolicy as InvitationDisplayPolicy;
  const [show, setShow] = useState(invitationConfig.enabled && displayPolicy !== "disabled");
  useEffect(() => {
    if (displayPolicy === "always") return;
    try {
      if (sessionStorage.getItem(key) === "seen") setShow(false);
    } catch {
      /* storage is optional */
    }
  }, [displayPolicy]);
  const markSeen = () => {
    try {
      sessionStorage.setItem(key, "seen");
    } catch {
      /* storage is optional */
    }
    setShow(false);
  };
  const replay = () => setShow(true);
  return { show, markSeen, replay };
}
