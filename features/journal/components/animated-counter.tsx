"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";

interface AnimatedCounterProps {
  value: number;
  format?: (value: number) => string;
  className?: string;
}

export function AnimatedCounter({
  value,
  format = (n) => n.toLocaleString(undefined, { maximumFractionDigits: 2 }),
  className,
}: AnimatedCounterProps) {
  const reduced = useReducedMotion();
  const spring = useSpring(value, { stiffness: 90, damping: 20 });
  const display = useTransform(spring, (current) => format(current));
  const [text, setText] = useState(format(value));

  useEffect(() => {
    if (reduced) {
      setText(format(value));
      return;
    }
    spring.set(value);
    const unsubscribe = display.on("change", (latest) => setText(latest));
    return unsubscribe;
  }, [value, reduced, spring, display, format]);

  if (reduced) {
    return <span className={className}>{format(value)}</span>;
  }

  return <motion.span className={className}>{text}</motion.span>;
}
