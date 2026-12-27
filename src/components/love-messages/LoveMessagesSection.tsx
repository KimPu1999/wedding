"use client";

import { useInvitation } from "@/contexts/InvitationContext";
import messages from "@/data/love-messages.json";

type Message = {
  id: string;
  from: { en: string; my: string };
  body: { en: string; my: string };
  signature?: { en: string; my: string };
};

export function LoveMessagesSection() {
  const { language } = useInvitation();
  if (!messages.enabled || messages.messages.length === 0) return null;
  return (
    <section id="love-messages" className="love-messages section-pad">
      <div className="section-heading section-heading--center">
        <p className="eyebrow">
          07 &nbsp; / &nbsp; {language === "my" ? "နှလုံးသားမှ စကားများ" : "Words From Our Hearts"}
        </p>
        <h2>{language === "my" ? "ချစ်ခြင်း၏ စာများ" : "Love letters for forever."}</h2>
      </div>
      <div className="love-messages__grid">
        {(messages.messages as Message[]).map((message) => (
          <article className="love-letter" key={message.id}>
            <p className="eyebrow">{message.from[language]}</p>
            <p>{message.body[language]}</p>
            {message.signature?.[language] && (
              <p className="love-letter__signature">{message.signature[language]}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
