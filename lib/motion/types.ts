import type { Transition, Variant, Variants } from "motion/react";

/** Named animation state keys used across shared variants */
export type MotionState = "hidden" | "visible" | "exit" | "hover" | "tap" | "focus" | "disabled";

export type Direction = "up" | "down" | "left" | "right";

export type SpringPresetName = "gentle" | "bouncy" | "smooth" | "snappy" | "playful";

export type DurationPresetName =
  | "instant"
  | "fast"
  | "quick"
  | "normal"
  | "moderate"
  | "slow"
  | "slower"
  | "exit"
  | "entrance";

export type VariantFactoryOptions = {
  /** Distance in px for slide / fade offsets */
  distance?: number;
  /** Scale factor for scale animations */
  scale?: number;
  /** Blur amount in px */
  blur?: number;
  /** Rotation in degrees */
  rotate?: number;
  /** Delay in seconds */
  delay?: number;
  /** Override transition */
  transition?: Transition;
  /** Stagger children delay in seconds */
  staggerChildren?: number;
  /** Delay before first child in seconds */
  delayChildren?: number;
};

export type CustomVariants = Variants;

export type VariantMap = Record<string, Variant>;

export type ReducedMotionMode = "instant" | "opacity" | "disable";

export type PageTransitionStyle = "fade" | "slide" | "scale" | "fade-up";

export type ParallaxAxis = "y" | "x" | "both";

export type ProgressTone = "neutral" | "profit" | "loss" | "warning";

export type TimelineOrientation = "vertical" | "horizontal";

export type FlowNodeStatus = "idle" | "active" | "complete" | "error";
