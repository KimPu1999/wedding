"use client";

import { Monogram } from "@/components/decorations/Ornaments";
import { useInvitation } from "@/contexts/InvitationContext";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";

const wedding = data as WeddingConfig;

export function LoveStoryIntroduction() {
  const { language, t } = useInvitation();
  return (
    <div className="love-story-introduction">
      <p className="eyebrow">{t("ourLoveStory")}</p>
      <Monogram initials={wedding.couple.initials} />
      <h2>{language === "my" ? "ကျွန်ုပ်တို့၏ လှပသော အချစ်ခရီး" : "Our Beautiful Journey"}</h2>
      <p>
        {language === "my"
          ? "အတူဖြတ်သန်းခဲ့သော အချိန်တိုင်းက ထာဝရအတူရှိမည့် ဘဝခရီးဆီသို့ ပိုမိုနီးကပ်လာစေခဲ့ပါသည်။"
          : "Every moment brought us closer to forever."}
      </p>
      <span aria-hidden="true">✦</span>
    </div>
  );
}
