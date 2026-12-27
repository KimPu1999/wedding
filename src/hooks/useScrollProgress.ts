"use client";
import { useEffect, useState } from "react";
export function calculateScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
) {
  const max = Math.max(0, scrollHeight - clientHeight);
  return max === 0 ? 0 : Math.min(1, Math.max(0, scrollTop / max));
}
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        setProgress(
          calculateScrollProgress(
            window.scrollY,
            document.documentElement.scrollHeight,
            window.innerHeight,
          ),
        ),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return progress;
}
