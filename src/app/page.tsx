"use client";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { useInvitation } from "@/contexts/InvitationContext";
import { Divider, FloralCorners } from "@/components/decorations/Ornaments";
import { Countdown } from "@/components/wedding/Countdown";
import { WeddingDateDisplay } from "@/components/wedding/WeddingDateDisplay";
import { WeddingHeader } from "@/components/layout/WeddingHeader";
import { WeddingFooter } from "@/components/layout/WeddingFooter";
import { InvitationOpening } from "@/components/invitation/InvitationOpening";
import { WeddingHero } from "@/components/hero/WeddingHero";
import { HomepageSections } from "@/components/home/HomepageSections";
import { WeddingCalendar } from "@/components/calendar/WeddingCalendar";
import { WeddingEvents } from "@/components/events/WeddingEvents";
import { WeddingGallery } from "@/components/gallery/WeddingGallery";
import { WeddingVideoGallery } from "@/components/video/WeddingVideoGallery";
import { WeddingMusic } from "@/components/music/WeddingMusic";
import {
  RomanticEffectsProvider,
  useRomanticEffects,
} from "@/components/effects/RomanticEffectsProvider";
import { RomanticEffectsLayer } from "@/components/effects/RomanticEffectsLayer";
import { AnimationToggle } from "@/components/effects/AnimationToggle";
import { AnimatedFloralBorder } from "@/components/floral/AnimatedFloralBorder";
import { VenueGuideSection } from "@/components/venue/VenueGuideSection";
import { DressCodeSection } from "@/components/dress-code/DressCodeSection";
import { GuestInvitationTools } from "@/components/invitation/GuestInvitationTools";
import { RsvpSection } from "@/components/rsvp/RsvpSection";
import { GuestbookSection } from "@/components/guestbook/GuestbookSection";
const wedding = data as WeddingConfig;
function HomeContent() {
  const { language, t } = useInvitation();
  const { celebrate } = useRomanticEffects();
  const text = (value: { en: string; my: string }) => value[language];
  return (
    <>
      <RomanticEffectsLayer />
      <InvitationOpening
        onComplete={() => {
          celebrate();
          document.getElementById("main-content")?.focus();
        }}
      />
      <a className="skip-link" href="#main-content">
        {t("skipToContent")}
      </a>
      <WeddingHeader />
      <main id="main-content" tabIndex={-1}>
        <div className="page-frame">
          <FloralCorners />
          <AnimatedFloralBorder />
          <WeddingHero />
          <HomepageSections />
          <section id="day" className="day section-pad">
            <div className="section-heading section-heading--center">
              <p className="eyebrow">07 &nbsp; / &nbsp; {t("theDay")}</p>
              <h2>
                Meet us where
                <br />
                <i>forever begins.</i>
              </h2>
            </div>
            <div className="event-details">
              <div>
                <CalendarDays />
                <span>{t("ceremony")}</span>
                <WeddingDateDisplay date={wedding.wedding.date} language={language} />
              </div>
              <div>
                <Clock3 />
                <span>{t("time")}</span>
                <strong>{wedding.wedding.time}</strong>
              </div>
              <div>
                <MapPin />
                <span>{t("venue")}</span>
                <strong>{text(wedding.wedding.venue)}</strong>
                <small>{text(wedding.wedding.address)}</small>
              </div>
            </div>
            <div id="countdown">
              <Countdown target={wedding.wedding.dateTime} timeZone={wedding.wedding.timezone} />
            </div>
          </section>
          <WeddingCalendar date={wedding.wedding.date} />
          <WeddingEvents />
          <VenueGuideSection />
          <DressCodeSection />
          <WeddingGallery />
          <WeddingVideoGallery />
          <WeddingMusic />
          <RsvpSection />
          <GuestbookSection />
          <section className="closing section-pad">
            <Divider />
            <p className="eyebrow">08 &nbsp; / &nbsp; {t("thankYou")}</p>
            <h2>
              See you
              <br />
              <i>there.</i>
            </h2>
          </section>
          <WeddingFooter />
        </div>
      </main>
      <GuestInvitationTools />
      <AnimationToggle />
    </>
  );
}
export default function Home() {
  return (
    <RomanticEffectsProvider>
      <HomeContent />
    </RomanticEffectsProvider>
  );
}
