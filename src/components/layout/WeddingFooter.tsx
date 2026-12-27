"use client";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { weddingFooterConfig } from "@/config/footer.config";
import { getNavigationItems } from "@/config/navigation.config";
import { useInvitation } from "@/contexts/InvitationContext";
import { Monogram, FloralCorners, Divider } from "@/components/decorations/Ornaments";
import { NavigationLink } from "@/components/navigation/NavigationLink";
import { HeaderActions } from "@/components/layout/HeaderActions";
import { BackToTop } from "@/components/layout/BackToTop";
import { InvitationReplayButton } from "@/components/invitation/InvitationReplayButton";
function displayDate(dateValue: string, language: "en" | "my") {
  return new Intl.DateTimeFormat(language === "my" ? "my-MM" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${dateValue}T12:00:00`));
}
export function WeddingFooter() {
  const { language, t } = useInvitation();
  const wedding = data as WeddingConfig;
  const items = getNavigationItems("footer", wedding.features);
  return (
    <>
      <footer className="wedding-footer">
        <FloralCorners />
        <div className="wedding-footer__inner">
          <Monogram initials={wedding.couple.initials} />
          <p className="eyebrow">{t("thankYou")}</p>
          {weddingFooterConfig.branding.showCoupleNames && (
            <h2>
              {wedding.couple.groom.name[language]} <i>&amp;</i>{" "}
              {wedding.couple.bride.name[language]}
            </h2>
          )}
          <p className="wedding-footer__date">{displayDate(wedding.wedding.date, language)}</p>
          <Divider />
          <nav className="wedding-footer__nav" aria-label="Footer navigation">
            {items.map((item) => (
              <NavigationLink key={item.id} item={item} label={t(item.labelKey)} active={false} />
            ))}
          </nav>
          <div className="wedding-footer__controls">
            <HeaderActions showShare={weddingFooterConfig.sharing.enabled} />
            <InvitationReplayButton />
          </div>
          {weddingFooterConfig.copyright.enabled && (
            <div className="wedding-footer__bottom">
              <span>© {new Date().getFullYear()} EVERAFTER</span>
              {weddingFooterConfig.copyright.showMadeWithLove && <span>{t("madeWithLove")} ✦</span>}
              <span>{wedding.invitation.hashtag}</span>
            </div>
          )}
        </div>
      </footer>
      {weddingFooterConfig.backToTop.enabled && <BackToTop />}
    </>
  );
}
