import type { WeddingNavigationItem } from "@/types/navigation";
import type { WeddingConfig } from "@/types/wedding";

export const weddingNavigation: readonly WeddingNavigationItem[] = [
  {
    id: "home",
    sectionId: "top",
    labelKey: "home",
    enabled: true,
    order: 1,
    placement: ["desktop", "tablet", "mobile", "footer"],
  },
  {
    id: "invitation",
    sectionId: "invitation",
    labelKey: "invitationNav",
    enabled: true,
    order: 2,
    placement: ["desktop", "tablet", "mobile", "footer"],
  },
  {
    id: "couple",
    sectionId: "couple",
    labelKey: "meetCouple",
    enabled: true,
    order: 3,
    placement: ["desktop", "tablet", "mobile", "footer"],
  },
  {
    id: "countdown",
    sectionId: "countdown",
    labelKey: "weddingCountdown",
    enabled: true,
    order: 4,
    placement: ["desktop", "tablet", "mobile", "footer"],
  },
  {
    id: "love-story",
    sectionId: "love-story",
    labelKey: "ourLoveStory",
    enabled: true,
    order: 5,
    placement: ["desktop", "tablet", "mobile", "footer"],
  },
  {
    id: "events",
    sectionId: "events",
    labelKey: "weddingEvents",
    enabled: true,
    order: 6,
    placement: ["desktop", "tablet", "mobile", "footer"],
  },
  {
    id: "gallery",
    sectionId: "gallery",
    labelKey: "weddingGallery",
    enabled: true,
    order: 7,
    placement: ["desktop", "tablet", "mobile", "footer"],
  },
  {
    id: "day",
    sectionId: "day",
    labelKey: "theDay",
    enabled: true,
    order: 8,
    placement: ["desktop", "tablet", "mobile", "footer"],
  },
  {
    id: "venue",
    sectionId: "venue",
    labelKey: "venueGuide",
    enabled: true,
    order: 9,
    placement: ["desktop", "tablet", "mobile", "footer"],
  },
  {
    id: "dress-code",
    sectionId: "dress-code",
    labelKey: "dressCode",
    enabled: true,
    order: 10,
    placement: ["desktop", "tablet", "mobile", "footer"],
    featureKey: "dressCode",
  },
  {
    id: "story",
    sectionId: "story",
    labelKey: "ourStory",
    enabled: true,
    order: 11,
    placement: ["desktop", "tablet", "mobile", "footer"],
  },
  {
    id: "rsvp",
    sectionId: "rsvp",
    labelKey: "rsvp",
    enabled: false,
    order: 13,
    placement: ["desktop", "tablet", "mobile", "footer"],
    featureKey: "rsvp",
  },
];

export function getNavigationItems(
  placement: "desktop" | "tablet" | "mobile" | "footer",
  features: WeddingConfig["features"],
) {
  return weddingNavigation
    .filter(
      (item) =>
        item.enabled &&
        item.placement.includes(placement) &&
        (!item.featureKey || features[item.featureKey]),
    )
    .sort((a, b) => a.order - b.order);
}

const headerSectionIds = new Set(["top", "couple", "love-story", "events", "gallery", "venue", "rsvp"]);
export function getHeaderNavigationItems(features: WeddingConfig["features"]) {
  const items = getNavigationItems("desktop", features).filter((item) => headerSectionIds.has(item.sectionId));
  const rsvp = weddingNavigation.find((item) => item.sectionId === "rsvp");
  if (rsvp && features.rsvp && !items.some((item) => item.sectionId === "rsvp")) items.push(rsvp);
  return items.sort((a, b) => a.order - b.order);
}
