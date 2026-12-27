import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";

type ButtonVariant =
  "primary" | "secondary" | "outline" | "ghost" | "text" | "decorative" | "invitation" | "circular";
export function WeddingButton({
  variant = "primary",
  size = "medium",
  loading = false,
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: "small" | "medium" | "large" | "extra-large";
  loading?: boolean;
}) {
  return (
    <button
      className={`wedding-button wedding-button--${variant} wedding-button--${size} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <LoaderCircle className="spin" size={16} aria-label="Loading" /> : children}
    </button>
  );
}
export function IconButton({
  label,
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button className={`wedding-icon-button ${className}`} aria-label={label} {...props}>
      {children}
    </button>
  );
}
export function WeddingContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`wedding-container ${className}`}>{children}</div>;
}
export function WeddingSection({
  children,
  eyebrow,
  title,
  className = "",
  id,
}: {
  children: ReactNode;
  eyebrow?: string;
  title?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`wedding-section ${className}`}>
      <WeddingContainer>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2>{title}</h2>}
        {children}
      </WeddingContainer>
    </section>
  );
}
export function WeddingSurface({
  children,
  variant = "transparent",
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  variant?: "transparent" | "paper" | "soft" | "editorial" | "framed" | "elevated";
}) {
  return (
    <div className={`wedding-surface wedding-surface--${variant} ${className}`} {...props}>
      {children}
    </div>
  );
}
export function SectionTransition() {
  return <div className="section-transition" aria-hidden="true" />;
}
