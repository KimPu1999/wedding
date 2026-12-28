"use client";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useInvitation } from "@/contexts/InvitationContext";
import { getHeaderNavigationItems } from "@/config/navigation.config";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { Monogram, Divider, FloralCorners } from "@/components/decorations/Ornaments";
import { NavigationLink } from "@/components/navigation/NavigationLink";
import { HeaderActions } from "@/components/layout/HeaderActions";
export function MobileMenu({
  open,
  onClose,
  activeSection,
}: {
  open: boolean;
  onClose: () => void;
  activeSection: string;
}) {
  const { t, language } = useInvitation();
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useBodyScrollLock(open);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && menuRef.current) {
        const focusable = Array.from(
          menuRef.current.querySelectorAll<HTMLElement>(
            "button, a, select, [tabindex]:not([tabindex='-1'])",
          ),
        ).filter((node) => !node.hasAttribute("disabled"));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  const items = getHeaderNavigationItems((data as WeddingConfig).features);
  return (
    <div
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-menu-title"
      ref={menuRef}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <FloralCorners />
      <div className="mobile-menu__panel">
        <button
          ref={closeRef}
          className="mobile-menu__close"
          onClick={onClose}
          aria-label={t("closeMenu")}
        >
          <X size={22} />
        </button>
        <div id="mobile-menu-title">
          <Monogram initials={(data as WeddingConfig).couple.initials} />
          <p className="eyebrow">
            {(data as WeddingConfig).couple.groom.name[language]} &amp;{" "}
            {(data as WeddingConfig).couple.bride.name[language]}
          </p>
          <p className="mobile-menu__date">{(data as WeddingConfig).wedding.date}</p>
        </div>
        <Divider />
        <nav aria-label={t("menuLabel")} className="mobile-menu__nav">
          {items.map((item) => (
            <NavigationLink
              key={item.id}
              item={item}
              label={t(item.labelKey)}
              active={activeSection === item.sectionId}
              onNavigate={onClose}
            />
          ))}
        </nav>
        <HeaderActions />
        <p className="mobile-menu__closing">Two Hearts, One Beautiful Journey.</p>
      </div>
    </div>
  );
}
