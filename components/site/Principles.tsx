"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { principles } from "@/lib/site-content";
import { EASE, Lines, Plate } from "./ui";

export default function Principles() {
  const [open, setOpen] = useState(0);

  return (
    <section id="principles" aria-labelledby="principles-title" className="scroll-mt-4 border-t border-char/15 bg-paper text-char">
      <div className="grid lg:grid-cols-2">
        <div className="px-5 pb-8 pt-16 md:px-8 lg:pb-24 lg:pt-28">
          <Lines
            id="principles-title"
            lines={["Every product", "guided by proven", "principles."]}
            className="display text-[clamp(30px,3.3vw,58px)]"
          />
        </div>

        <ul className="border-char/15 pb-16 lg:border-l lg:pb-24 lg:pt-16">
          {principles.map((p, i) => {
            const on = open === i;
            return (
              <li key={p.title} className="border-b border-char/15 last:border-b-0">
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`principle-${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="group flex w-full items-center justify-between gap-6 px-5 py-6 text-left md:px-8"
                  >
                    <span className="display text-[17px] transition-colors group-hover:text-rb md:text-[20px]">{p.title}</span>
                    <span aria-hidden className="relative h-4 w-4 shrink-0">
                      <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                      <span
                        className={`absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-500 ease-expo ${on ? "scale-y-0" : ""}`}
                      />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`principle-${i}`}
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-6 px-5 pb-8 sm:flex-row sm:justify-between md:px-8">
                        <p className="max-w-[300px] text-[11.5px] leading-[1.65]">{p.body}</p>
                        <motion.div
                          initial={{ clipPath: "inset(0 0 100% 0)" }}
                          animate={{ clipPath: "inset(0 0 0% 0)" }}
                          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
                          className="shrink-0"
                        >
                          <Plate
                            kind={p.plate}
                            seed={40 + i}
                            w={520}
                            h={520}
                            sizes="208px"
                            className="grain h-44 w-44 [clip-path:polygon(0_0,100%_0,100%_100%,14%_100%,0_88%)] md:h-48 md:w-52"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
