"use client";

import { useInvitation } from "@/contexts/InvitationContext";
import { formatStoryDate, resolveStoryDate } from "@/lib/love-story";
import type { RelationshipMilestone } from "@/types/love-story";
import { TimelineMarker } from "@/components/timeline/TimelineMarker";
import data from "@/data/wedding.json";
import type { WeddingConfig } from "@/types/wedding";
import { WeddingImage } from "@/components/wedding/WeddingImage";

const wedding = data as WeddingConfig;

export function TimelineItem({
  milestone,
  index,
}: {
  milestone: RelationshipMilestone;
  index: number;
}) {
  const { language } = useInvitation();
  const date = resolveStoryDate(milestone.date, milestone.dateSource, wedding.wedding.date);
  const image = milestone.images?.[0];
  return (
    <article
      className={`timeline-item ${index % 2 ? "is-even" : "is-odd"}`}
      id={`milestone-${milestone.id}`}
    >
      <div className="timeline-item__marker">
        <TimelineMarker category={milestone.category} />
      </div>
      <div className="timeline-item__content">
        {date && <time dateTime={date.value}>{formatStoryDate(date, language)}</time>}
        <h3>{milestone.title[language]}</h3>
        <p>{milestone.description[language]}</p>
        {milestone.location?.[language] && <small>{milestone.location[language]}</small>}
        {image?.src && (
          <WeddingImage
            src={image.src}
            alt={image.alt[language]}
            ratio="landscape"
            frame="editorial"
          />
        )}
        {milestone.quote?.[language] && <blockquote>“{milestone.quote[language]}”</blockquote>}
      </div>
    </article>
  );
}
