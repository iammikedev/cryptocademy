/**
 * Drawing tool types for chart annotations.
 */

/** Available drawing tools on the chart toolbar. */
export type DrawingTool =
  | "trendline"
  | "horizontal"
  | "rectangle"
  | "circle"
  | "arrow"
  | "text"
  | "ray"
  | "risk-box"
  | "fib-retracement"
  | "select";

/** A point anchored to candle index and price. */
export interface DrawingPoint {
  timeIndex: number;
  price: number;
}

/** @deprecated Use DrawingPoint — alias for engine compatibility. */
export type ChartPoint = DrawingPoint;

/** Visual style for a drawing object. */
export interface DrawingStyle {
  color: string;
  lineWidth: number;
  opacity: number;
  fill?: string;
}

/** Default drawing style for new objects. */
export const DEFAULT_DRAWING_STYLE: DrawingStyle = {
  color: "var(--chart-accent)",
  lineWidth: 1.5,
  opacity: 1,
};

/**
 * Persisted drawing on the chart canvas.
 */
export interface DrawingObject {
  id: string;
  tool: DrawingTool;
  points: DrawingPoint[];
  style: DrawingStyle;
  text?: string;
  locked?: boolean;
  selected?: boolean;
  createdAt: number;
  /** Risk-box encoded levels when tool is `risk-box`. */
  entry?: number;
  stopLoss?: number;
  takeProfit?: number;
}

/** Default Fibonacci retracement levels (0–1). */
export const FIB_LEVELS = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1] as const;
