"use client";

import { useInvitation } from "@/contexts/InvitationContext";
import { calculateRelationshipDuration } from "@/lib/relationship";

export function RelationshipDuration({
  startDate,
  endDate,
}: {
  startDate: string | null;
  endDate: string;
}) {
  const { language, t } = useInvitation();
  if (!startDate) return null;
  const duration = calculateRelationshipDuration(startDate, endDate);
  if (!duration) return null;
  return (
    <p className="relationship-duration">
      {duration.years} {language === "my" ? "နှစ်" : t("yearsTogether")}, {duration.months}{" "}
      {language === "my" ? "လ" : "monthsTogether"}, {duration.days}{" "}
      {language === "my" ? "ရက်" : "daysTogether"}
    </p>
  );
}
