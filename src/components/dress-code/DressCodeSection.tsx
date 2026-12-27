"use client";

import { Check } from "lucide-react";
import dressCode from "@/data/dress-code.json";
import { useInvitation } from "@/contexts/InvitationContext";

export function DressCodeSection() {
  const { language, t } = useInvitation();
  return (
    <section
      id="dress-code"
      className="dress-code section-pad"
      aria-labelledby="dress-code-heading"
    >
      <div className="section-heading section-heading--center">
        <p className="eyebrow">{t("dressCode")}</p>
        <h2 id="dress-code-heading">{dressCode.title[language]}</h2>
        <p>{dressCode.description[language]}</p>
      </div>
      <div className="dress-code__palettes">
        {dressCode.palettes.map((palette) => (
          <article className="palette-card" key={palette.id}>
            <h3>{palette.name[language]}</h3>
            <div className="palette-swatches">
              {palette.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className="palette-swatch"
                  style={{ backgroundColor: color }}
                  title={`${t("copyColor")} ${color}`}
                  aria-label={`${t("copyColor")} ${color}`}
                  onClick={() => navigator.clipboard?.writeText(color)}
                />
              ))}
            </div>
            <p>{palette.note[language]}</p>
          </article>
        ))}
      </div>
      <div className="dress-code__guides">
        {dressCode.guides.map((guide) => (
          <article className="attire-card" key={guide.id}>
            <p className="eyebrow">{guide.level}</p>
            <h3>{guide.title[language]}</h3>
            <p>{guide.description[language]}</p>
            <ul>
              {guide.details.map((detail) => (
                <li key={detail.en}>
                  <Check size={15} aria-hidden="true" />
                  {detail[language]}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
