"use client";
export function useSmoothScroll() {
  return (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return false;
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${sectionId}`);
    return true;
  };
}
