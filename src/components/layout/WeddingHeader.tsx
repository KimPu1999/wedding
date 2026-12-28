"use client";
import { Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { weddingHeaderConfig } from "@/config/header.config";
import { getHeaderNavigationItems } from "@/config/navigation.config";
import { useActiveSection } from "@/hooks/useActiveSection";
import { getSectionIds } from "@/lib/navigation";
import { Monogram } from "@/components/decorations/Ornaments";
import { NavigationLink } from "@/components/navigation/NavigationLink";
import { HeaderActions } from "@/components/layout/HeaderActions";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { useInvitation } from "@/contexts/InvitationContext";
const SECTION_IDS = getSectionIds();
export function WeddingHeader() {
  const { t } = useInvitation();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const wedding = data as WeddingConfig;
  const items = getHeaderNavigationItems(wedding.features);
  useEffect(() => {
    const listener = () => setScrolled(window.scrollY > weddingHeaderConfig.scrollThreshold);
    listener();
    window.addEventListener("scroll", listener, { passive: true });
    return () => window.removeEventListener("scroll", listener);
  }, []);
  return (
    <>
      <header
        className={`wedding-header wedding-header--${weddingHeaderConfig.variant} ${scrolled ? "is-scrolled" : ""}`}
        aria-label="EVERAFTER wedding navigation"
      >
        <a className="wedding-header__brand" href="#top" aria-label="EVERAFTER — home">
          <Monogram initials={wedding.couple.initials} />
          {weddingHeaderConfig.branding.showWordmark && <span>EVERAFTER</span>}
        </a>
        <nav
          className="wedding-header__nav wedding-header__nav--desktop"
          aria-label="Primary navigation"
        >
          {items.map((item) => (
            <NavigationLink
              key={item.id}
              item={item}
              label={t(item.labelKey)}
              active={active === item.sectionId}
            />
          ))}
        </nav>
        <div className="wedding-header__actions">
          <HeaderActions showShare={weddingHeaderConfig.actions.showShareButton} />
          <a className="wedding-header__rsvp" href="#rsvp">
            {t("rsvp")}
          </a>
          <button
            className="menu-toggle"
            ref={menuButtonRef}
            onClick={() => setOpen(true)}
            aria-label={t("openMenu")}
            aria-expanded={open}
            aria-controls="wedding-mobile-menu"
          >
            <Menu size={19} />
          </button>
        </div>
        {weddingHeaderConfig.scrollProgress.enabled && <ScrollProgress />}
      </header>
      <div id="wedding-mobile-menu">
        <MobileMenu
          open={open}
          onClose={() => {
            setOpen(false);
            window.setTimeout(() => menuButtonRef.current?.focus(), 0);
          }}
          activeSection={active}
        />
      </div>
    </>
  );
}
