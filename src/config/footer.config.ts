export const weddingFooterConfig = {
  enabled: true,
  variant: "classic-centered",
  branding: { showMonogram: true, showCoupleNames: true, showWeddingDate: true, showHashtag: true },
  decoration: { showFloralCorners: true, showWeddingDivider: true, showPaperTexture: false },
  navigation: { enabled: true },
  preferences: {
    showLanguageSwitcher: true,
    showAppearanceSwitcher: true,
    showThemeSwitcher: false,
  },
  sharing: { enabled: true, showCopyLink: true },
  backToTop: { enabled: true },
  copyright: { enabled: true, showMadeWithLove: true },
} as const;
