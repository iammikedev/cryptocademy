"use client";

import { useReducedMotion as useMotionReducedMotion } from "motion/react";
import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

import {
  DURATION,
  EASE,
  PAGE,
  SPRING,
  STAGGER,
  TRANSITION,
  VIEWPORT,
  type PageTransitionStyle,
  type ReducedMotionMode,
} from "@/lib/motion";

export type AnimationConfig = {
  reducedMotion: boolean;
  reducedMotionMode: ReducedMotionMode;
  duration: typeof DURATION;
  ease: typeof EASE;
  spring: typeof SPRING;
  stagger: typeof STAGGER;
  transition: typeof TRANSITION;
  viewport: typeof VIEWPORT;
  page: typeof PAGE & { style: PageTransitionStyle };
  /** Resolve duration respecting reduced motion */
  d: (seconds: number) => number;
  /** True when infinite / decorative loops should be disabled */
  allowLoops: boolean;
};

const AnimationContext = createContext<AnimationConfig | null>(null);

export type AnimationProviderProps = {
  children: ReactNode;
  /** How to degrade under prefers-reduced-motion */
  reducedMotionMode?: ReducedMotionMode;
  /** Default page transition style for route wrappers */
  pageTransitionStyle?: PageTransitionStyle;
  /** Force reduced motion (useful for tests / demos) */
  forceReducedMotion?: boolean;
};

export function AnimationProvider({
  children,
  reducedMotionMode = "instant",
  pageTransitionStyle = "fade-up",
  forceReducedMotion,
}: AnimationProviderProps) {
  const systemReduce = useMotionReducedMotion();
  const reducedMotion = forceReducedMotion ?? Boolean(systemReduce);

  const value = useMemo<AnimationConfig>(
    () => ({
      reducedMotion,
      reducedMotionMode,
      duration: DURATION,
      ease: EASE,
      spring: SPRING,
      stagger: STAGGER,
      transition: TRANSITION,
      viewport: VIEWPORT,
      page: { ...PAGE, style: pageTransitionStyle },
      d: (seconds: number) => (reducedMotion ? 0 : seconds),
      allowLoops: !reducedMotion,
    }),
    [reducedMotion, reducedMotionMode, pageTransitionStyle],
  );

  return <AnimationContext.Provider value={value}>{children}</AnimationContext.Provider>;
}

export function useAnimationConfig(): AnimationConfig {
  const ctx = useContext(AnimationContext);
  if (!ctx) {
    throw new Error("useAnimationConfig must be used within AnimationProvider");
  }
  return ctx;
}

/** Safe config — falls back to defaults when provider is absent */
export function useAnimationConfigOptional(): AnimationConfig {
  const ctx = useContext(AnimationContext);
  const systemReduce = useMotionReducedMotion();
  const reducedMotion = Boolean(systemReduce);

  return useMemo<AnimationConfig>(() => {
    if (ctx) return ctx;
    return {
      reducedMotion,
      reducedMotionMode: "instant",
      duration: DURATION,
      ease: EASE,
      spring: SPRING,
      stagger: STAGGER,
      transition: TRANSITION,
      viewport: VIEWPORT,
      page: { ...PAGE, style: "fade-up" },
      d: (seconds: number) => (reducedMotion ? 0 : seconds),
      allowLoops: !reducedMotion,
    };
  }, [ctx, reducedMotion]);
}
