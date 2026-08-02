import { cn } from "@/lib/utils";

interface SkeletonChartProps {
  height?: number;
  className?: string;
}

export function SkeletonChart({ height = 320, className }: SkeletonChartProps) {
  return (
    <div
      role="status"
      aria-label="Loading chart"
      className={cn(
        "w-full animate-pulse rounded-md border border-border bg-muted/40",
        className,
      )}
      style={{ height }}
    />
  );
}
