"use client";

import { cn } from "@/lib/utils";

interface StatisticBadgeProps {
  label: string;
  value: string | number;
  tone?: "neutral" | "success" | "warning" | "danger";
  className?: string;
}

const TONE: Record<NonNullable<StatisticBadgeProps["tone"]>, string> = {
  neutral: "border-white/10 bg-white/[0.04] text-white/80",
  success: "border-[#4ADE80]/30 bg-[#4ADE80]/10 text-[#4ADE80]",
  warning: "border-[#FACC15]/30 bg-[#FACC15]/10 text-[#FACC15]",
  danger: "border-[#F87171]/30 bg-[#F87171]/10 text-[#F87171]",
};

export function StatisticBadge({
  label,
  value,
  tone = "neutral",
  className,
}: StatisticBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs",
        TONE[tone],
        className,
      )}
    >
      <span className="text-white/45">{label}</span>
      <span className="font-semibold tabular-nums">{value}</span>
    </div>
  );
}
