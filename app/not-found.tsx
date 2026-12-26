import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="site flex min-h-screen flex-col bg-paper text-char">
      <div className="flex flex-1 flex-col justify-between px-5 py-8 md:px-8">
        <Link href="/" aria-label="Rebellion home">
          <span className="logo-name w-[150px] text-rb" />
        </Link>
        <div>
          <p className="display text-[clamp(120px,24vw,360px)] leading-none text-rb">404</p>
          <h1 className="display mt-4 text-[clamp(28px,3.4vw,56px)]">Page not found.</h1>
          <p className="mt-4 max-w-md text-[12px] leading-[1.6]">
            This page doesn&apos;t exist, or it moved when we rebuilt the site.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Link href="/" className="label inline-flex h-9 items-center gap-6 bg-rb px-3 text-white hover:bg-char">
              Back to home →
            </Link>
            <Link href="/contact" className="label inline-flex h-9 items-center gap-6 bg-char px-3 text-white hover:bg-rb">
              Contact us →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
