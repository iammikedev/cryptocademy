"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMemo } from "react";

interface ConfettiBurstProps {
  active: boolean;
  count?: number;
}

const COLORS = [
  "oklch(0.75 0.15 145)",
  "oklch(0.7 0.14 250)",
  "oklch(0.8 0.14 85)",
  "oklch(0.72 0.16 25)",
  "oklch(0.78 0.12 200)",
];

export function ConfettiBurst({ active, count = 36 }: ConfettiBurstProps) {
  const reduce = useReducedMotion();
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index,
        x: (Math.random() - 0.5) * 480,
        y: 120 + Math.random() * 280,
        rotate: Math.random() * 360,
        color: COLORS[index % COLORS.length],
        delay: Math.random() * 0.25,
        size: 4 + Math.random() * 6,
      })),
    [count, active],
  );

  if (!active || reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {pieces.map((piece) => (
        <motion.span
          key={`${active}-${piece.id}`}
          className="absolute left-1/2 top-1/3 rounded-sm"
          style={{
            width: piece.size,
            height: piece.size * 1.4,
            background: piece.color,
          }}
          initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.6 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: piece.x,
            y: piece.y,
            rotate: piece.rotate,
            scale: 1,
          }}
          transition={{ duration: 1.6, delay: piece.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
