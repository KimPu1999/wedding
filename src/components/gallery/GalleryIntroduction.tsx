"use client";

import { useInvitation } from "@/contexts/InvitationContext";

export function GalleryIntroduction() {
  const { language } = useInvitation();
  return (
    <div className="gallery-introduction">
      <p className="eyebrow">
        {language === "my" ? "ထာဝရ အမှတ်ရနေမည့် အချိန်လေးများ" : "Moments To Remember"}
      </p>
      <h2>
        {language === "my" ? "ချစ်ခြင်းမေတ္တာဖြင့် မှတ်တမ်းတင်ထားသော အမှတ်တရများ" : "Captured With Love"}
      </h2>
      <p>
        {language === "my"
          ? "ဓာတ်ပုံတစ်ပုံချင်းစီတိုင်းမှာ ကျွန်ုပ်တို့ရဲ့ လှပသော အချစ်ဇာတ်လမ်းလေးတွေ ပါဝင်နေပါတယ်။"
          : "Every photograph tells a beautiful part of our story."}
      </p>
    </div>
  );
}
