import type { LocalizedText } from "@/types/wedding";

export type FamilyLayout =
  "classic-family" | "editorial-portrait" | "royal-family" | "minimal-family" | "combined-blessing";
export type FamilyRelationship =
  "father" | "mother" | "parent" | "guardian" | "brother" | "sister" | "grandparent" | "other";

export interface FamilyMember {
  id: string;
  relationship: FamilyRelationship;
  name: LocalizedText;
  honorific?: LocalizedText;
  message?: LocalizedText;
  enabled?: boolean;
}

export interface FamilyProfileData {
  id: string;
  partnerId: "groom" | "bride";
  enabled: boolean;
  familyName?: LocalizedText;
  introduction?: LocalizedText;
  blessing?: LocalizedText;
  members: FamilyMember[];
}

export interface FamilyDisplayConfig {
  enabled: boolean;
  layout: FamilyLayout;
  showParents: boolean;
  showExtendedFamily: boolean;
  showBlessings: boolean;
  showWeddingHosts: boolean;
}
