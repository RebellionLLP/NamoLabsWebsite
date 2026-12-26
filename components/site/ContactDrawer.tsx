"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, interests } from "@/lib/site-content";
import ContactForm from "./ContactForm";
import { EASE } from "./ui";

// Contact form in a side drawer. Opens from any "Contact" button, from links
// to /#contact, and posts to the existing /api/contact route.
export default function ContactDrawer() {
  const [open, setOpen] = useState(false);
  const [interest, setInterest] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = useCallback((topic?: string) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setInterest(topic && (interests as readonly string[]).includes(topic) ? topic : "");
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    if (window.location.hash === "#contact") history.replaceState(null, "", window.location.pathname);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    const onEvt = (e: Event) => show((e as CustomEvent<string>).detail);
    const onHash = () => window.location.hash === "#contact" && show();
    window.addEventListener("rebellion:contact", onEvt);
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => {
      window.removeEventListener("rebellion:contact", onEvt);
      window.removeEventListener("hashchange", onHash);
    };
  }, [show]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => panelRef.current?.querySelector<HTMLElement>("input,select,textarea")?.focus(), 450);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <div id="contact" className="fixed inset-0 z-[70]">
          <motion.button
            type="button"
            aria-label="Close contact form"
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 cursor-default bg-char/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col overflow-y-auto bg-paper text-char"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="flex items-start justify-between bg-rb px-6 pb-8 pt-6 [clip-path:polygon(0_0,100%_0,100%_100%,40px_100%,0_calc(100%-40px))] md:px-8">
              <div>
                <p className="label">Contact</p>
                <h2 id="contact-title" className="display mt-8 text-[clamp(30px,4vw,44px)]">
                  Let&apos;s build
                  <br />
                  what&apos;s next.
                </h2>
              </div>
              <button type="button" onClick={close} className="label flex h-8 items-center gap-3 bg-char px-3 text-white hover:bg-white hover:text-char">
                Close
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
                  <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-5 px-6 pb-8 pt-8 md:px-8">
              <ContactForm initialInterest={interest} onNavigate={close} />
              <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-char/15 pt-6 text-[11.5px]">
                <div>
                  <dt className="label text-char/50">Email</dt>
                  <dd className="mt-2">
                    <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-rb">
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label text-char/50">Phone</dt>
                  <dd className="mt-2">
                    <a href={`tel:${CONTACT_PHONE_HREF}`} className="hover:text-rb">
                      {CONTACT_PHONE}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
