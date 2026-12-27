import type { TranslationKey } from "@/data/translations";
import type { WeddingConfig } from "@/types/wedding";

export type NavigationPlacement = "desktop" | "tablet" | "mobile" | "footer";
export interface WeddingNavigationItem {
  id: string;
  sectionId: string;
  labelKey: TranslationKey;
  enabled: boolean;
  order: number;
  placement: NavigationPlacement[];
  featureKey?: keyof WeddingConfig["features"];
}
