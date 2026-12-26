"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { work, type WorkItem } from "@/lib/site-content";
import { Arrow, Btn, EASE, Lines, Plate, openContact } from "./ui";

function Card({ item, index }: { item: WorkItem; index: number }) {
  const body = (
    <>
      <span className="relative block aspect-[1.55] overflow-hidden">
        <Plate
          kind={item.plate}
          seed={70 + index}
          w={1000}
          h={700}
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 58vw, 86vw"
          className="grain h-full w-full transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.06]"
        />
        <span className="label absolute left-4 top-4 bg-white px-3 py-2 text-char">{item.tag}</span>
      </span>
      {/* Title strip with the diagonal cut into the image */}
      <span className="relative -mt-14 flex h-14 items-end">
        <span className="relative z-10 flex h-14 w-[72%] items-center bg-paper pl-4 pr-10 [clip-path:polygon(0_0,calc(100%-28px)_0,100%_100%,0_100%)]">
          <span className="display truncate text-[16px] text-char md:text-[19px]">{item.title}</span>
        </span>
        <span className="absolute bottom-3 right-4 z-10 grid h-8 w-8 place-items-center bg-rb text-white transition-transform duration-500 ease-expo group-hover:rotate-90">
          <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
      </span>
      <span className="mt-3 block px-1 text-[11px] leading-[1.6] text-char/70">{item.body}</span>
    </>
  );
  const cls = "group block w-full text-left";
  if (item.external)
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {body}
      </a>
    );
  return (
    <Link href={item.href} className={cls}>
      {body}
    </Link>
  );
}

export default function Work() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 400) + 2), behavior: "smooth" });
  };

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-4 border-t border-char/15 bg-paper pb-16 pt-16 text-char lg:pb-24 lg:pt-24">
      <div className="flex flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between md:px-8">
        <Lines
          id="work-title"
          lines={["Technology built to", "perform for decades."]}
          className="display text-[clamp(30px,3.3vw,58px)]"
        />
        <Btn onClick={() => openContact()} className="self-start sm:self-auto">
          Talk to us
        </Btn>
      </div>

      <motion.ul
        ref={track}
        onScroll={sync}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-[2px] overflow-x-auto"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.1, ease: EASE }}
        aria-label="Products and sectors"
      >
        {work.map((item, i) => (
          <li key={item.title} className="w-[86vw] shrink-0 snap-start sm:w-[58vw] lg:w-[39.5vw]">
            <Card item={item} index={i} />
          </li>
        ))}
      </motion.ul>

      <div className="mt-6 flex gap-2 px-5 md:px-8">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={edge.start}
          aria-label="Previous"
          className="grid h-8 w-8 place-items-center bg-char text-white transition-colors hover:bg-rb disabled:opacity-30"
        >
          <Arrow dir="left" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={edge.end}
          aria-label="Next"
          className="grid h-8 w-8 place-items-center bg-char text-white transition-colors hover:bg-rb disabled:opacity-30"
        >
          <Arrow />
        </button>
      </div>
    </section>
  );
}
