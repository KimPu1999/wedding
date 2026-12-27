export function EnvelopeWaxSeal({
  initials,
  onOpen,
  disabled,
}: {
  initials: string;
  onOpen: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      className="wax-seal"
      onClick={onOpen}
      disabled={disabled}
      aria-label="Open invitation with wax seal"
    >
      <span>{initials}</span>
      <i>✦</i>
    </button>
  );
}
export function EnvelopeLiner() {
  return (
    <div className="envelope__liner" aria-hidden="true">
      <span>✦</span>
      <span>❧</span>
      <span>✦</span>
      <span>❧</span>
    </div>
  );
}
