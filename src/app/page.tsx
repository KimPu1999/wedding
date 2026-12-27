"use client";
import { ArrowDown, CalendarDays, Clock3, MapPin } from "lucide-react";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { useInvitation } from "@/contexts/InvitationContext";
import { AppearanceSwitcher, BackToTop, LanguageSwitcher } from "@/components/ui/Controls";
import { Divider, FloralCorners, Monogram, RingMark } from "@/components/decorations/Ornaments";
import { Countdown } from "@/components/wedding/Countdown";

const wedding = data as WeddingConfig;
const date = new Date(`${wedding.wedding.date}T12:00:00`);
function prettyDate(language: "en" | "my") {
  return new Intl.DateTimeFormat(language === "my" ? "my-MM" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function Home() {
  const { language, t } = useInvitation();
  const text = (value: { en: string; my: string }) => value[language];
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top">
          EVERAFTER <span>✦</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#couple">{t("meetCouple")}</a>
          <a href="#day">{t("theDay")}</a>
          <a href="#story">{t("ourStory")}</a>
        </nav>
        <div className="header-controls">
          <LanguageSwitcher />
          <AppearanceSwitcher />
        </div>
      </header>
      <div id="top" className="page-frame">
        <FloralCorners />
        <section className="hero section-pad" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow fade-up">{t("welcome")}</p>
            <Monogram initials={wedding.couple.initials} />
            <h1 id="hero-title">
              {wedding.couple.groom.name[language]} <em>&amp;</em>{" "}
              {wedding.couple.bride.name[language]}
            </h1>
            <Divider />
            <p className="hero-date">{prettyDate(language)}</p>
            <p className="tagline">{wedding.site.tagline}</p>
            <a className="button button--dark" href="#invitation">
              {t("viewInvitation")} <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-art" aria-label="An abstract floral wedding portrait placeholder">
            <div className="hero-art__sun" />
            <div className="hero-art__portrait">
              <span>A</span>
              <span>E</span>
            </div>
            <p>
              an afternoon
              <br />
              in the garden
            </p>
          </div>
        </section>
        <section id="invitation" className="invitation section-pad">
          <p className="eyebrow">01 &nbsp; / &nbsp; THE INVITATION</p>
          <div className="invitation-grid">
            <h2>{t("invitation")}</h2>
            <div>
              <p className="body-copy">{text(wedding.invitation.message)}</p>
              <p className="signature">
                With love,
                <br />
                <span>Aiden &amp; Elena</span>
              </p>
            </div>
          </div>
        </section>
        <section id="couple" className="couple section-pad">
          <div className="section-heading">
            <p className="eyebrow">02 &nbsp; / &nbsp; {t("meetCouple")}</p>
            <h2>
              Two souls,
              <br />
              <i>one story.</i>
            </h2>
          </div>
          <div className="couple-grid">
            {[wedding.couple.groom, wedding.couple.bride].map((person) => (
              <article className="person" key={person.initial}>
                <div className="person-photo">
                  <span>{person.initial}</span>
                </div>
                <p className="eyebrow">{text(person.role)}</p>
                <h3>{text(person.name)}</h3>
                <p>{text(person.bio)}</p>
              </article>
            ))}
          </div>
          <RingMark />
        </section>
        <section id="day" className="day section-pad">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">03 &nbsp; / &nbsp; {t("theDay")}</p>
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
              <strong>{prettyDate(language)}</strong>
            </div>
            <div>
              <Clock3 />
              <span>{t("time")}</span>
              <strong>10:00 AM</strong>
            </div>
            <div>
              <MapPin />
              <span>{t("venue")}</span>
              <strong>{text(wedding.wedding.venue)}</strong>
              <small>{text(wedding.wedding.address)}</small>
            </div>
          </div>
          <Countdown target={wedding.wedding.dateTime} />
        </section>
        <section id="story" className="story section-pad">
          <div className="story-mark">✦</div>
          <p className="eyebrow">04 &nbsp; / &nbsp; {t("ourStory")}</p>
          <blockquote>“{text(wedding.invitation.quote)}”</blockquote>
          <p className="story-note">A quiet garden. A warm afternoon. The people we love most.</p>
        </section>
        <footer className="footer section-pad">
          <Monogram initials={wedding.couple.initials} />
          <p className="eyebrow">{t("thankYou")}</p>
          <h2>
            See you
            <br />
            <i>there.</i>
          </h2>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} EVERAFTER</span>
            <span>{wedding.invitation.hashtag}</span>
            <div>
              <LanguageSwitcher />
              <AppearanceSwitcher />
            </div>
          </div>
        </footer>
      </div>
      <BackToTop />
    </main>
  );
}
