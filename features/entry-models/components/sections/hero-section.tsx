"use client";

import { useRef } from "react";
import { motion } from "motion/react";

import { useMousePosition } from "@/hooks/motion/use-mouse-position";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

import { useEntryModelsProgressStore } from "../../stores/progress-store";

export function HeroSection() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const completeSection = useEntryModelsProgressStore((s) => s.completeSection);
  const { position, onPointerMove, onPointerLeave } = useMousePosition({
    ref,
    enabled: !reduced,
  });

  const candleX = reduced ? 0 : position.nx * 28;
  const candleY = reduced ? 0 : position.ny * 18;
  const gridX = reduced ? 0 : position.nx * -16;
  const gridY = reduced ? 0 : position.ny * -10;

  return (
    <section
      ref={ref}
      id="hero"
      aria-labelledby="entry-models-hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onMouseEnter={() => completeSection("hero")}
      className={cn(
        "relative isolate overflow-hidden rounded-3xl border border-white/8",
        "min-h-[min(88vh,720px)] bg-[#070A10]",
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70 transition-transform duration-300 ease-out"
        style={{ transform: `translate(${gridX}px, ${gridY}px)` }}
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 20%, rgba(56,189,248,0.18), transparent 60%), radial-gradient(ellipse 40% 40% at 80% 70%, rgba(34,197,94,0.12), transparent 55%), radial-gradient(ellipse 35% 35% at 15% 75%, rgba(250,204,21,0.08), transparent 50%)",
        }}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `translate(${candleX}px, ${candleY}px)` }}
        aria-hidden
      >
        <FloatingCandles reduced={reduced} />
      </div>
      <AnimatedEma reduced={reduced} />

      <div className="relative z-10 flex min-h-[min(88vh,720px)] flex-col items-center justify-center px-6 py-20 text-center">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-[11px] font-medium tracking-[0.2em] text-sky-300/90 uppercase"
        >
          Professional Crypto Futures Academy
        </motion.p>
        <motion.h1
          id="entry-models-hero-title"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Entry Models
        </motion.h1>
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
        >
          High probability entries are created by patience,
          <br className="hidden sm:block" /> confirmation, and disciplined execution.
        </motion.p>
        <motion.a
          href="#overview"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-10 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/90 backdrop-blur-sm transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:outline-none"
        >
          Start learning
        </motion.a>
      </div>
    </section>
  );
}

function FloatingCandles({ reduced }: { reduced: boolean }) {
  const candles = [
    { left: "12%", top: "28%", h: 64, up: true, delay: 0 },
    { left: "22%", top: "58%", h: 48, up: false, delay: 0.4 },
    { left: "78%", top: "32%", h: 72, up: true, delay: 0.2 },
    { left: "68%", top: "62%", h: 56, up: false, delay: 0.6 },
    { left: "48%", top: "72%", h: 40, up: true, delay: 0.3 },
  ];

  return (
    <>
      {candles.map((c, i) => (
        <motion.div
          key={i}
          className="absolute w-3 rounded-sm"
          style={{
            left: c.left,
            top: c.top,
            height: c.h,
            background: c.up
              ? "linear-gradient(180deg, #4ADE80, #166534)"
              : "linear-gradient(180deg, #F87171, #7F1D1D)",
            boxShadow: c.up
              ? "0 0 24px rgba(74,222,128,0.25)"
              : "0 0 24px rgba(248,113,113,0.25)",
          }}
          animate={
            reduced
              ? undefined
              : {
                  y: [0, -10, 0],
                  opacity: [0.45, 0.85, 0.45],
                }
          }
          transition={{ duration: 4 + i, repeat: Infinity, delay: c.delay, ease: "easeInOut" }}
        />
      ))}
    </>
  );
}

function AnimatedEma({ reduced }: { reduced: boolean }) {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-[18%] h-40 w-full opacity-50"
      viewBox="0 0 1200 160"
      preserveAspectRatio="none"
      aria-hidden
    >
      <motion.path
        d="M0,120 C150,110 220,90 320,95 C420,100 480,70 580,60 C700,48 780,80 900,55 C1000,38 1100,50 1200,40"
        fill="none"
        stroke="url(#emaGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={reduced ? undefined : { pathLength: 0, opacity: 0.3 }}
        animate={{ pathLength: 1, opacity: 0.85 }}
        transition={{ duration: reduced ? 0 : 2.8, ease: [0.16, 1, 0.3, 1] }}
      />
      <defs>
        <linearGradient id="emaGrad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="1" />
          <stop offset="100%" stopColor="#4ADE80" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
