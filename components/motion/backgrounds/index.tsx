"use client";

import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

export type AnimatedGridProps = {
  className?: string;
  size?: number;
  opacity?: number;
};

export function AnimatedGrid({ className, size = 48, opacity = 0.12 }: AnimatedGridProps) {
  const reduce = useReducedMotion();

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <motion.div
        className="absolute inset-[-50%] origin-center"
        style={{
          backgroundImage: `
            linear-gradient(to right, color-mix(in oklch, var(--border) ${opacity * 100}%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in oklch, var(--border) ${opacity * 100}%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: `${size}px ${size}px`,
        }}
        animate={reduce ? undefined : { backgroundPosition: ["0px 0px", `${size}px ${size}px`] }}
        transition={reduce ? undefined : { duration: 20, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

export type MovingGradientProps = {
  className?: string;
};

export function MovingGradient({ className }: MovingGradientProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 bg-[length:200%_200%]",
        "bg-[radial-gradient(ellipse_at_20%_20%,color-mix(in_oklch,var(--primary)_22%,transparent),transparent_50%),radial-gradient(ellipse_at_80%_60%,color-mix(in_oklch,var(--chart-vwap)_18%,transparent),transparent_45%)]",
        className,
      )}
      animate={reduce ? undefined : { backgroundPosition: ["0% 0%", "100% 50%", "0% 100%", "0% 0%"] }}
      transition={reduce ? undefined : { duration: 18, repeat: Infinity, ease: "linear" }}
    />
  );
}

export type NoiseOverlayProps = {
  className?: string;
  opacity?: number;
};

export function NoiseOverlay({ className, opacity = 0.04 }: NoiseOverlayProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        opacity,
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}

export type FloatingBlobsProps = {
  className?: string;
};

export function FloatingBlobs({ className }: FloatingBlobsProps) {
  const reduce = useReducedMotion();

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute size-56 rounded-full blur-3xl"
          style={{
            left: `${15 + i * 28}%`,
            top: `${20 + (i % 2) * 30}%`,
            background:
              i === 0
                ? "color-mix(in oklch, var(--primary) 28%, transparent)"
                : i === 1
                  ? "color-mix(in oklch, var(--chart-vwap) 22%, transparent)"
                  : "color-mix(in oklch, var(--chart-ema) 18%, transparent)",
          }}
          animate={
            reduce
              ? undefined
              : {
                  x: [0, 30, -20, 0],
                  y: [0, -25, 15, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={
            reduce
              ? undefined
              : { duration: 12 + i * 3, repeat: Infinity, ease: "easeInOut" }
          }
        />
      ))}
    </div>
  );
}

export type ParticlesProps = {
  className?: string;
  count?: number;
};

export function Particles({ className, count = 24 }: ParticlesProps) {
  const reduce = useReducedMotion();
  const dots = Array.from({ length: count }, (_, i) => i);

  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden>
      {dots.map((i) => {
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const delay = (i % 8) * 0.4;
        return (
          <motion.span
            key={i}
            className="absolute size-1 rounded-full bg-foreground/30"
            style={{ left: `${left}%`, top: `${top}%` }}
            animate={reduce ? undefined : { opacity: [0.15, 0.7, 0.15], y: [0, -12, 0] }}
            transition={
              reduce
                ? undefined
                : { duration: 3 + (i % 5), delay, repeat: Infinity, ease: "easeInOut" }
            }
          />
        );
      })}
    </div>
  );
}

export type StarsProps = {
  className?: string;
  count?: number;
};

export function Stars({ className, count = 40 }: StarsProps) {
  const reduce = useReducedMotion();
  const stars = Array.from({ length: count }, (_, i) => i);

  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden>
      {stars.map((i) => {
        const left = (i * 17) % 100;
        const top = (i * 29) % 100;
        const size = 1 + (i % 3);
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-foreground"
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
            animate={reduce ? undefined : { opacity: [0.2, 1, 0.2] }}
            transition={
              reduce
                ? undefined
                : { duration: 2 + (i % 4), delay: (i % 10) * 0.2, repeat: Infinity }
            }
          />
        );
      })}
    </div>
  );
}

export type TradingGridProps = {
  className?: string;
};

export function TradingGrid({ className }: TradingGridProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0",
        "bg-[linear-gradient(to_right,color-mix(in_oklch,var(--chart-grid)_100%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--chart-grid)_100%,transparent)_1px,transparent_1px)]",
        "bg-size-[40px_24px]",
        className,
      )}
    />
  );
}

export type AnimatedLinesProps = {
  className?: string;
};

export function AnimatedLines({ className }: AnimatedLinesProps) {
  const reduce = useReducedMotion();

  return (
    <svg
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      aria-hidden
    >
      {[0, 1, 2, 3].map((i) => (
        <motion.line
          key={i}
          x1="0%"
          y1={`${20 + i * 20}%`}
          x2="100%"
          y2={`${20 + i * 20}%`}
          stroke="var(--border)"
          strokeWidth="1"
          strokeDasharray="6 10"
          initial={{ strokeDashoffset: 0 }}
          animate={reduce ? undefined : { strokeDashoffset: -64 }}
          transition={
            reduce
              ? undefined
              : { duration: 8 + i, repeat: Infinity, ease: "linear" }
          }
        />
      ))}
    </svg>
  );
}

export type AuroraProps = {
  className?: string;
};

export function Aurora({ className }: AuroraProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 opacity-60 blur-2xl",
        "bg-[conic-gradient(from_120deg_at_50%_50%,color-mix(in_oklch,var(--primary)_30%,transparent),color-mix(in_oklch,var(--chart-vwap)_25%,transparent),color-mix(in_oklch,var(--chart-ema)_20%,transparent),color-mix(in_oklch,var(--primary)_30%,transparent))]",
        className,
      )}
      animate={reduce ? undefined : { rotate: [0, 360] }}
      transition={reduce ? undefined : { duration: 40, repeat: Infinity, ease: "linear" }}
    />
  );
}

export type GlassReflectionProps = {
  className?: string;
};

export function GlassReflection({ className }: GlassReflectionProps) {
  const reduce = useReducedMotion();

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <motion.div
        className="absolute -inset-y-8 w-1/3 skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        animate={reduce ? undefined : { x: ["-120%", "320%"] }}
        transition={reduce ? undefined : { duration: 4.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
      />
    </div>
  );
}
