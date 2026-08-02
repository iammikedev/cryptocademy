"use client";

import { useMemo, useRef } from "react";
import { motion } from "motion/react";

import { useMousePosition } from "@/hooks/motion/use-mouse-position";
import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { equityPathToPolyline, generateHeroEquityPath } from "@/lib/academy/risk/simulations";
import { cn } from "@/lib/utils";

import { useRiskProgressStore } from "../stores/progress-store";

const FLOATING = [
  { label: "−10%", left: "8%", top: "22%", color: "#EF4444", delay: 0 },
  { label: "+2R", left: "18%", top: "62%", color: "#4ADE80", delay: 0.3 },
  { label: "1%", left: "78%", top: "28%", color: "#3B82F6", delay: 0.15 },
  { label: "−50%", left: "70%", top: "68%", color: "#EF4444", delay: 0.5 },
  { label: "Kelly", left: "48%", top: "18%", color: "#FACC15", delay: 0.25 },
  { label: "DD", left: "88%", top: "52%", color: "#FACC15", delay: 0.4 },
] as const;

export function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const completeSection = useRiskProgressStore((s) => s.completeSection);
  const { position, onPointerMove, onPointerLeave } = useMousePosition({
    ref,
    enabled: !reduced,
  });

  const equity = useMemo(() => generateHeroEquityPath(56, 17), []);
  const polyline = useMemo(() => equityPathToPolyline(equity, 640, 180, 12), [equity]);
  const riskBars = useMemo(
    () => [28, 42, 35, 55, 48, 62, 40, 70, 52, 38, 60, 45],
    [],
  );

  const parallaxX = reduced ? 0 : position.nx * 22;
  const parallaxY = reduced ? 0 : position.ny * 14;

  return (
    <section
      ref={ref}
      id="hero"
      aria-labelledby="risk-hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onMouseEnter={() => completeSection("hero")}
      className={cn(
        "relative isolate overflow-hidden rounded-3xl border border-white/8",
        "min-h-[min(88vh,720px)] bg-[#07090D]",
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse at center, black 25%, transparent 72%)",
          transform: `translate(${parallaxX * -0.4}px, ${parallaxY * -0.3}px)`,
        }}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 18%, rgba(74,222,128,0.16), transparent 58%), radial-gradient(ellipse 40% 35% at 85% 70%, rgba(59,130,246,0.12), transparent 55%), radial-gradient(ellipse 35% 30% at 12% 75%, rgba(239,68,68,0.1), transparent 50%)",
        }}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0 transition-transform duration-300"
        style={{ transform: `translate(${parallaxX}px, ${parallaxY}px)` }}
        aria-hidden
      >
        {FLOATING.map((item) => (
          <motion.span
            key={item.label}
            className="absolute rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium backdrop-blur-sm"
            style={{ left: item.left, top: item.top, color: item.color }}
            animate={
              reduced
                ? undefined
                : { y: [0, -10, 0], opacity: [0.55, 0.95, 0.55] }
            }
            transition={{
              duration: 4.2,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {item.label}
          </motion.span>
        ))}
      </div>

      <svg
        className="pointer-events-none absolute right-4 bottom-10 hidden w-[min(90%,640px)] opacity-50 sm:block"
        viewBox="0 0 640 180"
        aria-hidden
      >
        <motion.polyline
          fill="none"
          stroke="#4ADE80"
          strokeWidth="2.5"
          strokeLinejoin="round"
          points={polyline}
          initial={reduced ? undefined : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      <div
        className="pointer-events-none absolute bottom-8 left-6 flex h-16 items-end gap-1 opacity-40"
        aria-hidden
      >
        {riskBars.map((h, i) => (
          <motion.div
            key={i}
            className="w-2 rounded-t-sm bg-[#3B82F6]/80"
            initial={reduced ? { height: h } : { height: 4 }}
            animate={{ height: h }}
            transition={{ delay: 0.3 + i * 0.05, duration: 0.6 }}
          />
        ))}
      </div>

      <div className="relative z-10 flex min-h-[min(88vh,720px)] flex-col items-center justify-center px-6 py-20 text-center">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 text-[11px] font-medium tracking-[0.2em] text-[#4ADE80]/90 uppercase"
        >
          Module 10 · Crypto Futures Academy
        </motion.p>
        <motion.h1
          id="risk-hero-title"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Risk Management Academy
        </motion.h1>
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
        >
          The goal is not to make money.
          <br className="hidden sm:block" />
          The goal is to stay in the game long enough to let probability work.
        </motion.p>
        <motion.a
          href="#capital-preservation"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-10 inline-flex items-center rounded-full border border-[#4ADE80]/35 bg-[#4ADE80]/10 px-5 py-2.5 text-sm font-medium text-[#4ADE80] backdrop-blur-sm transition hover:bg-[#4ADE80]/18 focus-visible:ring-2 focus-visible:ring-[#4ADE80] focus-visible:outline-none"
        >
          Enter the lab
        </motion.a>
      </div>
    </section>
  );
}
