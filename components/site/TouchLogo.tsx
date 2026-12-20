"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";

// Rebellion theme colours for the pixel field behind the name.
const TONES = {
  char: "38,40,40",
  paper: "250,248,244",
  rb: "231,85,61",
} as const;

type Tone = keyof typeof TONES;

type Ripple = { x: number; y: number; t0: number };

/**
 * The Rebellion name, made to answer a light touch.
 * Hovering lights a trail of squares under the pointer; pressing (mouse, tap,
 * Enter or Space) dents the name slightly, sends a ring of squares outward from
 * the touch point, and springs back on release. The name's own shape is never
 * changed: only its scale and a small offset toward the pointer.
 * With reduced motion, the squares and the movement are off; focus still shows.
 */
export default function TouchLogo({
  className = "",
  tone = "char",
  href = "/",
  label = "Rebellion, home",
}: {
  className?: string;
  tone?: Tone;
  href?: string;
  label?: string;
}) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLAnchorElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Press and release, with a soft spring so the release feels smooth.
  const spring = { stiffness: 420, damping: 22, mass: 0.6 };
  const scale = useSpring(1, spring);
  const dx = useSpring(0, spring);
  const dy = useSpring(0, spring);

  // Pixel field state lives in refs so pointer moves never re-render React.
  const field = useRef({
    cell: 12,
    pad: 18,
    cols: 0,
    rows: 0,
    w: 0,
    h: 0,
    heat: new Float32Array(0),
    ripples: [] as Ripple[],
    pointer: null as null | { x: number; y: number },
    raf: 0,
    last: 0,
  });

  const draw = useCallback(
    (now: number) => {
      const f = field.current;
      const cv = canvasRef.current;
      const ctx = cv?.getContext("2d");
      if (!cv || !ctx) return;
      const dt = Math.min(64, f.last ? now - f.last : 16);
      f.last = now;

      const { cell, cols, rows, heat } = f;
      const decay = Math.pow(0.9, dt / 16);
      for (let i = 0; i < heat.length; i++) heat[i] *= decay;

      // Trail under the pointer: two to three squares across.
      if (f.pointer) {
        const pc = f.pointer.x / cell, pr = f.pointer.y / cell;
        const R = 1.2; // a line two to three squares wide
        for (let r = Math.floor(pr - R); r <= Math.ceil(pr + R); r++)
          for (let c = Math.floor(pc - R); c <= Math.ceil(pc + R); c++) {
            if (r < 0 || c < 0 || r >= rows || c >= cols) continue;
            const d = Math.hypot(c + 0.5 - pc, r + 0.5 - pr);
            const v = d < R ? 0.7 * (1 - 0.45 * (d / R)) : 0;
            const k = r * cols + c;
            if (v > heat[k]) heat[k] = v;
          }
      }

      // Ripples: a ring of squares travelling outward and fading.
      const life = 700;
      f.ripples = f.ripples.filter((rp) => now - rp.t0 < life);
      for (const rp of f.ripples) {
        const age = (now - rp.t0) / life;
        const radius = age * Math.max(f.w, f.h) * 0.6;
        const band = cell * 1.2;
        const strength = 1 - age;
        for (let r = 0; r < rows; r++)
          for (let c = 0; c < cols; c++) {
            const d = Math.hypot((c + 0.5) * cell - rp.x, (r + 0.5) * cell - rp.y);
            const off = Math.abs(d - radius);
            if (off < band) {
              const v = strength * (1 - off / band);
              const k = r * cols + c;
              if (v > heat[k]) heat[k] = v;
            }
          }
      }

      ctx.clearRect(0, 0, f.w, f.h);
      const rgb = TONES[tone];
      const gap = Math.max(1, Math.round(cell * 0.14));
      let alive = f.pointer !== null || f.ripples.length > 0;
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const v = heat[r * cols + c];
          if (v < 0.03) continue;
          alive = true;
          // Stepped opacity gives the squares a pixel, not gradient, feel.
          const a = Math.ceil(v * 4) / 4;
          ctx.fillStyle = `rgba(${rgb},${(a * 0.55).toFixed(3)})`;
          ctx.fillRect(c * cell + gap / 2, r * cell + gap / 2, cell - gap, cell - gap);
        }

      f.raf = alive ? requestAnimationFrame(draw) : 0;
      if (!alive) f.last = 0;
    },
    [tone],
  );

  const kick = useCallback(() => {
    const f = field.current;
    if (!f.raf) f.raf = requestAnimationFrame(draw);
  }, [draw]);

  // Size the canvas to the name plus a margin, in whole cells.
  useEffect(() => {
    const wrap = wrapRef.current, cv = canvasRef.current;
    if (!wrap || !cv) return;
    const f = field.current;
    const fit = () => {
      const { width, height } = wrap.getBoundingClientRect();
      f.cell = Math.max(8, Math.round(height / 4));
      f.pad = Math.round(f.cell * 1.5);
      f.w = width + f.pad * 2;
      f.h = height + f.pad * 2;
      f.cols = Math.ceil(f.w / f.cell);
      f.rows = Math.ceil(f.h / f.cell);
      f.heat = new Float32Array(f.cols * f.rows);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(f.w * dpr);
      cv.height = Math.round(f.h * dpr);
      cv.style.width = `${f.w}px`;
      cv.style.height = `${f.h}px`;
      cv.style.left = `${-f.pad}px`;
      cv.style.top = `${-f.pad}px`;
      cv.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(f.raf);
      f.raf = 0;
    };
  }, []);

  // Pointer position in canvas space (the canvas extends past the name by pad).
  const local = (e: { clientX: number; clientY: number }) => {
    const rect = wrapRef.current!.getBoundingClientRect();
    const f = field.current;
    return { x: e.clientX - rect.left + f.pad, y: e.clientY - rect.top + f.pad, rect };
  };

  const lean = (x: number, y: number, rect: DOMRect, amount: number) => {
    const f = field.current;
    dx.set(((x - f.pad) / rect.width - 0.5) * amount);
    dy.set(((y - f.pad) / rect.height - 0.5) * amount * 0.6);
  };

  const press = (x: number, y: number) => {
    if (reduce) return;
    field.current.ripples.push({ x, y, t0: performance.now() });
    scale.set(0.965);
    kick();
  };

  const release = () => scale.set(1);

  const onMove = (e: React.PointerEvent) => {
    if (reduce) return;
    // On touch screens only follow the finger while it is down.
    if (e.pointerType === "touch" && e.buttons === 0) return;
    const { x, y, rect } = local(e);
    field.current.pointer = { x, y };
    lean(x, y, rect, 6);
    kick();
  };

  const onLeave = () => {
    field.current.pointer = null;
    dx.set(0);
    dy.set(0);
    release();
  };

  const center = () => {
    const f = field.current;
    return { x: f.w / 2, y: f.h / 2 };
  };

  return (
    <Link
      ref={wrapRef}
      href={href}
      aria-label={label}
      className={`group relative block touch-manipulation select-none focus-visible:!outline-none [-webkit-tap-highlight-color:transparent] ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerDown={(e) => {
        const { x, y, rect } = local(e);
        lean(x, y, rect, 6);
        press(x, y);
      }}
      onPointerUp={release}
      onPointerCancel={onLeave}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          const { x, y } = center();
          press(x, y);
          if (e.key === " ") e.preventDefault();
        }
      }}
      onKeyUp={release}
      onFocus={(e) => {
        // A gentle ring when focus arrives from the keyboard.
        if (!e.currentTarget.matches(":focus-visible")) return;
        const { x, y } = center();
        if (!reduce) {
          field.current.ripples.push({ x, y, t0: performance.now() });
          kick();
        }
      }}
      onBlur={release}
    >
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute" />
      <motion.span
        aria-hidden
        className="logo-name relative w-full"
        style={reduce ? undefined : { scale, x: dx, y: dy }}
      />
      {/* Keyboard focus: a thin vermilion frame that keeps clear of the letters */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -inset-2 border border-transparent transition-colors duration-300 ${tone === "paper" ? "group-focus-visible:border-char" : "group-focus-visible:border-rb"}`}
      />
    </Link>
  );
}
