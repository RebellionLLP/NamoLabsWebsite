"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  CONTACT_EMAIL,
  FOUNDED,
  LOCATION,
  principles,
  sectors,
  services,
  stats,
} from "@/lib/site-content";
import { Btn, EASE, Lines, Plate, Reveal, openContact } from "./ui";
import Cta from "./Cta";

export default function AboutView() {
  return (
    <div className="bg-char text-white">
      {/* ── Opening frame ── */}
      <section aria-labelledby="about-title" className="relative overflow-hidden bg-char">
        <div className="relative min-h-[540px] lg:min-h-[680px]">
          <div className="absolute inset-0">
            <Plate
              kind="monolith"
              seed={19}
              w={1800}
              h={900}
              priority
              sizes="(min-width: 1024px) 100vw, 450px"
              className="grain h-full w-full opacity-55"
              alt="Architectural monoliths against an overcast sky"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-char/60 via-char/50 to-char" />
          </div>

          {/* Hairline grid */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
            <span className="absolute left-[62.5%] top-0 h-full w-px bg-white/20" />
            <span className="absolute left-0 top-[24%] h-px w-full bg-white/20" />
          </div>

          {/* Top-left wordmark */}
          <div className="relative z-10 px-5 pt-6 md:px-8 md:pt-8">
            <Link href="/" aria-label="Rebellion home" className="inline-block text-rb transition-opacity hover:opacity-85">
              <span className="logo-name w-[132px] sm:w-[176px] lg:w-[240px]" />
            </Link>
          </div>

          {/* Main hero content */}
          <div className="relative z-10 grid gap-10 px-5 pb-16 pt-24 md:px-8 lg:grid-cols-[62.5%_1fr] lg:items-end lg:gap-0 lg:pb-20 lg:pt-36">
            <div className="lg:pr-12">
              <p className="label text-rb">About Us · 01</p>
              <Lines
                as="h1"
                id="about-title"
                lines={["Technology built", "to endure for", "mankind."]}
                className="display mt-5 text-[clamp(36px,4.8vw,76px)] text-white"
              />
            </div>

            <div className="lg:pl-8">
              <div className="label flex items-center justify-between border-b border-white/20 pb-3 text-white/60">
                <span>{LOCATION}</span>
                <span>Est.{FOUNDED}</span>
              </div>
              <p className="mt-5 max-w-[400px] text-[12px] leading-[1.7] text-white/80">
                Rebellion is a technology services and product company founded in {FOUNDED} in Tamil Nadu, India.
                We design, engineer and run systems across fintech, climate, blockchain, payments and applied
                research — shipping our own products alongside the platforms we build for partners.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Btn onClick={() => openContact()}>Work with us</Btn>
                <Btn tone="light" href="/products">
                  View our work
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Who we are & numbers ── */}
      <section aria-labelledby="who-title" className="bg-paper px-5 py-16 text-char md:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[37.5%_1fr] lg:gap-12">
          <div>
            <p className="label text-rb">Who We Are · 02</p>
            <Lines
              id="who-title"
              lines={["Services and", "products, one", "standard."]}
              className="display mt-4 text-[clamp(28px,3.2vw,52px)] text-char"
            />
          </div>

          <div className="space-y-6 text-[12.5px] leading-[1.8] text-char/85">
            <p>
              Most teams split into agencies that hand off code or product companies that never see how their work
              holds up across different industries. Rebellion operates as one engineering group doing both: we
              partner with businesses, institutions and communities to build critical systems, and we apply the
              same discipline to products of our own.
            </p>
            <p>
              Our portfolio includes{" "}
              <a
                href="https://www.tierratrace.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-char underline decoration-rb underline-offset-4 hover:text-rb"
              >
                TierraTrace
              </a>
              , built for land, supply-chain and climate traceability, and <strong>BluPay</strong>, built for
              offline payments when networks drop out. Both grew out of the same conviction: useful technology
              should work reliably in real-world conditions, not only in ideal ones.
            </p>

            {/* Key facts strip */}
            <ul className="grid grid-cols-2 gap-2 pt-4 sm:grid-cols-4">
              {stats.map((s, i) => (
                <motion.li
                  key={s.label}
                  className="cut flex flex-col justify-between bg-char p-4 text-white md:p-5"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
                >
                  <span className="display text-[clamp(24px,2.4vw,36px)] text-rb">
                    {"text" in s ? s.text : String(s.value).padStart(s.digits!, "0")}
                  </span>
                  <span className="mt-4 text-[10.5px] leading-[1.4] text-white/75">{s.label}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Focus & capabilities ── */}
      <section aria-labelledby="focus-title" className="bg-char px-5 py-16 text-white md:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="label text-rb">What We Do · 03</p>
            <Lines
              id="focus-title"
              lines={["Five sectors,", "four practices."]}
              className="display mt-4 text-[clamp(28px,3.2vw,52px)] text-white"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {sectors.map((sector) => (
              <span
                key={sector.id}
                className="label border border-white/20 px-3 py-2 text-white/80"
              >
                {sector.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal
              key={service.id}
              delay={i * 0.06}
              className="cut blueprint flex min-h-[220px] flex-col justify-between border border-white/15 bg-char p-6"
            >
              <span className="label text-rb">0{i + 1}</span>
              <div className="mt-8">
                <h3 className="display text-[20px] text-white">{service.title}</h3>
                <p className="mt-3 text-[11.5px] leading-[1.65] text-white/70">{service.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Principles ── */}
      <section aria-labelledby="about-principles-title" className="bg-concrete px-5 py-16 text-char md:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-char/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="label text-rb">How We Work · 04</p>
            <Lines
              id="about-principles-title"
              lines={["The principles", "behind every build."]}
              className="display mt-4 text-[clamp(28px,3.2vw,52px)] text-char"
            />
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="label text-char underline underline-offset-4 hover:text-rb"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.06}
              className="cut-br flex flex-col justify-between bg-paper p-6 [--c:36px] md:p-8"
            >
              <span className="label text-rb">0{i + 1}</span>
              <div className="mt-6">
                <h3 className="display text-[22px] text-char">{p.title}</h3>
                <p className="mt-3 max-w-md text-[12px] leading-[1.7] text-char/80">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Closing CTA flowing into shared Footer ── */}
      <Cta />
    </div>
  );
}
