"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, TAGLINE, menu, sectors } from "@/lib/site-content";
import { Arrow, openContact } from "./ui";

// Floating Menu and Contact buttons (top-right, as in the reference) plus the
// full-screen menu they open.
export default function Menu() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const trigger = triggerRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <div className="fixed right-4 top-4 z-50 flex items-center gap-2 md:right-8 md:top-8 lg:left-[calc(62.5%+32px)] lg:justify-between">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="site-menu"
          className="label group flex h-8 items-center gap-3 bg-rb px-3 text-char ring-1 ring-char/25 transition-colors hover:bg-char hover:text-white"
        >
          Menu
          <span aria-hidden className="flex w-5 flex-col gap-[3px] sm:w-6">
            <span className="h-px w-full bg-current transition-transform group-hover:translate-x-1" />
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current transition-transform group-hover:-translate-x-1" />
          </span>
        </button>
        <button
          type="button"
          onClick={() => openContact()}
          className="label group flex h-8 items-center gap-3 bg-white px-3 text-char ring-1 ring-char/10 sm:gap-6 md:gap-10 transition-colors hover:bg-rb hover:text-white"
        >
          Contact
          <Arrow className="h-3 w-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {/* Always rendered, so the main navigation is in the server HTML. While
          closed, visibility:hidden keeps it out of the tab order and away
          from screen readers. */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed inset-0 z-[60] overflow-y-auto bg-char text-white [transition:clip-path_800ms_cubic-bezier(0.16,1,0.3,1),visibility_0s] motion-reduce:!delay-0 ${
          open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)] [transition-delay:0s,800ms]"
        }`}
      >
            <div className="flex min-h-full flex-col px-5 pb-8 pt-5 md:px-8 md:pt-8">
              <div className="flex items-start justify-between">
                <Link href="/" onClick={() => setOpen(false)} aria-label="Rebellion home">
                  <span className="logo-word w-[180px] text-white md:w-[240px]" />
                </Link>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="label flex h-8 items-center gap-4 bg-rb px-3 text-char hover:bg-white"
                >
                  Close
                  <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
                    <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Main" className="mt-16 grid gap-12 md:grid-cols-3 lg:mt-24">
                {menu.map((group, gi) => (
                  <div key={group.heading}>
                    <p className="label border-b border-white/15 pb-3 text-white/50">{group.heading}</p>
                    <ul className="mt-4">
                      {group.links.map((l, i) => {
                        const cls =
                          "display group flex items-center justify-between py-1.5 text-[28px] transition-colors hover:text-rb md:text-[clamp(26px,2.6vw,44px)]";
                        const inner = (
                          <>
                            <span>{l.label}</span>
                            <span aria-hidden className="label text-white/0 transition-colors group-hover:text-rb">
                              {l.external ? "↗" : "→"}
                            </span>
                          </>
                        );
                        return (
                          <li
                            key={l.label}
                            className={`transition duration-700 ease-expo motion-reduce:!delay-0 ${
                              open ? "translate-y-0 opacity-100" : "translate-y-[30px] opacity-0"
                            }`}
                            style={{ transitionDelay: open ? `${300 + gi * 80 + i * 40}ms` : "0ms" }}
                          >
                            {l.external ? (
                              <a href={l.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={() => setOpen(false)}>
                                {inner}
                              </a>
                            ) : (
                              <Link href={l.href} className={cls} onClick={() => setOpen(false)}>
                                {inner}
                              </Link>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </nav>

              <div className="mt-auto grid gap-6 border-t border-white/15 pt-6 md:grid-cols-[1fr_auto] md:items-end">
                <p className="display text-[clamp(26px,3.4vw,56px)] text-rb">{TAGLINE}.</p>
                <div className="text-[11.5px] text-white/60 md:text-right">
                  <p>{sectors.map((s) => s.name).join(" · ")}</p>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block text-white hover:text-rb">
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>
      </div>
    </>
  );
}
