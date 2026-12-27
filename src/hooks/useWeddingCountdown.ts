"use client";

import { useEffect, useState } from "react";
import { calculateCountdown, getWeddingStatus, parseWeddingTimestamp } from "@/lib/countdown";
import type { CountdownValue, WeddingStatus } from "@/types/countdown";

export function useWeddingCountdown(target: string, timeZone: string, interval = 1000) {
  const targetTimestamp = parseWeddingTimestamp(target);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (targetTimestamp === null) return;
    let timer: number | undefined;
    const tick = () => setNow(Date.now());
    const start = () => {
      window.clearInterval(timer);
      timer = window.setInterval(tick, Math.max(250, interval));
      tick();
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") start();
      else window.clearInterval(timer);
    };
    start();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", tick);
    };
  }, [interval, targetTimestamp]);
  const value: CountdownValue | null =
    targetTimestamp === null ? null : calculateCountdown(targetTimestamp, now);
  const status: WeddingStatus = getWeddingStatus(targetTimestamp, now, timeZone);
  return { value, status };
}
