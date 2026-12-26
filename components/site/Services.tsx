"use client";

import { motion, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/site-content";
import { Arrow, Btn, EASE, Lines, Reveal, ServicePhoto } from "./ui";

type Service = (typeof services)[number];

function Card({
  s,
  i,
  on,
  onPick,
  hover = true,
  className = "",
}: {
  s: Service;
  i: number;
  on: boolean;
  onPick: () => void;
  hover?: boolean;
  className?: string;
}) {
  const tone = on ? "bg-rb text-white" : "bg-char text-white";
  return (
    <li className={`relative flex shrink-0 flex-col gap-1.5 ${className}`} onMouseEnter={hover ? onPick : undefined} onFocus={onPick}>
      <button
        type="button"
        onClick={onPick}
        aria-pressed={on}
        className="cut group relative flex aspect-[0.86] flex-col overflow-hidden bg-concrete p-5 text-left md:p-6"
      >
        <ServicePhoto
          src={s.image}
          focus={s.focus}
          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 70vw, 400px"
          className="transition-transform duration-[1200ms] ease-expo group-hover:scale-105"
        />
        {/* Orange wash on the active card, fading the photo toward the brand colour */}
        <span
          aria-hidden
          className={`absolute inset-0 bg-rb mix-blend-multiply transition-opacity duration-500 ${on ? "opacity-15" : "opacity-0"}`}
        />
        <span aria-hidden className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-white/70 to-transparent" />
        <span className="relative flex items-start justify-between gap-4 text-char">
          <span className="display max-w-[12ch] text-[15px] leading-[1.05] md:text-[17px]">{s.title}</span>
          <span className="label text-char/50">{String(i + 1).padStart(3, "0")}</span>
        </span>
      </button>
      <p className={`cut px-5 py-4 text-[10.5px] leading-[1.6] transition-colors duration-500 [--c:12px] md:px-6 ${tone}`}>{s.body}</p>
    </li>
  );
}

function Intro({ className = "", id }: { className?: string; id?: string }) {
  return (
    <div className={className}>
      <Lines
        id={id}
        lines={["Built to support", "every stage of", "your product."]}
        className="display text-[clamp(30px,3.3vw,58px)] text-char"
      />
      <Reveal className="mt-8" delay={0.2}>
        <p className="max-w-[320px] text-[11.5px] leading-[1.65] text-char">
          End-to-end technology services, from discovery and research to launch and long-term support.
        </p>
        <Btn href="/services" className="mt-6">
          All services
        </Btn>
      </Reveal>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });
  const rowRef = useRef<HTMLUListElement>(null);
  const bar = useMotionValue(0);
  const last = services.length - 1;

  // The row only moves when the visitor moves it: a sideways swipe or
  // trackpad gesture, Shift + wheel, or the arrow buttons. Scrolling down
  // the page never moves it.
  const step = () => {
    const el = rowRef.current;
    const card = el?.querySelector("li");
    return (card?.clientWidth ?? 1) + 8;
  };

  const onRowScroll = () => {
    const el = rowRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    bar.set(p);
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 });
    // At the far end the last card is active even if it cannot reach the left edge.
    setActive(p >= 0.99 ? last : Math.min(last, Math.round(el.scrollLeft / step())));
  };

  useEffect(() => {
    onRowScroll();
    const el = rowRef.current;
    if (!el) return;
    const ro = new ResizeObserver(onRowScroll);
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Arrows aim at the next or previous card start, so one click moves one card.
  const go = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll("li"));
    const max = el.scrollWidth - el.clientWidth;
    const stops = items.map((li) => Math.min(max, li.offsetLeft - items[0].offsetLeft));
    const now = el.scrollLeft;
    const left =
      dir > 0
        ? stops.find((x) => x > now + 4) ?? max
        : [...stops].reverse().find((x) => x < now - 4) ?? 0;
    el.scrollTo({ left, behavior: "smooth" });
  };

  const counter = (
    <span className="label tabular-nums text-char">
      {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
    </span>
  );

  const navBtn = "flex h-9 w-9 items-center justify-center border border-char/25 text-char transition-colors hover:bg-char hover:text-white disabled:pointer-events-none disabled:opacity-30";

  return (
    <section id="services" aria-label="Services" className="relative scroll-mt-4 bg-char">
      {/* Paper sheet whose top edge steps down, as in the reference */}
      <div className="relative bg-paper [clip-path:polygon(0_0,34%_0,37%_44px,100%_44px,100%_100%,0_100%)] lg:[clip-path:polygon(0_0,34%_0,37%_56px,100%_56px,100%_100%,0_100%)]">
        <div className="lg:flex">
          <div className="flex flex-col justify-between px-5 pb-10 pt-20 md:px-8 lg:w-[37.5%] lg:shrink-0 lg:border-r lg:border-char/15 lg:pb-12 lg:pt-32">
            <Intro id="services-title" />
            {/* Desktop controls */}
            <div className="mt-16 hidden items-center gap-4 lg:flex">
              {counter}
              <span className="relative h-px flex-1 bg-char/15">
                <motion.span className="absolute inset-0 origin-left bg-rb" style={{ scaleX: bar }} />
              </span>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous service" className={navBtn}>
                  <Arrow dir="left" />
                </button>
                <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Next service" className={navBtn}>
                  <Arrow />
                </button>
              </div>
            </div>
          </div>

          <div className="relative min-w-0 lg:flex-1 lg:pb-12 lg:pt-32">
            <motion.ul
              ref={rowRef}
              onScroll={onRowScroll}
              className="no-scrollbar flex touch-pan-x touch-pan-y snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain scroll-px-4 px-4 pb-4 md:scroll-px-6 md:px-6"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
              aria-label="Services"
            >
              {services.map((s, i) => (
                <Card
                  key={s.id}
                  s={s}
                  i={i}
                  on={active === i}
                  onPick={() => setActive(i)}
                  hover={false}
                  className="w-[78vw] snap-start sm:w-[46vw] lg:w-[min(28vw,58vh)]"
                />
              ))}
            </motion.ul>
          </div>
        </div>

        {/* Phones and tablets: counter under the row */}
        <div className="flex items-center gap-4 px-5 pb-10 pt-2 md:px-8 lg:hidden">
          {counter}
          <span className="label text-char/50">Swipe →</span>
        </div>
      </div>
    </section>
  );
}
