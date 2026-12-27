"use client";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { useInvitation } from "@/contexts/InvitationContext";
import { WeddingDateDisplay } from "@/components/wedding/WeddingDateDisplay";
import { Monogram, RingMark } from "@/components/decorations/Ornaments";
import { WeddingImage } from "@/components/wedding/WeddingImage";
export function HomepageSections() {
  const { language, t } = useInvitation();
  const wedding = data as WeddingConfig;
  return (
    <>
      <section id="invitation" className="invitation section-pad">
        <p className="eyebrow">01 &nbsp; / &nbsp; {t("invitationNav")}</p>
        <div className="invitation-grid">
          <h2>{t("invitation")}</h2>
          <div>
            <Monogram initials={wedding.couple.initials} />
            <p className="body-copy">{wedding.invitation.message[language]}</p>
            <p className="signature">
              With love,
              <br />
              <span>
                {wedding.couple.groom.name[language]} &amp; {wedding.couple.bride.name[language]}
              </span>
            </p>
          </div>
        </div>
      </section>
      <section id="announcement" className="announcement section-pad">
        <div className="announcement__inner">
          <p className="eyebrow">
            02 &nbsp; / &nbsp; {language === "my" ? "မင်္ဂလာကြေညာချက်" : "THE ANNOUNCEMENT"}
          </p>
          <h2>{language === "my" ? "ကျွန်ုပ်တို့ မင်္ဂလာဆောင်တော့မည်။" : "We are getting married."}</h2>
          <RingMark />
          <p>{wedding.site.tagline}</p>
          <WeddingDateDisplay date={wedding.wedding.date} language={language} />
        </div>
      </section>
      <section id="story" className="story section-pad">
        <div className="story-mark">✦</div>
        <p className="eyebrow">03 &nbsp; / &nbsp; {t("ourStory")}</p>
        <blockquote>“{wedding.invitation.quote[language]}”</blockquote>
        <p className="story-note">
          {language === "my"
            ? "တိတ်ဆိတ်သောဥယျာဉ်။ နွေးထွေးသောနေ့လယ်ခင်း။ ကျွန်ုပ်တို့ချစ်မြတ်နိုးရသူများ။"
            : "A quiet garden. A warm afternoon. The people we love most."}
        </p>
      </section>
      <section id="photo-story" className="photo-story section-pad">
        <div className="photo-story__copy">
          <p className="eyebrow">
            04 &nbsp; / &nbsp; {language === "my" ? "အမှတ်တရများ" : "A LITTLE STORY"}
          </p>
          <h2>
            Every moment,
            <br />
            <i>beautifully ours.</i>
          </h2>
          <p>
            {language === "my"
              ? "အတူရှိခဲ့သောအချိန်တိုင်းသည် လှပသောအမှတ်တရတစ်ခု ဖြစ်လာပါသည်။"
              : "Every moment together becomes a beautiful memory."}
          </p>
        </div>
        <div className="photo-story__frames">
          <WeddingImage
            alt={language === "my" ? "မင်္ဂလာဓာတ်ပုံ နေရာလွတ်" : "Wedding portrait placeholder"}
            ratio="portrait"
            frame="arch"
          />
          <WeddingImage
            alt={language === "my" ? "မင်္ဂလာဓာတ်ပုံ နေရာလွတ်" : "Wedding landscape placeholder"}
            ratio="landscape"
            frame="vintage"
          />
        </div>
      </section>
      <section id="couple" className="couple section-pad">
        <div className="section-heading">
          <p className="eyebrow">05 &nbsp; / &nbsp; {t("meetCouple")}</p>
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
              <p className="eyebrow">{person.role[language]}</p>
              <h3>{person.name[language]}</h3>
              <p>{person.bio[language]}</p>
            </article>
          ))}
        </div>
        <RingMark />
      </section>
      <section id="save-the-date" className="save-date section-pad">
        <div className="save-date__inner">
          <p className="eyebrow">06 &nbsp; / &nbsp; {t("saveTheDate")}</p>
          <h2>
            Keep this day
            <br />
            <i>close to heart.</i>
          </h2>
          <WeddingDateDisplay
            date={wedding.wedding.date}
            language={language}
            time={wedding.wedding.time}
            stacked
          />
          <p>{wedding.wedding.venue[language]}</p>
          <a className="button button--outline" href="#day">
            {t("weddingDetails")}
          </a>
        </div>
      </section>
    </>
  );
}
