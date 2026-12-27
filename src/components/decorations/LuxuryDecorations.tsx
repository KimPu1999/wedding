import type { ReactNode } from "react";

export function OrnamentalDivider() {
  return (
    <div className="ornamental-divider" aria-hidden="true">
      <span />
      <b>✦</b>
      <span />
    </div>
  );
}
export function GoldFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`gold-frame ${className}`}>{children}</div>;
}
export function BotanicalBranch({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      className={`botanical-branch ${mirrored ? "is-mirrored" : ""}`}
      viewBox="0 0 240 80"
      aria-hidden="true"
    >
      <path d="M4 72C54 62 90 41 126 7c29-27 64 4 110-3" />
      <path d="M42 59c-5-17 4-24 17-25m-3 12c11-14 22-12 29-3m14-11c-4-15 4-21 16-23m-5 14c10-10 18-8 25-1m18-13c-1-10 5-16 14-17m-6 10c9-6 15-3 19 3" />
    </svg>
  );
}
export function HeartOrnament() {
  return (
    <span className="heart-ornament" aria-hidden="true">
      ♡
    </span>
  );
}
