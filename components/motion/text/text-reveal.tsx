"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { useTypingAnimation } from "@/hooks/motion/use-typing-animation";
import { useCounterAnimation } from "@/hooks/motion/use-counter-animation";
import {
  STAGGER,
  letterReveal,
  textReveal,
  wordReveal,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export type TextRevealProps = {
  text: string;
  className?: string;
  /** Split by word or character */
  mode?: "word" | "letter" | "line";
  as?: "p" | "h1" | "h2" | "h3" | "span" | "div";
  stagger?: number;
};

export function TextReveal({
  text,
  className,
  mode = "word",
  as = "p",
  stagger = STAGGER.tight,
}: TextRevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  const parts =
    mode === "letter"
      ? Array.from(text)
      : mode === "line"
        ? text.split("\n")
        : text.split(" ");

  const item = mode === "letter" ? letterReveal() : wordReveal();

  if (reduce) {
    const Static = as;
    return <Static className={className}>{text}</Static>;
  }

  return (
    <Comp
      className={cn("flex flex-wrap", mode === "line" && "flex-col", className)}
      variants={textReveal({ staggerChildren: stagger })}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      aria-label={text}
    >
      {parts.map((part, i) => (
        <motion.span
          key={`${part}-${i}`}
          className={cn(
            "inline-block",
            mode === "word" && "mr-[0.3em]",
            mode === "line" && "block",
          )}
          variants={item}
        >
          {part === " " ? "\u00A0" : part}
        </motion.span>
      ))}
    </Comp>
  );
}

export type TypingTextProps = {
  text: string;
  className?: string;
  speed?: number;
  cursor?: boolean;
};

export function TypingText({ text, className, speed = 36, cursor = true }: TypingTextProps) {
  const { display, isTyping } = useTypingAnimation({ text, speed });

  return (
    <span className={cn("font-mono", className)} aria-label={text}>
      {display}
      {cursor ? (
        <span
          className={cn(
            "ml-0.5 inline-block w-[0.5ch] bg-foreground",
            isTyping ? "animate-pulse" : "opacity-0",
          )}
          aria-hidden
        >
          &nbsp;
        </span>
      ) : null}
    </span>
  );
}

export type AnimatedCounterProps = {
  to: number;
  from?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
};

/** Rolling number — decelerate only (safe for financial figures) */
export function AnimatedCounter({
  to,
  from = 0,
  decimals = 0,
  prefix,
  suffix,
  className,
  duration,
}: AnimatedCounterProps) {
  const { display } = useCounterAnimation({
    to,
    from,
    decimals,
    prefix,
    suffix,
    duration,
  });

  return (
    <span className={cn("tabular-nums", className)} aria-label={`${prefix ?? ""}${to}${suffix ?? ""}`}>
      {display}
    </span>
  );
}

export type GradientWipeProps = {
  children: ReactNode;
  className?: string;
};

export function GradientWipe({ children, className }: GradientWipeProps) {
  const reduce = useReducedMotion();

  return (
    <motion.span
      className={cn(
        "bg-gradient-to-r from-foreground via-primary to-foreground bg-[length:200%_100%] bg-clip-text text-transparent",
        className,
      )}
      initial={reduce ? false : { backgroundPosition: "100% 50%", opacity: 0.6 }}
      whileInView={{ backgroundPosition: "0% 50%", opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: reduce ? 0 : 1.2 }}
    >
      {children}
    </motion.span>
  );
}
