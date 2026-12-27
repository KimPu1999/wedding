"use client";

import { useInvitation } from "@/contexts/InvitationContext";
import { countdownConfig } from "@/config/countdown.config";
import { useWeddingCountdown } from "@/hooks/useWeddingCountdown";
import { formatNumber } from "@/lib/countdown";
import type { CountdownValue } from "@/types/countdown";

export function Countdown({ target, timeZone }: { target: string; timeZone: string }) {
  const { language, t } = useInvitation();
  const { value, status } = useWeddingCountdown(target, timeZone, countdownConfig.updateInterval);
  if (!value) return <p className="countdown-fallback">{t("countdownUnavailable")}</p>;
  if (status === "celebrating")
    return (
      <div className="countdown-status" role="status">
        <strong>{t("weddingDay")}</strong>
        <span>{t("ourBeautifulDay")}</span>
      </div>
    );
  if (status === "completed")
    return (
      <div className="countdown-status" role="status">
        <strong>{t("happilyEverAfter")}</strong>
        <span>{t("postWeddingMessage")}</span>
      </div>
    );
  return <CountdownDisplay value={value} language={language} t={t} />;
}

function CountdownDisplay({
  value,
  language,
  t,
}: {
  value: CountdownValue;
  language: "en" | "my";
  t: (key: never) => string;
}) {
  const units = [
    [value.days, t("days" as never)],
    [value.hours, t("hours" as never)],
    [value.minutes, t("minutes" as never)],
    [value.seconds, t("seconds" as never)],
  ] as const;
  return (
    <div
      className={`countdown countdown--${countdownConfig.variant}`}
      aria-label={`${t("weddingCountdown" as never)}: ${value.days} ${t("days" as never)}, ${value.hours} ${t("hours" as never)}, ${value.minutes} ${t("minutes" as never)}, ${value.seconds} ${t("seconds" as never)}`}
    >
      {units.map(([number, label], index) => (
        <div className="countdown-unit" key={label}>
          <strong>{formatNumber(number, countdownConfig.numeralSystem, language)}</strong>
          <span>{label}</span>
          {index < units.length - 1 && <b aria-hidden="true">:</b>}
        </div>
      ))}
    </div>
  );
}
