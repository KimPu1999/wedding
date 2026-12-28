"use client";

import { useMemo } from "react";
import type { CSSProperties } from "react";

const colors = ["#b8757e", "#d9a6a0", "#7b3d48", "#c4a16c", "#d6b782", "#e6c7bb"];

type FallingHeartParticlesProps = {
  active: boolean;
  reducedMotion?: boolean;
};

export function FallingHeartParticles({ active, reducedMotion = false }: FallingHeartParticlesProps) {
  const particles = useMemo(() => {
    if (!active || reducedMotion) return [];
    const count = typeof window !== "undefined" && window.innerWidth < 600 ? 14 : 26;
    return Array.from({ length: count }, (_, index) => ({
      id: `${index}-${Math.round(Math.random() * 10000)}`,
      left: `${Math.round(Math.random() * 100)}%`,
      size: `${8 + Math.round(Math.random() * 13)}px`,
      delay: `${(Math.random() * 0.42).toFixed(2)}s`,
      duration: `${(1.2 + Math.random() * 0.9).toFixed(2)}s`,
      drift: `${Math.round((Math.random() - 0.5) * 120)}px`,
      rotation: `${Math.round((Math.random() - 0.5) * 80)}deg`,
      opacity: (0.45 + Math.random() * 0.5).toFixed(2),
      color: colors[index % colors.length],
    }));
  }, [active, reducedMotion]);

  if (!particles.length) return null;
  return (
    <div className="falling-hearts" aria-hidden="true">
      {particles.map((particle) => (
        <span
          className="falling-heart"
          key={particle.id}
          style={
            {
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              opacity: particle.opacity,
              backgroundColor: particle.color,
              "--heart-drift": particle.drift,
              "--heart-rotation": particle.rotation,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
