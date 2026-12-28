"use client";

type WeddingRevealTransitionProps = {
  visible: boolean;
  children: React.ReactNode;
};

export function WeddingRevealTransition({ visible, children }: WeddingRevealTransitionProps) {
  return <div className={`wedding-reveal ${visible ? "is-visible" : ""}`}>{children}</div>;
}
