import type { LoveStoryConfig, RelationshipMilestone } from "@/types/love-story";
import storyData from "@/data/love-story.json";

export const loveStoryConfig = {
  enabled: true,
  layout: "classic-vertical",
  showDates: true,
  showImages: true,
  showProgress: true,
  expandable: true,
  relationship: {
    startDate: storyData.relationship.startDate,
    showDuration: storyData.relationship.showDuration,
  },
} as const satisfies LoveStoryConfig;

export const loveStoryMilestones = storyData.milestones as RelationshipMilestone[];

export function getEnabledMilestones(milestones: RelationshipMilestone[]) {
  return milestones
    .filter(
      (milestone) =>
        milestone.enabled &&
        Boolean(milestone.title.en || milestone.title.my) &&
        Boolean(milestone.description.en || milestone.description.my),
    )
    .sort((a, b) => a.order - b.order);
}
