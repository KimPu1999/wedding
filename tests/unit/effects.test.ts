import { describe, expect, it } from "vitest";
import {
  clampAnimationSpeed,
  getAmbientBudget,
  readAnimationPreferences,
} from "@/config/effects.config";
import {
  advanceParticle,
  clampDelta,
  createParticle,
  isParticleExpired,
} from "@/lib/animation/particle-engine";

describe("romantic effects configuration", () => {
  it("bounds budgets and speed values for responsive devices", () => {
    expect(getAmbientBudget(320)).toBe(16);
    expect(getAmbientBudget(900)).toBe(40);
    expect(getAmbientBudget(1440)).toBe(64);
    expect(clampAnimationSpeed(9)).toBe(1.25);
    expect(clampAnimationSpeed(Number.NaN)).toBe(0.75);
  });

  it("rejects malformed local preferences without throwing", () => {
    expect(readAnimationPreferences("not-json")).toEqual({});
    expect(readAnimationPreferences(JSON.stringify({ enabled: false, intensity: "rich" }))).toEqual(
      { enabled: false, intensity: "rich" },
    );
    expect(readAnimationPreferences(JSON.stringify({ preset: "unknown", speed: "fast" }))).toEqual({
      preset: undefined,
      speed: undefined,
    });
  });
});

describe("shared particle engine", () => {
  it("creates deterministic particles and advances them using clamped delta time", () => {
    const particle = createParticle(1, "rose-petals", 100, 100, "#fff", () => 0.5);
    expect(particle.x).toBe(50);
    expect(clampDelta(500)).toBe(50);
    const startY = particle.y;
    advanceParticle(particle, 100, 1, 0);
    expect(particle.y).toBeGreaterThan(startY);
    expect(particle.age).toBe(100);
  });

  it("expires particles by lifetime or viewport bounds", () => {
    const particle = createParticle(1, "hearts", 100, 100, "#fff", () => 0);
    particle.age = particle.lifetime;
    expect(isParticleExpired(particle, 100, 100)).toBe(true);
  });
});
