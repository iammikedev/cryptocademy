/** Swing high or low pivot point. */
export interface SwingPoint {
  index: number;
  price: number;
  time: number;
  kind: "swing-high" | "swing-low";
}

/** Swing detection result. */
export interface SwingSet {
  highs: SwingPoint[];
  lows: SwingPoint[];
}
