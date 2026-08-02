import type { EquityCurvePoint } from "@/features/analytics/utils/equity-curve";

interface EquityCurveProps {
  points: EquityCurvePoint[];
  width?: number;
  height?: number;
}

const PADDING = 24;

export function EquityCurve({ points, width = 480, height = 180 }: EquityCurveProps) {
  if (points.length === 0) {
    return (
      <div className="flex h-[180px] items-center justify-center rounded-md border border-dashed border-border text-center text-sm text-muted-foreground">
        Save a journal entry with a process score to start your curve.
      </div>
    );
  }

  const values = points.map((point) => point.value);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const range = maxValue - minValue || 1;

  function toXY(point: EquityCurvePoint, index: number) {
    const x =
      points.length > 1 ? PADDING + (index / (points.length - 1)) * (width - PADDING * 2) : width / 2;
    const y = height - PADDING - ((point.value - minValue) / range) * (height - PADDING * 2);
    return { x, y };
  }

  const linePoints = points.map((point, index) => toXY(point, index));
  const pathD = linePoints.map((point, index) => `${index === 0 ? "M" : "L"}${point.x},${point.y}`).join(" ");
  // Non-null: the `points.length === 0` guard above guarantees at least one point here.
  const latest = points[points.length - 1]!;
  const first = points[0]!;
  const trendUp = latest.value >= first.value;
  const strokeColor = trendUp ? "var(--chart-up)" : "var(--chart-down)";

  return (
    <div className="flex flex-col gap-2">
      <svg
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Process equity curve derived from journal entries over time"
      >
        <line
          x1={PADDING}
          y1={height - PADDING}
          x2={width - PADDING}
          y2={height - PADDING}
          stroke="var(--border)"
          strokeWidth={1}
        />
        <path d={pathD} fill="none" stroke={strokeColor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        {linePoints.map((point, index) => (
          <circle key={index} cx={point.x} cy={point.y} r={3} fill={strokeColor} />
        ))}
      </svg>
      <p className="text-xs text-muted-foreground">
        Latest: <span className="tabular-nums text-foreground">{latest.value.toFixed(1)}</span> from{" "}
        {points.length} journaled trade{points.length === 1 ? "" : "s"}.
      </p>
    </div>
  );
}
