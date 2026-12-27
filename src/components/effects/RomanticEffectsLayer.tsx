"use client";

import { useEffect, useRef } from "react";
import {
  getAmbientBudget,
  intensityMultipliers,
  presetEffects,
  romanticEffectsConfig,
  speedMultipliers,
  themePalettes,
} from "@/config/effects.config";
import { useInvitation } from "@/contexts/InvitationContext";
import {
  createParticle,
  advanceParticle,
  isParticleExpired,
  renderParticle,
} from "@/lib/animation/particle-engine";
import { useRomanticEffects } from "@/components/effects/RomanticEffectsProvider";
import type { Particle, RomanticEffectType } from "@/types/effects";

export function RomanticEffectsLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const nextId = useRef(0);
  const { theme } = useInvitation();
  const { enabled, preset, intensity, speed, reducedMotion, pageVisible, celebrationId } =
    useRomanticEffects();
  const stateRef = useRef({
    enabled,
    preset,
    intensity,
    speed,
    reducedMotion,
    pageVisible,
    theme,
    celebrationId,
  });
  stateRef.current = {
    enabled,
    preset,
    intensity,
    speed,
    reducedMotion,
    pageVisible,
    theme,
    celebrationId,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    let width = 0;
    let height = 0;
    let frame = 0;
    let previous = performance.now();
    let lastCelebration = stateRef.current.celebrationId;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const populate = (count: number, type: RomanticEffectType, colors: string[]) => {
      while (particlesRef.current.length < count)
        particlesRef.current.push(
          createParticle(
            nextId.current++,
            type,
            width,
            height,
            colors[nextId.current % colors.length],
          ),
        );
    };
    const loop = (now: number) => {
      const state = stateRef.current;
      if (!state.pageVisible) {
        previous = now;
        frame = requestAnimationFrame(loop);
        return;
      }
      const delta = Math.min(50, Math.max(0, now - previous));
      previous = now;
      const multiplier =
        state.reducedMotion || !state.enabled || state.intensity === "off"
          ? 0
          : intensityMultipliers[state.intensity];
      context.clearRect(0, 0, width, height);
      if (state.celebrationId !== lastCelebration) {
        lastCelebration = state.celebrationId;
        if (!state.reducedMotion && state.enabled && romanticEffectsConfig.celebration.enabled) {
          const palette = themePalettes[state.theme].hearts.concat(
            themePalettes[state.theme].sparkles,
          );
          const celebration = Array.from(
            { length: Math.min(romanticEffectsConfig.celebration.maxParticles, 64) },
            (_, index) => {
              const p = createParticle(
                nextId.current++,
                index % 3 === 0 ? "hearts" : "golden-sparkles",
                width,
                height * 0.7,
                palette[index % palette.length],
              );
              p.x = width / 2 + (Math.random() - 0.5) * 120;
              p.y = height * 0.45;
              p.velocityX = (Math.random() - 0.5) * 180;
              p.velocityY = -100 - Math.random() * 180;
              p.lifetime = romanticEffectsConfig.celebration.durationMs;
              return p;
            },
          );
          particlesRef.current.push(...celebration);
        }
      }
      if (multiplier > 0) {
        const palette = themePalettes[state.theme];
        const selected = presetEffects[state.preset];
        const type =
          selected.primary === "petals"
            ? "rose-petals"
            : selected.primary === "blossoms"
              ? "cherry-blossoms"
              : selected.primary === "leaves"
                ? "leaves"
                : selected.primary === "fireflies"
                  ? "fireflies"
                  : "golden-sparkles";
        const budget = Math.round(getAmbientBudget(width) * multiplier);
        populate(budget, type, palette[selected.primary]);
      }
      const next: Particle[] = [];
      for (const particle of particlesRef.current) {
        if (multiplier > 0 || particle.age < particle.lifetime) {
          advanceParticle(
            particle,
            delta,
            speedMultipliers[state.speed],
            romanticEffectsConfig.ambient.wind,
          );
          if (!isParticleExpired(particle, width, height)) {
            renderParticle(context, particle);
            next.push(particle);
          }
        }
      }
      particlesRef.current = next;
      if (multiplier === 0 && next.length === 0) {
        context.clearRect(0, 0, width, height);
      }
      frame = requestAnimationFrame(loop);
    };
    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      particlesRef.current = [];
    };
  }, []);

  return <canvas ref={canvasRef} className="romantic-effects-layer" aria-hidden="true" />;
}
