"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

const PARTICLES = [
  { x: "8%", y: "20%", size: 3, delay: 0 },
  { x: "22%", y: "70%", size: 2, delay: 0.4 },
  { x: "48%", y: "35%", size: 2.5, delay: 0.8 },
  { x: "68%", y: "18%", size: 2, delay: 1.1 },
  { x: "82%", y: "62%", size: 3, delay: 0.2 },
  { x: "92%", y: "40%", size: 2, delay: 1.4 },
] as const;

interface FloatingParticlesProps {
  className?: string;
}

export function FloatingParticles({ className }: FloatingParticlesProps) {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[#FACC15]/40"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={{ y: [0, -12, 0], opacity: [0.2, 0.7, 0.2] }}
          transition={{
            duration: 4.5 + i * 0.3,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
