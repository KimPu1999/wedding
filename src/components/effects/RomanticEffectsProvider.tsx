"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  animationPreferencesStorageKey,
  getDefaultPreferences,
  readAnimationPreferences,
} from "@/config/effects.config";
import type { AnimationPreferences } from "@/types/effects";

type EffectsContextValue = AnimationPreferences & {
  reducedMotion: boolean;
  pageVisible: boolean;
  setEnabled: (enabled: boolean) => void;
  reset: () => void;
  celebrate: () => void;
  celebrationId: number;
};
const EffectsContext = createContext<EffectsContextValue | null>(null);

export function RomanticEffectsProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const [preferences, setPreferences] = useState<AnimationPreferences>(getDefaultPreferences());
  const [pageVisible, setPageVisible] = useState(true);
  const [celebrationId, setCelebrationId] = useState(0);
  useEffect(() => {
    try {
      setPreferences((current) => ({
        ...current,
        ...readAnimationPreferences(localStorage.getItem(animationPreferencesStorageKey)),
      }));
    } catch {
      /* local storage can be unavailable */
    }
    const update = () => setPageVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(animationPreferencesStorageKey, JSON.stringify(preferences));
    } catch {
      /* preference persistence is optional */
    }
  }, [preferences]);
  const setEnabled = useCallback(
    (enabled: boolean) => setPreferences((current) => ({ ...current, enabled })),
    [],
  );
  const reset = useCallback(() => setPreferences(getDefaultPreferences()), []);
  const celebrate = useCallback(() => setCelebrationId((current) => current + 1), []);
  const value = useMemo(
    () => ({
      ...preferences,
      reducedMotion,
      pageVisible,
      setEnabled,
      reset,
      celebrate,
      celebrationId,
    }),
    [preferences, reducedMotion, pageVisible, setEnabled, reset, celebrate, celebrationId],
  );
  return <EffectsContext.Provider value={value}>{children}</EffectsContext.Provider>;
}
export function useRomanticEffects() {
  const value = useContext(EffectsContext);
  if (!value) throw new Error("useRomanticEffects must be used inside RomanticEffectsProvider");
  return value;
}
