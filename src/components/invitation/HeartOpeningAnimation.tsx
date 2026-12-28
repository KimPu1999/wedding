"use client";

import { Sparkles } from "lucide-react";
import { AnimatedHeart } from "@/components/invitation/AnimatedHeart";
import { FallingHeartParticles } from "@/components/invitation/FallingHeartParticles";

type HeartOpeningAnimationProps = {
  initials: string;
  opening: boolean;
  reducedMotion: boolean;
  onOpen: () => void;
};

export function HeartOpeningAnimation({
  initials,
  opening,
  reducedMotion,
  onOpen,
}: HeartOpeningAnimationProps) {
  return (
    <div className="heart-opening-stage">
      <FallingHeartParticles active={opening} reducedMotion={reducedMotion} />
      <AnimatedHeart initials={initials} opening={opening} disabled={opening} onOpen={onOpen} />
      {opening && !reducedMotion && (
        <span className="heart-opening__sparkles" aria-hidden="true">
          <Sparkles size={22} />
          <Sparkles size={15} />
          <Sparkles size={18} />
        </span>
      )}
    </div>
  );
}
