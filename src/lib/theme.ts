import type { Appearance } from "@/types/wedding";
import { isThemeId } from "@/config/theme.config";
import { weddingDesignConfig } from "@/config/design.config";
import type { ThemeId } from "@/types/design-system";

export const THEME_STORAGE_KEY = "everafter-theme";
export const APPEARANCE_STORAGE_KEY = "everafter-appearance";

export function resolveTheme(value: string | null): ThemeId {
  return value && isThemeId(value) ? value : weddingDesignConfig.defaultTheme;
}
export function resolveAppearance(value: string | null): Appearance {
  return value === "dark" || value === "system" || value === "light"
    ? value
    : weddingDesignConfig.defaultAppearance;
}
