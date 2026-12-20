"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FOUNDED, LOCATION } from "@/lib/site-content";
import TouchLogo from "./TouchLogo";
import { EASE, Lines, Plate } from "./ui";

// Orange panel outline from the reference: a diagonal rising from the
// headline band, and a notch cut out of the bottom-right corner.
const PANEL =
  "polygon(0 58%, 33% 24%, 100% 24%, 100% 89%, 47% 89%, 36% 100%, 0 100%)";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative bg-char">
      {/* ── Desktop: one composed frame ── */}
      <div className="relative hidden h-[max(100svh,680px)] overflow-hidden lg:block">
        {/* Photo plate across the top */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[58%] overflow-hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.3, ease: EASE }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ y: imgY }}
            initial={{ scale: 1.18 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease: EASE }}
          >
            <Plate kind="monolith" seed={11} w={1800} h={900} className="grain h-full w-full" alt="Concrete monoliths against an overcast sky" />
          </motion.div>
        </motion.div>

        {/* Paper block holding the headline */}
        <div className="absolute bottom-0 left-0 h-[42%] w-[62.5%] bg-paper" />

        {/* Hairline grid */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <motion.span
            className="absolute left-[62.5%] top-0 h-full w-px origin-top bg-white/40"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.4 }}
          />
          <motion.span
            className="absolute left-0 top-[24%] h-px w-full origin-left bg-white/40"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
          />
        </div>

        {/* Orange panel */}
        <motion.div
          className="absolute right-0 top-0 h-full w-[37.5%]"
          style={{ y: panelY }}
          initial={{ x: "100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
        >
          <div className="absolute inset-0 bg-rb" style={{ clipPath: PANEL }} />
          <div className="relative h-full text-char">
            <div className="label absolute left-[40%] right-8 top-[calc(24%+20px)] flex justify-between">
              <span>{LOCATION}</span>
              <span>Est.{FOUNDED}</span>
            </div>
            <span aria-hidden className="absolute left-0 top-[58%] h-px w-full bg-char/20" />
            <p className="absolute left-8 right-8 top-[calc(58%+24px)] max-w-[380px] text-[12px] leading-[1.6]">
              One engineering team across fintech, climate, blockchain, payments and research. Services and
              products, built and shipped to the same standard.
            </p>
            <span className="label absolute bottom-6 left-8">01.A</span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.div
          className="absolute left-8 top-8 text-rb"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.8 }}
        >
          <TouchLogo className="w-[clamp(220px,22vw,390px)]" tone="char" />
        </motion.div>

        {/* Headline */}
        <div className="absolute bottom-0 left-0 flex h-[42%] w-[62.5%] flex-col justify-between px-8 pb-6 pt-9">
          <Lines
            as="h1"
            id="hero-title"
            delay={0.7}
            lines={["Driving technology", "for mankind."]}
            className="display text-[clamp(34px,3.5vw,64px)] text-char"
          />
          <div className="flex items-end justify-between gap-6">
            <motion.p
              className="max-w-[440px] text-[11.5px] leading-[1.6] text-char"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              From offline payments to climate traceability, Rebellion designs, builds and runs technology that
              people rely on, for businesses and communities alike.
            </motion.p>
            <span className="label text-char">Vol.01</span>
          </div>
        </div>
      </div>

      {/* ── Mobile and tablet: stacked ── */}
      <div className="lg:hidden">
        <div className="relative h-[56svh] min-h-[380px] overflow-hidden">
          <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2, ease: EASE }}>
            <Plate kind="monolith" seed={11} w={1100} h={900} className="grain h-full w-full" alt="Concrete monoliths against an overcast sky" />
          </motion.div>
          <TouchLogo className="!absolute left-4 top-[25px] w-[132px] text-rb sm:left-5 sm:w-[176px]" tone="char" />
          <div className="label absolute bottom-0 right-0 flex w-[64%] justify-between bg-rb px-5 py-4 text-char [clip-path:polygon(28px_0,100%_0,100%_100%,0_100%,0_28px)]">
            <span>{LOCATION}</span>
            <span>Est.{FOUNDED}</span>
          </div>
        </div>
        <div className="bg-paper px-5 pb-8 pt-8">
          <Lines as="h1" lines={["Driving technology", "for mankind."]} className="display text-[clamp(30px,8.6vw,52px)] text-char" />
          <p className="mt-6 max-w-md text-[12px] leading-[1.6] text-char">
            From offline payments to climate traceability, Rebellion designs, builds and runs technology that
            people rely on, for businesses and communities alike.
          </p>
        </div>
        <div className="bg-rb px-5 pb-10 pt-6 text-char [clip-path:polygon(0_0,100%_0,100%_calc(100%-36px),calc(100%-36px)_100%,0_100%)]">
          <p className="max-w-md text-[12px] leading-[1.6]">
            One engineering team across fintech, climate, blockchain, payments and research. Services and
            products, built and shipped to the same standard.
          </p>
          <span className="label mt-8 block">01.A</span>
        </div>
      </div>
    </section>
  );
}
