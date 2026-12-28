"use client";

import { CoupleMonogram } from "@/components/logo/CoupleMonogram";
import { LogoWordmark } from "@/components/logo/LogoWordmark";
import type { WeddingLogoVariant } from "@/config/logo.config";

type WeddingLogoProps = {
  initials: string;
  variant?: WeddingLogoVariant;
  showWordmark?: boolean;
  label?: string;
  className?: string;
};

export function WeddingLogo({
  initials,
  variant = "primary",
  showWordmark = false,
  label = `EVERAFTER wedding monogram ${initials}`,
  className = "",
}: WeddingLogoProps) {
  const markVariant = variant === "horizontal" ? "primary" : variant;
  return (
    <span className={`wedding-logo wedding-logo--${variant} ${className}`} aria-label={label} role="img">
      <CoupleMonogram initials={initials} variant={markVariant} title={label} />
      {showWordmark && <LogoWordmark />}
    </span>
  );
}
