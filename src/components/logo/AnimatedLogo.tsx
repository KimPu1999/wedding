"use client";

import type { WeddingLogoVariant } from "@/config/logo.config";
import { ThemeAwareLogo } from "@/components/logo/ThemeAwareLogo";

export function AnimatedLogo({ variant = "primary" }: { variant?: WeddingLogoVariant }) {
  return <ThemeAwareLogo variant={variant} className="animated-logo" />;
}
