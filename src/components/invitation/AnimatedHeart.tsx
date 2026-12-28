"use client";

import type { KeyboardEvent } from "react";
import { HeartMonogram } from "@/components/logo/HeartMonogram";

type AnimatedHeartProps = {
  initials: string;
  opening: boolean;
  disabled?: boolean;
  onOpen: () => void;
};

export function AnimatedHeart({ initials, opening, disabled = false, onOpen }: AnimatedHeartProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <button
      type="button"
      className={`animated-heart ${opening ? "is-opening" : ""}`}
      onClick={onOpen}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      aria-label="Open invitation with love"
      aria-pressed={opening}
    >
      <span className="animated-heart__glow" aria-hidden="true" />
      <span className="animated-heart__half animated-heart__half--left" aria-hidden="true">
        <svg viewBox="0 0 200 180" focusable="false">
          <path d="M100 166C88 155 20 111 20 57C20 25 44 9 70 9c15 0 27 8 30 20 3-12 15-20 30-20 26 0 50 16 50 48 0 54-68 98-80 109Z" />
        </svg>
      </span>
      <span className="animated-heart__half animated-heart__half--right" aria-hidden="true">
        <svg viewBox="0 0 200 180" focusable="false">
          <path d="M100 166C88 155 20 111 20 57C20 25 44 9 70 9c15 0 27 8 30 20 3-12 15-20 30-20 26 0 50 16 50 48 0 54-68 98-80 109Z" />
        </svg>
      </span>
      <HeartMonogram initials={initials} className="animated-heart__monogram" />
      <span className="animated-heart__shine" aria-hidden="true" />
    </button>
  );
}
