import type { SkillRadarPoint } from "@/features/analytics/utils/skill-radar";

interface SkillRadarProps {
  points: SkillRadarPoint[];
  size?: number;
}

const GRID_RINGS = [0.25, 0.5, 0.75, 1];

export function SkillRadar({ points, size = 280 }: SkillRadarProps) {
  if (points.length === 0) {
    return <p className="text-sm text-muted-foreground">No skill data yet.</p>;
  }

  const center = size / 2;
  const maxRadius = size / 2 - 36;
  const angleStep = (2 * Math.PI) / points.length;

  function toXY(index: number, radiusRatio: number) {
    const angle = index * angleStep - Math.PI / 2;
    const radius = maxRadius * radiusRatio;
    return { x: center + radius * Math.cos(angle), y: center + radius * Math.sin(angle) };
  }

  const scorePolygon = points.map((point, index) => toXY(index, point.score / 100));
  const scorePath = `${scorePolygon.map((p) => `${p.x},${p.y}`).join(" ")}`;

  return (
    <div className="flex flex-col items-center gap-3">
      <svg width={size} height={size} role="img" aria-label="Skill radar across the nine curriculum levels">
        {GRID_RINGS.map((ratio) => (
          <polygon
            key={ratio}
            points={points.map((_, index) => toXY(index, ratio)).map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="var(--border)"
            strokeWidth={1}
          />
        ))}

        {points.map((point, index) => {
          const edge = toXY(index, 1);
          return (
            <line
              key={point.level}
              x1={center}
              y1={center}
              x2={edge.x}
              y2={edge.y}
              stroke="var(--border)"
              strokeWidth={1}
            />
          );
        })}

        <polygon points={scorePath} fill="var(--primary)" fillOpacity={0.25} stroke="var(--primary)" strokeWidth={2} />

        {points.map((point, index) => {
          const labelPos = toXY(index, 1.2);
          return (
            <text
              key={point.level}
              x={labelPos.x}
              y={labelPos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-muted-foreground text-[10px]"
            >
              {point.label}
            </text>
          );
        })}
      </svg>

      <ul className="sr-only">
        {points.map((point) => (
          <li key={point.level}>
            {point.label}: {point.score} out of 100
          </li>
        ))}
      </ul>
    </div>
  );
}
