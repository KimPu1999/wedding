"use client";

import { CoupleMonogram } from "@/components/logo/CoupleMonogram";

export function HeartMonogram({ initials, className = "" }: { initials: string; className?: string }) {
  return <CoupleMonogram initials={initials} variant="heart" className={className} />;
}
