import { CoupleMonogram } from "@/components/logo/CoupleMonogram";

export function Monogram({ initials }: { initials: string }) {
  return <CoupleMonogram initials={initials} className="monogram" />;
}
export function FloralCorners() {
  return (
    <>
      <svg className="floral floral--top" viewBox="0 0 220 220" aria-hidden="true">
        <path d="M0 12C65 0 137 17 195 73M0 38C71 24 129 42 174 92M41 0c-5 31 7 69 48 94M84 7c-1 26 12 47 37 65" />
        <path d="M197 72c-19-4-31 7-35 29 20 2 33-8 35-29ZM150 39c-17-1-27 10-29 28 18 1 28-9 29-28ZM92 96c-20 0-30 13-29 31 19 0 30-11 29-31Z" />
      </svg>
      <svg className="floral floral--bottom" viewBox="0 0 220 220" aria-hidden="true">
        <path d="M220 208c-65 12-137-5-195-61m195 35c-71 14-129-4-174-54m134 80c5-31-7-69-48-94m-36 87c1-26-12-47-37-65" />
        <path d="M23 148c19 4 31-7 35-29-20-2-33 8-35 29ZM70 181c17 1 27-10 29-28-18-1-28 9-29 28ZM128 124c20 0 30-13 29-31-19 0-30 11-29 31Z" />
      </svg>
    </>
  );
}
export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span />
      <i>✦</i>
      <span />
    </div>
  );
}
export function RingMark() {
  return (
    <div className="ring-mark" aria-hidden="true">
      <span />
      <span />
    </div>
  );
}
