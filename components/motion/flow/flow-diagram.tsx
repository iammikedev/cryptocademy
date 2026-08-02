"use client";

import { motion } from "motion/react";
import { useMemo } from "react";

import { useReducedMotion } from "@/hooks/motion/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { FlowNodeStatus } from "@/lib/motion";

export type FlowNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  status?: FlowNodeStatus;
};

export type FlowEdge = {
  id: string;
  from: string;
  to: string;
};

export type FlowDiagramProps = {
  nodes: FlowNode[];
  edges: FlowEdge[];
  className?: string;
  width?: number;
  height?: number;
};

/**
 * Animated SVG flow — decision trees, lesson paths, strategy diagrams.
 * Draws connections then highlights active nodes.
 */
export function FlowDiagram({
  nodes,
  edges,
  className,
  width = 480,
  height = 280,
}: FlowDiagramProps) {
  const reduce = useReducedMotion();
  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("w-full overflow-visible", className)}
      role="img"
      aria-label="Flow diagram"
    >
      {edges.map((edge, i) => {
        const a = nodeMap.get(edge.from);
        const b = nodeMap.get(edge.to);
        if (!a || !b) return null;
        const path = `M ${a.x} ${a.y} C ${(a.x + b.x) / 2} ${a.y}, ${(a.x + b.x) / 2} ${b.y}, ${b.x} ${b.y}`;
        return (
          <g key={edge.id}>
            <motion.path
              d={path}
              fill="none"
              stroke="var(--border)"
              strokeWidth={2}
              initial={{ pathLength: reduce ? 1 : 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : i * 0.12 }}
            />
            <motion.polygon
              points="0,-4 8,0 0,4"
              fill="var(--muted-foreground)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.5 + i * 0.12 }}
              style={{
                offsetPath: `path('${path}')`,
                offsetDistance: "100%",
                offsetRotate: "auto",
              }}
              transform={`translate(${b.x - 8}, ${b.y})`}
            />
          </g>
        );
      })}

      {nodes.map((node, i) => {
        const status = node.status ?? "idle";
        const fill =
          status === "active"
            ? "var(--primary)"
            : status === "complete"
              ? "color-mix(in oklch, var(--chart-up) 80%, transparent)"
              : status === "error"
                ? "var(--destructive)"
                : "var(--card)";
        const stroke =
          status === "active" ? "var(--primary)" : "var(--border)";

        return (
          <g key={node.id}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={22}
              fill={fill}
              stroke={stroke}
              strokeWidth={2}
              initial={{ scale: reduce ? 1 : 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.2 + i * 0.1, type: "spring", stiffness: 260, damping: 24 }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            />
            <text
              x={node.x}
              y={node.y + 36}
              textAnchor="middle"
              className="fill-foreground text-[11px]"
            >
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
