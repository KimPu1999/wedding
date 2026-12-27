"use client";

import { LoveStoryIntroduction } from "@/components/love-story/LoveStoryIntroduction";
import { RelationshipTimeline } from "@/components/timeline/RelationshipTimeline";
import { RelationshipDuration } from "@/components/relationship/RelationshipDuration";
import {
  getEnabledMilestones,
  loveStoryConfig,
  loveStoryMilestones,
} from "@/config/love-story.config";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { useInvitation } from "@/contexts/InvitationContext";

const wedding = data as WeddingConfig;

export function LoveStorySection() {
  const { language, t } = useInvitation();
  const milestones = getEnabledMilestones(loveStoryMilestones);
  if (!loveStoryConfig.enabled || milestones.length === 0) return null;
  return (
    <section
      id="love-story"
      className="love-story section-pad"
      aria-labelledby="love-story-heading"
    >
      <LoveStoryIntroduction />
      <h2 id="love-story-heading" className="sr-only">
        {t("ourLoveStory")}
      </h2>
      <RelationshipDuration
        startDate={loveStoryConfig.relationship.startDate}
        endDate={wedding.wedding.date}
      />
      <RelationshipTimeline milestones={milestones} />
      {loveStoryConfig.showProgress && (
        <p
          className="story-progress"
          aria-label={`${milestones.length} ${language === "my" ? "အခန်း" : "chapters"}`}
        >
          {milestones.length} {language === "my" ? "အခန်း" : "chapters"}
        </p>
      )}
    </section>
  );
}
