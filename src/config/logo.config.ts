export const weddingLogoConfig = {
  defaultVariant: "primary",
  headerVariant: "compact",
  footerVariant: "footer",
  openingVariant: "heart",
  showWordmark: false,
  palette: {
    champagne: "var(--color-accent)",
    antiqueGold: "var(--color-primary)",
    ivory: "var(--color-background)",
    espresso: "var(--color-heading)",
    rose: "#b87383",
    midnight: "#171923",
  },
} as const;

export type WeddingLogoVariant =
  | "primary"
  | "heart"
  | "botanical"
  | "midnight"
  | "horizontal"
  | "compact"
  | "mobile"
  | "footer"
  | "favicon"
  | "watermark";
