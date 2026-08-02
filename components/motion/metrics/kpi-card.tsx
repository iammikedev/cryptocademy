"use client";

import { TrendingDown, TrendingUp } from "lucide-react";

import { AnimatedCounter } from "@/components/motion/text/text-reveal";
import { MotionCard } from "@/components/motion/motion-card";
import { cn } from "@/lib/utils";

export type KpiCardProps = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  /** profit | loss | neutral — colors only; counter never bounces */
  tone?: "profit" | "loss" | "neutral";
  className?: string;
  description?: string;
};

export function KpiCard({
  label,
  value,
  prefix,
  suffix,
  decimals = 0,
  tone = "neutral",
  className,
  description,
}: KpiCardProps) {
  const Icon = tone === "loss" ? TrendingDown : TrendingUp;

  return (
    <MotionCard className={cn("space-y-2", className)} lift={1} lighting>
      <div className="flex items-center justify-between">
        <p className="type-caption text-muted-foreground">{label}</p>
        {tone !== "neutral" ? (
          <Icon
            className={cn(
              "size-4",
              tone === "profit" ? "text-[var(--chart-up)]" : "text-[var(--chart-down)]",
            )}
            aria-hidden
          />
        ) : null}
      </div>
      <p
        className={cn(
          "type-h3 tabular-nums",
          tone === "profit" && "text-[var(--chart-up)]",
          tone === "loss" && "text-[var(--chart-down)]",
        )}
      >
        <AnimatedCounter to={value} prefix={prefix} suffix={suffix} decimals={decimals} />
      </p>
      {description ? (
        <p className="type-caption text-muted-foreground">{description}</p>
      ) : null}
    </MotionCard>
  );
}

export type MetricSetProps = {
  className?: string;
};

/** Demo metric row — win rate, RR, profit, loss */
export function MetricSet({ className }: MetricSetProps) {
  return (
    <div className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-4", className)}>
      <KpiCard label="Win rate" value={62.4} suffix="%" decimals={1} tone="profit" />
      <KpiCard label="Avg R:R" value={2.1} prefix="1:" decimals={1} />
      <KpiCard label="Profit" value={1840} prefix="+$" tone="profit" />
      <KpiCard label="Loss" value={420} prefix="-$" tone="loss" />
    </div>
  );
}
