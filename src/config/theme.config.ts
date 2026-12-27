import type { ThemeId } from "@/types/design-system";

export const themeOptions: ReadonlyArray<{
  id: ThemeId;
  label: string;
  swatches: [string, string, string];
}> = [
  {
    id: "royal-ivory-gold",
    label: "Royal Ivory Gold",
    swatches: ["#FFFCF5", "#C5A572", "#49392C"],
  },
  { id: "romantic-rose", label: "Romantic Rose", swatches: ["#FFF5F7", "#DFA4AD", "#74424F"] },
  { id: "sage-garden", label: "Sage Garden", swatches: ["#F7F8F1", "#A6B69A", "#354D39"] },
  { id: "lavender-dream", label: "Lavender Dream", swatches: ["#FAF7FF", "#C7B3E5", "#594575"] },
  { id: "luxury-burgundy", label: "Luxury Burgundy", swatches: ["#FFF7F1", "#C4A06B", "#451B2A"] },
  { id: "classic-white", label: "Classic White", swatches: ["#FFFFFF", "#D6D1C8", "#333333"] },
  {
    id: "midnight-romance",
    label: "Midnight Romance",
    swatches: ["#171923", "#CBB88A", "#F8F1E5"],
  },
];

export function isThemeId(value: string | null): value is ThemeId {
  return themeOptions.some((theme) => theme.id === value);
}
