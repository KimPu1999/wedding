import type { Particle, RomanticEffectType } from "@/types/effects";

export const MAX_DELTA_MS = 50;

export function clampDelta(deltaMs: number): number {
  return Math.min(MAX_DELTA_MS, Math.max(0, Number.isFinite(deltaMs) ? deltaMs : 0));
}

export function advanceParticle(
  particle: Particle,
  deltaMs: number,
  speed: number,
  wind: number,
): Particle {
  const delta = clampDelta(deltaMs) / 1000;
  particle.age += deltaMs;
  particle.x +=
    (particle.velocityX + wind * Math.sin(particle.phase + particle.age / 1200)) * delta * speed;
  particle.y += particle.velocityY * delta * speed;
  particle.rotation += particle.rotationSpeed * delta * speed;
  particle.opacity = Math.max(0, 1 - particle.age / particle.lifetime);
  return particle;
}

export function isParticleExpired(particle: Particle, width: number, height: number): boolean {
  return (
    particle.age >= particle.lifetime ||
    particle.y > height + particle.size * 2 ||
    particle.x < -particle.size * 2 ||
    particle.x > width + particle.size * 2
  );
}

export function createParticle(
  id: number,
  type: RomanticEffectType,
  width: number,
  height: number,
  color: string,
  random: () => number = Math.random,
): Particle {
  const falling =
    type !== "hearts" && type !== "golden-sparkles" && type !== "fireflies" && type !== "bokeh";
  return {
    id,
    type,
    x: random() * width,
    y: falling ? -20 - random() * height * 0.25 : random() * height,
    velocityX: (random() - 0.5) * 18,
    velocityY: falling ? 14 + random() * 28 : (random() - 0.5) * 8,
    rotation: random() * Math.PI * 2,
    rotationSpeed: (random() - 0.5) * 1.1,
    size: 5 + random() * (type === "bokeh" ? 22 : 10),
    opacity: 0.25 + random() * 0.5,
    color,
    age: 0,
    lifetime: 6500 + random() * 7000,
    phase: random() * Math.PI * 2,
  };
}

export function renderParticle(ctx: CanvasRenderingContext2D, particle: Particle): void {
  const alpha = Math.max(0, Math.min(1, particle.opacity));
  ctx.save();
  ctx.translate(particle.x, particle.y);
  ctx.rotate(particle.rotation);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = particle.color;
  ctx.strokeStyle = particle.color;
  if (particle.type === "bokeh") {
    ctx.globalAlpha = alpha * 0.22;
    ctx.beginPath();
    ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
    ctx.fill();
  } else if (particle.type === "golden-sparkles" || particle.type === "fireflies") {
    ctx.beginPath();
    ctx.moveTo(0, -particle.size);
    ctx.lineTo(particle.size * 0.28, -particle.size * 0.28);
    ctx.lineTo(particle.size, 0);
    ctx.lineTo(particle.size * 0.28, particle.size * 0.28);
    ctx.lineTo(0, particle.size);
    ctx.lineTo(-particle.size * 0.28, particle.size * 0.28);
    ctx.lineTo(-particle.size, 0);
    ctx.lineTo(-particle.size * 0.28, -particle.size * 0.28);
    ctx.closePath();
    ctx.fill();
  } else if (particle.type === "hearts") {
    const s = particle.size / 2;
    ctx.beginPath();
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(-s * 2, -s * 0.3, -s, -s * 1.6, 0, -s * 0.6);
    ctx.bezierCurveTo(s, -s * 1.6, s * 2, -s * 0.3, 0, s);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.ellipse(0, 0, particle.size * 0.48, particle.size, 0.35, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
