"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

interface AnimatedNumberProps {
  value: number;
  format?: (n: number) => string;
  className?: string;
  duration?: number;
}

export function AnimatedNumber({
  value,
  format = (n) => n.toFixed(0),
  className,
  duration = 0.7,
}: AnimatedNumberProps) {
  const reduced = useReducedMotion();
  const spring = useSpring(value, {
    stiffness: reduced ? 400 : 90,
    damping: reduced ? 40 : 18,
    duration: reduced ? 0 : duration,
  });
  const display = useTransform(spring, (latest) => format(latest));
  const [text, setText] = useState(format(value));

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  useEffect(() => {
    const unsub = display.on("change", (v) => setText(v));
    return unsub;
  }, [display]);

  return (
    <motion.span className={cn("tabular-nums", className)} aria-valuenow={value}>
      {text}
    </motion.span>
  );
}
