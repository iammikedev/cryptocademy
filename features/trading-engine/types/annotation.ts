/**
 * Annotation model for educational overlays on the chart.
 */

export type AnnotationKind =
  | "arrow"
  | "horizontal-line"
  | "trend-line"
  | "rectangle"
  | "circle"
  | "highlight"
  | "callout"
  | "text"
  | "pulse"
  | "glow";

export type AnnotationAnimation = "none" | "fade" | "pulse" | "glow" | "draw";

export interface AnnotationPoint {
  /** Candle index within the scenario series. */
  index: number;
  /** Price level. */
  price: number;
}

export interface AnnotationStyle {
  stroke?: string;
  fill?: string;
  strokeWidth?: number;
  opacity?: number;
  dash?: number[];
  fontSize?: number;
}

/**
 * Chart annotation authored in a scenario.
 * Coordinates use candle index + price so they stay viewport-independent.
 */
export interface Annotation {
  id: string;
  kind: AnnotationKind;
  /** Inclusive candle index when this annotation becomes active. */
  appearAt: number;
  /** Optional candle index when annotation is removed (inclusive). */
  disappearAt?: number;
  label?: string;
  /** Primary anchor (required for most kinds). */
  from: AnnotationPoint;
  /** Secondary anchor (trend lines, rectangles, arrows). */
  to?: AnnotationPoint;
  style?: AnnotationStyle;
  animation?: AnnotationAnimation;
  /** Screen-space offset for callouts/text (CSS px). */
  offset?: { x: number; y: number };
}

/** Runtime annotation with animation progress (0–1). */
export interface AnimatedAnnotation extends Annotation {
  /** Appearance progress after `appearAt`. */
  progress: number;
  visible: boolean;
}
