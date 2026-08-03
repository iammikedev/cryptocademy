"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

interface FloatingXpProps {
  amount: number;
  id: string;
  className?: string;
}

export function FloatingXp({ amount, id, className }: FloatingXpProps) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), reduce ? 0 : 1400);
    return () => window.clearTimeout(timer);
  }, [id, amount, reduce]);

  if (!visible || amount <= 0) return null;

  return (
    <motion.div
      key={id}
      className={cn(
        "pointer-events-none absolute right-4 top-2 z-20 text-sm font-semibold text-[var(--accent)]",
        className,
      )}
      initial={reduce ? false : { opacity: 0, y: 8, scale: 0.9 }}
      animate={reduce ? { opacity: 1 } : { opacity: [0, 1, 1, 0], y: [8, 0, -12, -28], scale: [0.9, 1.05, 1, 1] }}
      transition={{ duration: reduce ? 0 : 1.2 }}
      aria-live="polite"
    >
      +{amount} XP
    </motion.div>
  );
}
