"use client";
import { themeOptions } from "@/config/theme.config";
import { useInvitation } from "@/contexts/InvitationContext";
import {
  WeddingButton,
  WeddingContainer,
  WeddingSection,
  WeddingSurface,
} from "@/components/ui/WeddingPrimitives";
import { Monogram } from "@/components/decorations/Ornaments";
import {
  OrnamentalDivider,
  BotanicalBranch,
  GoldFrame,
} from "@/components/decorations/LuxuryDecorations";
import { AppearanceSwitcher, LanguageSwitcher } from "@/components/ui/Controls";

export function DesignSystemPreview() {
  const { theme, setTheme, resetTheme } = useInvitation();
  return (
    <main className="design-preview">
      <header className="design-preview__header">
        <WeddingContainer>
          <p className="eyebrow">EVERAFTER / DEVELOPMENT PREVIEW</p>
          <h1>
            Design system <i>specimen.</i>
          </h1>
          <div className="design-preview__controls">
            <LanguageSwitcher />
            <AppearanceSwitcher />
            <button className="control-button" onClick={resetTheme}>
              Reset theme
            </button>
          </div>
        </WeddingContainer>
      </header>
      <WeddingSection eyebrow="Themes" title="Seven moods, one promise.">
        <div className="theme-grid">
          {themeOptions.map((option) => (
            <button
              key={option.id}
              className={`theme-swatch ${theme === option.id ? "is-active" : ""}`}
              onClick={() => setTheme(option.id)}
            >
              <span className="theme-swatch__colors">
                {option.swatches.map((color) => (
                  <i key={color} style={{ background: color }} />
                ))}
              </span>
              <strong>{option.label}</strong>
              <small>{option.id}</small>
            </button>
          ))}
        </div>
      </WeddingSection>
      <WeddingSection
        eyebrow="Typography"
        title={
          <>
            <span>Editorial</span> / romantic.
          </>
        }
      >
        <div className="type-specimens">
          <p className="eyebrow">Section eyebrow / label</p>
          <h2>
            Two hearts,
            <br />
            <i>one story.</i>
          </h2>
          <p className="type-specimens__body">
            Together with our families, we joyfully invite you to celebrate this beautiful
            beginning.
          </p>
          <blockquote>“A quiet garden. A warm afternoon.”</blockquote>
        </div>
      </WeddingSection>
      <WeddingSection eyebrow="Components" title="Quietly considered.">
        <div className="component-row">
          <WeddingButton variant="primary">Primary invitation</WeddingButton>
          <WeddingButton variant="outline">Outline action</WeddingButton>
          <WeddingButton variant="ghost">Ghost action</WeddingButton>
          <Monogram initials="A · E" />
        </div>
        <div className="component-row">
          <WeddingSurface variant="paper">
            <p className="eyebrow">Invitation surface</p>
            <h3>Warm paper, fine line.</h3>
            <OrnamentalDivider />
            <p>A surface is a moment of breathing room, not another box.</p>
          </WeddingSurface>
          <GoldFrame>
            <BotanicalBranch />
            <span>Decorative frame</span>
          </GoldFrame>
        </div>
      </WeddingSection>
    </main>
  );
}
