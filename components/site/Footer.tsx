"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, TAGLINE, footerLinks, socials } from "@/lib/site-content";
import TouchLogo from "./TouchLogo";
import { Btn, EASE, Lines, openContact } from "./ui";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 -mt-12 bg-transparent text-char lg:-mt-14">
      <div className="relative bg-rb [clip-path:polygon(0_0,36%_0,38.5%_48px,100%_48px,100%_100%,0_100%)] lg:[clip-path:polygon(0_0,34.5%_0,37.5%_56px,100%_56px,100%_100%,0_100%)]">
        <div className="grid lg:grid-cols-[37.5%_1fr]">
          {/* Left: statement, contact, mark */}
          <div className="flex flex-col border-char/25 px-5 pb-8 pt-14 md:px-8 lg:min-h-[640px] lg:border-r lg:pt-16">
            <Lines
              as="p"
              lines={["Building stronger", "foundations for", "businesses, communities", "and future growth."]}
              className="display text-[15px] leading-[1.15] md:text-[17px]"
            />
            <div className="mt-6">
              <Btn tone="dark" onClick={() => openContact()}>
                Get in touch
              </Btn>
            </div>
            <dl className="mt-10 space-y-1 text-[11.5px]">
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="underline-offset-4 hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Phone</dt>
                <dd>
                  <a href={`tel:${CONTACT_PHONE_HREF}`} className="underline-offset-4 hover:underline">
                    {CONTACT_PHONE}
                  </a>
                </dd>
              </div>
            </dl>
            <motion.div
              className="mt-16 w-[min(100%,460px)] text-char lg:mt-auto"
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE }}
            >
              <TouchLogo tone="paper" />
            </motion.div>
          </div>

          {/* Right: navigation */}
          <div className="flex flex-col px-5 pb-8 pt-8 md:px-8 lg:pl-[20%] lg:pt-24">
            <nav aria-label="Footer">
              <ul>
                {footerLinks.map((l, i) => {
                  const cls =
                    "display group flex items-center justify-between border-b border-char/25 py-2.5 text-[20px] transition-colors hover:text-white md:text-[22px]";
                  const inner = (
                    <>
                      <span className="transition-transform duration-500 ease-expo group-hover:translate-x-2">{l.label}</span>
                      <span aria-hidden className="label opacity-0 transition-opacity group-hover:opacity-100">
                        {l.external ? "↗" : "→"}
                      </span>
                    </>
                  );
                  return (
                    <motion.li
                      key={l.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
                    >
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
                          {inner}
                        </a>
                      ) : (
                        <Link href={l.href} className={cls}>
                          {inner}
                        </Link>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
            <ul className="mt-6 flex gap-2" aria-label="Social">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="label grid h-6 min-w-6 place-items-center bg-char px-1 text-[9px] text-rb transition-colors hover:bg-white hover:text-char"
                  >
                    {s.short}
                  </a>
                </li>
              ))}
            </ul>

            <div className="label mt-auto flex flex-col gap-4 pt-20 text-[9.5px] sm:flex-row sm:items-center sm:justify-between">
              <span>
                © {year} Rebellion LLP. {TAGLINE}.
              </span>
              <span className="flex gap-8">
                <Link href="/privacy" className="hover:text-white">
                  Privacy policy
                </Link>
                <Link href="/terms" className="hover:text-white">
                  Terms &amp; conditions
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
