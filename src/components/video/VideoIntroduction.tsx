"use client";
import { useInvitation } from "@/contexts/InvitationContext";
export function VideoIntroduction() {
  const { language } = useInvitation();
  return (
    <div className="video-introduction">
      <p className="eyebrow">
        {language === "my" ? "လှုပ်ရှားနေသော အချစ်ဇာတ်လမ်းလေး" : "Our Love In Motion"}
      </p>
      <h2>{language === "my" ? "ဗီဒီယိုများထဲမှ ကျွန်ုပ်တို့၏ အမှတ်တရများ" : "A Beautiful Story in Motion"}</h2>
      <p>
        {language === "my"
          ? "လှပသော အချိန်အခိုက်အတန့်များကို အမှတ်တရအဖြစ် အတူပြန်လည်ခံစားကြပါစို့။"
          : "Some moments are too beautiful to be remembered through photographs alone."}
      </p>
    </div>
  );
}
