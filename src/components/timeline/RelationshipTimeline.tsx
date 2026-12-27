"use client";

import { useInvitation } from "@/contexts/InvitationContext";
import type { RelationshipMilestone } from "@/types/love-story";
import { TimelineItem } from "@/components/timeline/TimelineItem";

export function RelationshipTimeline({ milestones }: { milestones: RelationshipMilestone[] }) {
  const { t } = useInvitation();
  return (
    <div className="relationship-timeline" aria-label={t("relationshipJourney")}>
      {milestones.map((milestone, index) => (
        <TimelineItem key={milestone.id} milestone={milestone} index={index} />
      ))}
    </div>
  );
}
