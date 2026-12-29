import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="tone-cobalt grid min-h-svh place-items-center">
      <div className="wrap">
        <h1 className="display text-[clamp(min(13.6vw,3rem),10vw,9rem)]">Page not found</h1>
        <p className="mt-5 text-xl text-soft">The link may be old, or the address may have a typo.</p>
        <Link href="/" className="button button-solid mt-8"><FiArrowLeft aria-hidden /> Back to the portfolio</Link>
      </div>
    </main>
  );
}
