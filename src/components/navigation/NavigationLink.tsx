"use client";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import type { WeddingNavigationItem } from "@/types/navigation";
import type { TranslationKey } from "@/data/translations";
export function NavigationLink({
  item,
  label,
  active,
  onNavigate,
  className = "",
}: {
  item: WeddingNavigationItem;
  label: string;
  active: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  const scroll = useSmoothScroll();
  return (
    <a
      href={`#${item.sectionId}`}
      className={`navigation-link ${active ? "is-active" : ""} ${className}`}
      aria-current={active ? "page" : undefined}
      onClick={(event) => {
        event.preventDefault();
        if (scroll(item.sectionId)) onNavigate?.();
      }}
    >
      {label}
    </a>
  );
}
export type { TranslationKey };
