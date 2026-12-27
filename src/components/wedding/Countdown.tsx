"use client";
import { useEffect, useState } from "react";
import { useInvitation } from "@/contexts/InvitationContext";
function getRemaining(target: string) {
  const difference = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor(difference / 3600000) % 24,
    minutes: Math.floor(difference / 60000) % 60,
    seconds: Math.floor(difference / 1000) % 60,
  };
}
export function Countdown({ target }: { target: string }) {
  const { t } = useInvitation();
  const [time, setTime] = useState(() => getRemaining(target));
  useEffect(() => {
    const timer = window.setInterval(() => setTime(getRemaining(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);
  return (
    <div className="countdown" aria-label="Countdown to wedding">
      <div>
        <strong>{time.days}</strong>
        <span>{t("days")}</span>
      </div>
      <b>:</b>
      <div>
        <strong>{String(time.hours).padStart(2, "0")}</strong>
        <span>{t("hours")}</span>
      </div>
      <b>:</b>
      <div>
        <strong>{String(time.minutes).padStart(2, "0")}</strong>
        <span>{t("minutes")}</span>
      </div>
      <b>:</b>
      <div>
        <strong>{String(time.seconds).padStart(2, "0")}</strong>
        <span>{t("seconds")}</span>
      </div>
    </div>
  );
}
