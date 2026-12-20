"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/site-content";
import { EASE, Lines, Reveal } from "./ui";

type Service = (typeof services)[number];

// Page scroll (px) spent per pixel of sideways card travel on desktop.
const SCROLL_PER_PX = 1.5;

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
        <Image
          src={s.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 78vw"
          className="object-cover transition-transform duration-[1200ms] ease-expo group-hover:scale-105"
          style={{ objectPosition: s.focus }}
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
      </Reveal>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [shift, setShift] = useState(0);

  // How far the row has to travel so the last card ends at the right edge.
  // The pinned section is exactly that much taller than the screen, so each
  // pixel scrolled moves the row one pixel and the page lets go the moment
  // the last card arrives.
  useEffect(() => {
    const measure = () => {
      const v = viewRef.current, t = trackRef.current;
      if (!v || !t) return;
      const last = t.lastElementChild as HTMLElement | null;
      const pad = parseFloat(getComputedStyle(t).paddingRight) || 0;
      const end = last ? last.offsetLeft + last.offsetWidth + pad : t.scrollWidth;
      setShift(Math.max(0, Math.round(end - v.clientWidth)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewRef.current) ro.observe(viewRef.current);
    trackRef.current?.querySelectorAll("li").forEach((li) => ro.observe(li));
    window.addEventListener("load", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("load", measure);
    };
  }, []);

  // Desktop: scrolling down through the pinned section moves the row sideways.
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  const shiftMV = useMotionValue(0);
  useEffect(() => shiftMV.set(shift), [shift, shiftMV]);
  const x = useTransform([scrollYProgress, shiftMV], ([p, d]: number[]) => -Math.min(1, Math.max(0, p)) * d);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1], { clamp: true });
  const last = services.length - 1;
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const t = Math.min(1, Math.max(0, p));
    setActive(Math.min(last, Math.round(t * last)));
  });

  // Phones and tablets: a swipeable row; the card at the left edge is active.
  const swipeRef = useRef<HTMLUListElement>(null);
  const onSwipe = () => {
    const el = swipeRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = (card?.clientWidth ?? 1) + 8;
    setActive(Math.min(services.length - 1, Math.round(el.scrollLeft / w)));
  };

  return (
    <section id="services" aria-label="Services" className="relative scroll-mt-4 bg-char">
      {/* Paper sheet whose top edge steps down, as in the reference */}
      <div className="relative bg-paper [clip-path:polygon(0_0,34%_0,37%_44px,100%_44px,100%_100%,0_100%)] lg:[clip-path:polygon(0_0,34%_0,37%_56px,100%_56px,100%_100%,0_100%)]">
        {/* ── Desktop: pinned, scroll moves the row left to right ── */}
        <div
          ref={pinRef}
          className="relative hidden h-[300vh] lg:block"
          style={shift ? { height: `calc(100vh + ${Math.round(shift * SCROLL_PER_PX)}px)` } : undefined}
        >
          <div className="sticky top-0 flex h-screen overflow-hidden">
            <div className="relative flex w-[37.5%] shrink-0 flex-col justify-between border-r border-char/15 px-8 pb-10 pt-32">
              <Intro id="services-title" />
              <div className="flex items-center gap-4">
                <span className="label tabular-nums text-char">
                  {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                </span>
                <span className="relative h-px flex-1 bg-char/15">
                  <motion.span className="absolute inset-0 origin-left bg-rb" style={{ scaleX: bar }} />
                </span>
                <span className="label text-char/50">Scroll</span>
              </div>
            </div>
            <div ref={viewRef} className="relative min-w-0 flex-1 overflow-hidden">
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-char/15" />
              <motion.ul ref={trackRef} style={{ x }} className="flex h-full items-center gap-2 px-6 pt-16">
                {services.map((s, i) => (
                  <Card
                    key={s.id}
                    s={s}
                    i={i}
                    on={active === i}
                    onPick={() => setActive(i)}
                    hover={false}
                    className="w-[min(28vw,58vh)]"
                  />
                ))}
              </motion.ul>
            </div>
          </div>
        </div>

        {/* ── Phones and tablets: swipe sideways ── */}
        <div className="lg:hidden">
          <Intro id="services-title-sm" className="px-5 pb-10 pt-20 md:px-8" />
          <motion.ul
            ref={swipeRef}
            onScroll={onSwipe}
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
                className="w-[78vw] snap-start sm:w-[46vw]"
              />
            ))}
          </motion.ul>
          <div className="flex items-center gap-4 px-5 pb-10 pt-2 md:px-8">
            <span className="label tabular-nums text-char">
              {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
            </span>
            <span className="label text-char/50">Swipe →</span>
          </div>
        </div>
      </div>
    </section>
  );
}
