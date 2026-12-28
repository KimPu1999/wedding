"use client";

import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { weddingLogoConfig, type WeddingLogoVariant } from "@/config/logo.config";
import { WeddingLogo } from "@/components/logo/WeddingLogo";

export function ThemeAwareLogo({
  variant = weddingLogoConfig.defaultVariant,
  showWordmark = false,
  className = "",
}: {
  variant?: WeddingLogoVariant;
  showWordmark?: boolean;
  className?: string;
}) {
  const wedding = data as WeddingConfig;
  return (
    <WeddingLogo
      initials={wedding.couple.initials}
      variant={variant}
      showWordmark={showWordmark}
      className={className}
    />
  );
}
