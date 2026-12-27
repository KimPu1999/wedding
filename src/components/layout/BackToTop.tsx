"use client";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useInvitation } from "@/contexts/InvitationContext";
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { t } = useInvitation();
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 520);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  if (!visible) return null;
  return (
    <button
      className="back-top back-top--phase-three"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      aria-label={t("backToTop")}
    >
      <ArrowUp size={16} />
    </button>
  );
}
