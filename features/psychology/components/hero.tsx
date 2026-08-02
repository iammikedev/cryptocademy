"use client";

import { useMemo, useRef } from "react";
import { motion } from "motion/react";

import { useMousePosition } from "@/hooks/motion/use-mouse-position";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { usePsychologyStore } from "../stores/psychology-store";

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 7) % 100}%`,
  top: `${(i * 29 + 11) % 100}%`,
  size: 2 + (i % 4),
  delay: (i % 7) * 0.35,
}));

const CANDLES = [
  { x: 8, h: 42, up: true },
  { x: 16, h: 28, up: false },
  { x: 24, h: 55, up: true },
  { x: 32, h: 36, up: false },
  { x: 40, h: 48, up: true },
  { x: 48, h: 22, up: false },
  { x: 56, h: 60, up: true },
  { x: 64, h: 34, up: false },
  { x: 72, h: 46, up: true },
  { x: 80, h: 30, up: false },
  { x: 88, h: 52, up: true },
] as const;

export function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const completeSection = usePsychologyStore((s) => s.completeSection);
  const { position, onPointerMove, onPointerLeave } = useMousePosition({
    ref,
    enabled: !reduced,
  });

  const parallaxX = reduced ? 0 : position.nx * 18;
  const parallaxY = reduced ? 0 : position.ny * 12;

  const gradient = useMemo(
    () =>
      "radial-gradient(ellipse 55% 45% at 50% 18%, rgba(167,139,250,0.22), transparent 58%), radial-gradient(ellipse 40% 35% at 85% 70%, rgba(34,211,238,0.12), transparent 55%), radial-gradient(ellipse 35% 30% at 12% 75%, rgba(239,68,68,0.1), transparent 50%)",
    [],
  );

  return (
    <section
      ref={ref}
      id="hero"
      aria-labelledby="psychology-hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onMouseEnter={() => completeSection("hero")}
      className={cn(
        "relative isolate overflow-hidden rounded-3xl border border-white/8",
        "min-h-[min(88vh,720px)] bg-[#07090D]",
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: gradient }}
        animate={
          reduced
            ? undefined
            : {
                opacity: [0.75, 1, 0.75],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse at center, black 25%, transparent 72%)",
          transform: `translate(${parallaxX * -0.35}px, ${parallaxY * -0.25}px)`,
        }}
        aria-hidden
      />

      {/* Floating particles */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ transform: `translate(${parallaxX}px, ${parallaxY}px)` }}
        aria-hidden
      >
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-white/30"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            animate={
              reduced
                ? undefined
                : { y: [0, -14, 0], opacity: [0.2, 0.7, 0.2] }
            }
            transition={{
              duration: 5.5,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Candlestick silhouettes */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[12%] flex h-32 items-end justify-center gap-1 opacity-25"
        aria-hidden
      >
        {CANDLES.map((c, i) => (
          <motion.div
            key={c.x}
            className="relative w-2 rounded-sm"
            style={{
              height: `${c.h}%`,
              background: c.up ? "rgba(74,222,128,0.55)" : "rgba(239,68,68,0.5)",
              marginLeft: i === 0 ? undefined : 6,
            }}
            animate={reduced ? undefined : { y: [0, c.up ? -6 : 4, 0] }}
            transition={{
              duration: 4 + (i % 3),
              delay: i * 0.12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex min-h-[min(88vh,720px)] flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[11px] font-medium tracking-[0.2em] text-[#A78BFA] uppercase"
        >
          Module 11 · Playbook
        </motion.p>
        <motion.h1
          id="psychology-hero-title"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          Trading Psychology
        </motion.h1>
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-5 max-w-xl text-base text-white/55 sm:text-lg"
        >
          The market tests discipline more than intelligence.
        </motion.p>
        <motion.a
          href="#emotion-wheel"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 rounded-full bg-white/10 px-5 py-2.5 text-sm text-white/85 transition hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:outline-none"
        >
          Enter the emotion wheel
        </motion.a>
      </div>
    </section>
  );
}
