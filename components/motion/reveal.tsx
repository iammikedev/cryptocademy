"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import {
  useScrollReveal,
  type ScrollRevealEffect,
} from "@/hooks/motion/use-scroll-reveal";
import { fadeUp, sectionReveal, type Direction } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type RevealProps = {
  children: ReactNode;
  className?: string;
  effect?: ScrollRevealEffect;
  direction?: Direction;
  distance?: number;
  delay?: number;
  once?: boolean;
};

/** Scroll-triggered reveal — animates once by default */
export function Reveal({
  children,
  className,
  effect = "section",
  direction = "up",
  distance,
  delay = 0,
  once = true,
}: RevealProps) {
  const { ref, motionProps } = useScrollReveal({ effect, direction, distance, once });

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      {...motionProps}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
};

/** Mount fade-up — for non-scroll contexts */
export function FadeIn({ children, className, delay = 0, distance = 8 }: FadeInProps) {
  const reduce = useReducedMotion();
  const variants = fadeUp({ distance, delay });

  return (
    <motion.div
      className={className}
      variants={variants}
      initial={reduce ? false : "hidden"}
      animate="visible"
    >
      {children}
    </motion.div>
  );
}

export type SectionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  as?: "section" | "div";
  id?: string;
};

export function SectionReveal({
  children,
  className,
  delay = 0,
  distance = 16,
  as = "section",
  id,
}: SectionRevealProps) {
  const reduce = useReducedMotion();
  const Comp = as === "section" ? motion.section : motion.div;
  const variants = sectionReveal({ distance, delay });

  return (
    <Comp
      id={id}
      className={className}
      variants={variants}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      {children}
    </Comp>
  );
}
