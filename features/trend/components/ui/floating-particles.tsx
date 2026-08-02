"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

const PARTICLES = [
  { left: "8%", top: "18%", size: 3, delay: 0 },
  { left: "22%", top: "62%", size: 2, delay: 0.4 },
  { left: "38%", top: "28%", size: 2.5, delay: 0.8 },
  { left: "55%", top: "72%", size: 3, delay: 0.2 },
  { left: "68%", top: "20%", size: 2, delay: 1.1 },
  { left: "78%", top: "48%", size: 2.5, delay: 0.6 },
  { left: "88%", top: "78%", size: 2, delay: 1.4 },
  { left: "14%", top: "84%", size: 2, delay: 0.9 },
] as const;

export function FloatingParticles() {
  const reduced = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[var(--tr-accent)]/50"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          animate={
            reduced
              ? { opacity: 0.35 }
              : {
                  opacity: [0.2, 0.7, 0.2],
                  y: [0, -12, 0],
                }
          }
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 4.5 + i * 0.2, repeat: Infinity, delay: p.delay, ease: "easeInOut" }
          }
        />
      ))}
    </div>
  );
}
