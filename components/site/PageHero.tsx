import Link from "next/link";
import type { ReactNode } from "react";
import { FOUNDED, LOCATION, type Plate as PlateKind } from "@/lib/site-content";
import { Lines, Plate } from "./ui";

// Opening frame shared by the inner pages; same composition as the About page.
export default function PageHero({
  id,
  label,
  lines,
  plate,
  seed,
  alt,
  children,
  actions,
}: {
  id: string;
  label: string;
  lines: string[];
  plate: PlateKind;
  seed: number;
  alt: string;
  children: ReactNode;
  actions: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="relative overflow-hidden bg-char text-white">
      <div className="relative min-h-[540px] lg:min-h-[680px]">
        <div className="absolute inset-0">
          <Plate kind={plate} seed={seed} w={1800} h={900} priority sizes="(min-width: 1024px) 100vw, 450px" className="grain h-full w-full opacity-55" alt={alt} />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-char/75 via-char/60 to-char" />
        </div>

        <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
          <span className="absolute left-[62.5%] top-0 h-full w-px bg-white/20" />
          <span className="absolute left-0 top-[24%] h-px w-full bg-white/20" />
        </div>

        <div className="relative z-10 px-5 pt-6 md:px-8 md:pt-8">
          <Link href="/" aria-label="Rebellion home" className="inline-block text-rb transition-opacity hover:opacity-85">
            <span className="logo-name w-[132px] sm:w-[176px] lg:w-[240px]" />
          </Link>
        </div>

        <div className="relative z-10 grid gap-10 px-5 pb-16 pt-24 md:px-8 lg:grid-cols-[62.5%_1fr] lg:items-end lg:gap-0 lg:pb-20 lg:pt-36">
          <div className="lg:pr-12">
            <p className="label text-rb">{label}</p>
            <Lines as="h1" id={id} lines={lines} className="display mt-5 text-[clamp(36px,4.8vw,76px)] text-white" />
          </div>
          <div className="lg:pl-8">
            <div className="label flex items-center justify-between border-b border-white/20 pb-3 text-white/60">
              <span>{LOCATION}</span>
              <span>Est.{FOUNDED}</span>
            </div>
            <div className="mt-5 max-w-[420px] text-[12px] leading-[1.7] text-white/80">{children}</div>
            <div className="mt-7 flex flex-wrap gap-3">{actions}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
