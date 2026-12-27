import { CalendarDays, Camera, Gem, Heart, Plane } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import type { MilestoneCategory } from "@/types/love-story";

const icons: Record<MilestoneCategory, ComponentType<SVGProps<SVGSVGElement>>> = {
  "first-meeting": Heart,
  "first-date": CoffeeIcon,
  relationship: Heart,
  travel: Plane,
  celebration: Camera,
  proposal: Gem,
  engagement: Gem,
  wedding: Heart,
  custom: CalendarDays,
};
function CoffeeIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 8h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
      <path d="M17 10h2a2 2 0 0 1 0 4h-2M7 4v2m4-2v2" />
    </svg>
  );
}

export function TimelineMarker({ category }: { category: MilestoneCategory }) {
  const Icon = icons[category] ?? icons.custom;
  return (
    <span className="timeline-marker">
      <Icon width={17} height={17} aria-hidden="true" />
    </span>
  );
}
