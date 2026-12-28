"use client";
import { HeartWelcomeScreen } from "@/components/invitation/HeartWelcomeScreen";

export function InvitationOpening({ onComplete }: { onComplete: () => void }) {
  return <HeartWelcomeScreen onComplete={onComplete} />;
}
