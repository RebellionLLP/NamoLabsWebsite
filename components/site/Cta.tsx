"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Btn, EASE, Lines, Plate, openContact } from "./ui";

export default function Cta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} aria-labelledby="cta-title" className="relative overflow-hidden bg-char text-white">
      <motion.div className="absolute inset-[-14%_0]" style={{ y }}>
        <Plate kind="towers" seed={5} w={1800} h={1000} sizes="(min-width: 1024px) 100vw, 1400px" className="grain h-full w-full" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20" />

      {/* Hairline grid */}
      <motion.span
        aria-hidden
        className="absolute left-0 top-[50%] hidden h-px w-full origin-left bg-white/25 lg:block"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      <motion.span
        aria-hidden
        className="absolute left-[37.5%] top-0 hidden h-full w-px origin-top bg-white/25 lg:block"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
      />

      <div className="relative grid min-h-[640px] gap-16 px-5 pb-28 pt-14 md:px-8 lg:min-h-[min(100svh,760px)] lg:grid-cols-[37.5%_1fr] lg:gap-0 lg:pb-32">
        <Lines
          as="p"
          lines={["Partner with a team", "committed to quality,", "security and long-term", "value, from first idea", "to launch and beyond."]}
          className="display text-[15px] leading-[1.15] md:text-[17px]"
        />
        <div className="flex flex-col justify-end lg:justify-center lg:pl-8 lg:pt-[18%]">
          <Lines
            id="cta-title"
            lines={["Build with technology", "made for mankind"]}
            className="display text-[clamp(32px,3.6vw,64px)]"
            delay={0.1}
          />
          <div className="mt-8">
            <Btn onClick={() => openContact()}>Request a consultation</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
