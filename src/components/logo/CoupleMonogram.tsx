"use client";

import { useId } from "react";
import type { WeddingLogoVariant } from "@/config/logo.config";

function getInitials(value: string) {
  const parts = value
    .split(/[·&/|]+/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length >= 2) return [parts[0][0], parts[1][0]] as const;
  const compact = value.replace(/[^\p{L}\p{N}]/gu, "");
  return [compact[0] ?? "", compact[1] ?? ""] as const;
}

type CoupleMonogramProps = {
  initials: string;
  variant?: WeddingLogoVariant;
  title?: string;
  className?: string;
};

export function CoupleMonogram({
  initials,
  variant = "primary",
  title = `Wedding monogram ${initials}`,
  className = "",
}: CoupleMonogramProps) {
  const [first, second] = getInitials(initials);
  const titleId = `couple-monogram-title-${useId().replace(/:/g, "")}`;
  const dark = variant === "midnight";
  const heart = variant === "heart" || variant === "favicon";
  const compact = variant === "compact" || variant === "mobile" || variant === "favicon";
  return (
    <svg
      className={`couple-monogram couple-monogram--${variant} ${className}`}
      viewBox="0 0 180 180"
      role="img"
      aria-labelledby={titleId}
      focusable="false"
    >
      <title id={titleId}>{title}</title>
      <defs>
        <linearGradient id={`monogram-gold-${variant}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-accent)" />
          <stop offset="1" stopColor="var(--color-primary)" />
        </linearGradient>
      </defs>
      {!compact && <circle className="couple-monogram__outer" cx="90" cy="90" r="78" />}
      {!compact && <circle className="couple-monogram__inner" cx="90" cy="90" r="69" />}
      {variant === "botanical" && (
        <g className="couple-monogram__botanical" aria-hidden="true">
          <path d="M31 117c-14-18-11-37 4-52M149 117c14-18 11-37-4-52" />
          <path d="M34 77c-12 2-17 10-16 21 11-1 17-8 16-21ZM146 77c12 2 17 10 16 21-11-1-17-8-16-21Z" />
          <path d="M42 57c-2-11 4-18 14-21 2 10-3 18-14 21ZM138 57c2-11-4-18-14-21-2 10 3 18 14 21Z" />
        </g>
      )}
      {heart && (
        <path
          className="couple-monogram__heart"
          d="M90 139c-4-4-27-19-27-37 0-10 7-17 16-17 5 0 9 3 11 7 2-4 6-7 11-7 9 0 16 7 16 17 0 18-23 33-27 37Z"
        />
      )}
      <text
        className={`couple-monogram__initial couple-monogram__initial--first ${dark ? "is-dark" : ""}`}
        x="84"
        y="111"
        textAnchor="end"
      >
        {first}
      </text>
      <text
        className={`couple-monogram__initial couple-monogram__initial--second ${dark ? "is-dark" : ""}`}
        x="96"
        y="111"
        textAnchor="start"
      >
        {second}
      </text>
      {!compact && <path className="couple-monogram__join" d="M67 121c14 8 32 8 46 0" />}
      {!compact && <circle className="couple-monogram__dot" cx="90" cy="52" r="2.5" />}
    </svg>
  );
}
