import familyData from "@/data/family.json";
import type { FamilyDisplayConfig, FamilyProfileData } from "@/types/family";

export const familyProfiles = familyData.families as FamilyProfileData[];

export const familyConfig = {
  enabled: true,
  layout: "classic-family",
  showParents: true,
  showExtendedFamily: false,
  showBlessings: true,
  showWeddingHosts: true,
} as const satisfies FamilyDisplayConfig;

export function hasFamilyContent(profiles: FamilyProfileData[]) {
  return profiles.some(
    (family) =>
      family.enabled &&
      (Boolean(family.familyName?.en || family.familyName?.my) ||
        Boolean(family.introduction?.en || family.introduction?.my) ||
        Boolean(family.blessing?.en || family.blessing?.my) ||
        family.members.some(
          (member) => member.enabled !== false && Boolean(member.name.en || member.name.my),
        )),
  );
}
