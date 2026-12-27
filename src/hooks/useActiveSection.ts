"use client";
import { useEffect, useState } from "react";
export function useActiveSection(sectionIds: string[], initial = "top") {
  const [activeSection, setActiveSection] = useState(initial);
  useEffect(() => {
    if (!sectionIds.length) return;
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length || !("IntersectionObserver" in window)) return;
    const visibility = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0),
        );
        const visible = nodes
          .filter((node) => (visibility.get(node.id) ?? 0) > 0)
          .sort((a, b) => (visibility.get(b.id) ?? 0) - (visibility.get(a.id) ?? 0));
        if (visible[0]) setActiveSection(visible[0].id);
      },
      { rootMargin: "-18% 0px -60% 0px", threshold: [0, 0.2, 0.5, 0.8, 1] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sectionIds]);
  return activeSection;
}
