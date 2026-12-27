import Link from "next/link";
export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">EVERAFTER</p>
      <h1>We couldn’t find that page.</h1>
      <Link href="/" className="button button--dark">
        Return home
      </Link>
    </main>
  );
}
