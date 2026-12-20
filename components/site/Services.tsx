"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/site-content";
import { EASE, Lines, Reveal } from "./ui";

type IconKind = (typeof services)[number]["icon"];

// Line icons drawn stroke by stroke when the card scrolls into view.
function Icon({ kind }: { kind: IconKind }) {
  const draw = {
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true },
  };
  const t = (i: number) => ({ duration: 1.4, ease: EASE, delay: 0.2 + i * 0.12 });
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6 } as const;

  if (kind === "orbit")
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden {...common}>
        {[[38, 38], [82, 38], [38, 82], [82, 82]].map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r={18} {...draw} transition={t(i)} />
        ))}
        <motion.circle cx={60} cy={60} r={33} {...draw} transition={t(4)} />
        <motion.path d="M34 34 L86 86 M86 34 L34 86" {...draw} transition={t(5)} />
      </svg>
    );
  if (kind === "stack")
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden {...common}>
        {[0, 1, 2, 3].map((i) => {
          const o = i * 8;
          return (
            <motion.path
              key={i}
              d={`M${22 + o} ${18 + o / 2} h10 v${84 - o} h-10 Z M${98 - o} ${18 + o / 2} h-10 v${84 - o} h10 Z`}
              {...draw}
              transition={t(i)}
            />
          );
        })}
        <motion.rect x={50} y={48} width={20} height={24} {...draw} transition={t(4)} />
        <motion.path d="M54 60 h12" {...draw} transition={t(5)} />
      </svg>
    );
  if (kind === "blocks")
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden {...common}>
        <motion.path d="M14 100 H106" {...draw} transition={t(0)} />
        <motion.path d="M48 100 V26 H72 V100 M60 26 V100" {...draw} transition={t(1)} />
        <motion.path d="M30 100 V54 H48 M36 54 V100 M42 54 V100" {...draw} transition={t(2)} />
        <motion.path d="M90 100 V54 H72 M84 54 V100 M78 54 V100" {...draw} transition={t(3)} />
        <motion.path d="M20 100 V70 H30 M100 100 V70 H90" {...draw} transition={t(4)} />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden {...common}>
      <motion.path d="M60 18 V102 M18 60 H102" {...draw} transition={t(0)} />
      <motion.path
        d="M26 56v8 M34 56v8 M42 56v8 M50 56v8 M70 56v8 M78 56v8 M86 56v8 M94 56v8 M56 26h8 M56 36h8 M56 46h8 M56 74h8 M56 84h8 M56 94h8"
        {...draw}
        transition={t(1)}
      />
      {[[36, 34], [86, 40], [40, 82], [90, 88]].map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r={5} {...draw} transition={t(2 + i)} />
      ))}
    </svg>
  );
}

type Service = (typeof services)[number];

function Card({ s, i, on, onPick, className = "" }: { s: Service; i: number; on: boolean; onPick: () => void; className?: string }) {
  const tone = on ? "bg-rb text-white" : "bg-char text-white";
  return (
    <li className={`relative flex shrink-0 flex-col gap-1.5 ${className}`} onMouseEnter={onPick} onFocus={onPick}>
      <button
        type="button"
        onClick={onPick}
        aria-pressed={on}
        className={`cut group relative flex aspect-[0.86] flex-col p-5 text-left transition-colors duration-500 md:p-6 ${tone}`}
      >
        <span aria-hidden className="blueprint absolute inset-x-5 bottom-5 top-[22%] opacity-70" />
        <span className="flex items-start justify-between gap-4">
          <span className="display max-w-[12ch] text-[15px] leading-[1.05] md:text-[17px]">{s.title}</span>
          <span className="label text-white/40">{String(i + 1).padStart(3, "0")}</span>
        </span>
        <span className="relative m-auto transition-transform duration-700 ease-expo group-hover:scale-110">
          <Icon kind={s.icon} />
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
  useEffect(() => {
    const measure = () => {
      const v = viewRef.current, t = trackRef.current;
      if (v && t) setShift(Math.max(0, t.scrollWidth - v.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewRef.current) ro.observe(viewRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, []);

  // Desktop: scrolling down through the pinned section moves the row sideways.
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -shift], { clamp: true });
  const bar = useTransform(scrollYProgress, [0.04, 0.96], [0, 1], { clamp: true });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const t = Math.min(1, Math.max(0, (p - 0.04) / 0.92));
    setActive(Math.min(services.length - 1, Math.round(t * (services.length - 1))));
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
        <div ref={pinRef} className="relative hidden h-[300vh] lg:block">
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
            className="no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-px-4 px-4 pb-4 md:scroll-px-6 md:px-6"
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
