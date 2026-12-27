import { DesignSystemPreview } from "@/components/providers/DesignSystemPreview";

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production")
    return (
      <main className="not-found">
        <p className="eyebrow">EVERAFTER</p>
        <h1>Development preview unavailable.</h1>
      </main>
    );
  return <DesignSystemPreview />;
}
