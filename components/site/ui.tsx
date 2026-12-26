"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import type { Plate as PlateKind } from "@/lib/site-content";

export const EASE = [0.16, 1, 0.3, 1] as const;

export function Arrow({ className = "h-3 w-3", dir = "right" }: { className?: string; dir?: "right" | "left" }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden className={`${className} ${dir === "left" ? "rotate-180" : ""}`} fill="none">
      <path d="M1 6h9.5M6.5 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

// Opens the contact drawer, optionally preselecting what the visitor is interested in.
export function openContact(interest?: string) {
  window.dispatchEvent(new CustomEvent("rebellion:contact", { detail: interest ?? "" }));
}

const btnBase =
  "label group inline-flex h-9 items-center gap-6 px-3 transition-colors duration-300 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-1";
const btnTones = {
  rb: "bg-rb text-white hover:bg-char",
  dark: "bg-char text-white hover:bg-white hover:text-char",
  light: "bg-white text-char hover:bg-rb hover:text-white",
} as const;

type BtnProps = {
  children: ReactNode;
  tone?: keyof typeof btnTones;
  className?: string;
} & ({ href: string; external?: boolean; onClick?: never } | { onClick: () => void; href?: never; external?: never });

export function Btn({ children, tone = "rb", className = "", ...rest }: BtnProps) {
  const cls = `${btnBase} ${btnTones[tone]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <Arrow />
    </>
  );
  if ("onClick" in rest && rest.onClick) {
    return (
      <button type="button" onClick={rest.onClick} className={cls}>
        {inner}
      </button>
    );
  }
  const { href, external } = rest as { href: string; external?: boolean };
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

// Heading whose lines rise into place from behind a mask.
export function Lines({
  lines,
  className = "",
  as: Tag = "h2",
  delay = 0,
  id,
}: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "105%" }}
            animate={inView ? { y: "0%" } : undefined}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.08 }}
          >
            {/* Trailing space keeps words apart when the heading is read as plain text. */}
            {i < lines.length - 1 ? `${l} ` : l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// The files behind a plate, pre-rendered by scripts/render-plates.mjs.
export function plateSources(kind: PlateKind, seed: number, w: number, h: number) {
  const base = `/plates/${kind}-${seed}-${w}x${h}`;
  return { src: `${base}.webp`, srcSet: `${base}-half.webp ${w / 2}w, ${base}.webp ${w}w` };
}

// A generated monochrome image. `priority` is for the one at the top of a page.
export function Plate({
  kind,
  seed,
  w,
  h,
  className = "",
  alt = "",
  sizes = "100vw",
  priority = false,
}: {
  kind: PlateKind;
  seed: number;
  w: number;
  h: number;
  className?: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-[#9a9a9a] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...plateSources(kind, seed, w, h)}
        sizes={sizes}
        width={w}
        height={h}
        alt={alt}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

// A service photo filling its frame. Plain <img> with prepared sizes: the
// Cloudflare build does not resize images for next/image.
export function ServicePhoto({
  src,
  focus,
  sizes,
  className = "",
}: {
  src: string;
  focus: string;
  sizes: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={`${src.replace(".webp", "-800.webp")} 800w, ${src} 1536w`}
      sizes={sizes}
      alt=""
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      style={{ objectPosition: focus }}
    />
  );
}
