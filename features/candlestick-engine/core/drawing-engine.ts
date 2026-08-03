import { HIT_TEST_THRESHOLD_PX } from "../utils/constants";
import {
  DEFAULT_DRAWING_STYLE,
  type ChartPoint,
  type DrawingObject,
  type DrawingPoint,
  type DrawingTool,
} from "../types/drawing";

/** Maps between chart index/price and canvas x/y coordinates. */
export interface CoordinateMapper {
  indexToX: (index: number) => number;
  priceToY: (price: number) => number;
  xToIndex: (x: number) => number;
  yToPrice: (y: number) => number;
}

interface DraftState {
  tool: DrawingTool;
  points: ChartPoint[];
}

let nextDrawingId = 1;

function createId(): string {
  const id = `drawing-${nextDrawingId}`;
  nextDrawingId += 1;
  return id;
}

function distanceToSegment(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lengthSq = dx * dx + dy * dy;

  if (lengthSq === 0) {
    const ddx = px - x1;
    const ddy = py - y1;
    return Math.sqrt(ddx * ddx + ddy * ddy);
  }

  let t = ((px - x1) * dx + (py - y1) * dy) / lengthSq;
  t = Math.max(0, Math.min(1, t));

  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  const ddx = px - projX;
  const ddy = py - projY;
  return Math.sqrt(ddx * ddx + ddy * ddy);
}

function pointInRect(px: number, py: number, x1: number, y1: number, x2: number, y2: number): boolean {
  const left = Math.min(x1, x2);
  const right = Math.max(x1, x2);
  const top = Math.min(y1, y2);
  const bottom = Math.max(y1, y2);
  return px >= left && px <= right && py >= top && py <= bottom;
}

/**
 * Manages user-drawn chart annotations (lines, fib anchors, risk boxes).
 * Hit-testing uses simple pixel-distance heuristics.
 */
export class DrawingEngine {
  private drawings: DrawingObject[] = [];
  private selectedId: string | null = null;
  private draft: DraftState | null = null;

  add(drawing: Omit<DrawingObject, "id" | "selected" | "createdAt" | "style"> & {
    id?: string;
    style?: DrawingObject["style"];
    createdAt?: number;
  }): DrawingObject {
    const object: DrawingObject = {
      style: DEFAULT_DRAWING_STYLE,
      createdAt: Date.now(),
      ...drawing,
      id: drawing.id ?? createId(),
      selected: false,
    };
    this.drawings.push(object);
    return object;
  }

  update(id: string, patch: Partial<Omit<DrawingObject, "id">>): DrawingObject | null {
    const index = this.drawings.findIndex((d) => d.id === id);
    if (index === -1) return null;

    const current = this.drawings[index];
    if (!current) return null;

    const updated: DrawingObject = { ...current, ...patch, id: current.id };
    this.drawings[index] = updated;
    return updated;
  }

  remove(id: string): boolean {
    const before = this.drawings.length;
    this.drawings = this.drawings.filter((d) => d.id !== id);
    if (this.selectedId === id) this.selectedId = null;
    return this.drawings.length < before;
  }

  select(id: string | null): void {
    this.selectedId = id;
    this.drawings = this.drawings.map((d) => ({ ...d, selected: d.id === id }));
  }

  clear(): void {
    this.drawings = [];
    this.selectedId = null;
    this.draft = null;
  }

  getAll(): DrawingObject[] {
    return [...this.drawings];
  }

  getSelected(): DrawingObject | null {
    if (!this.selectedId) return null;
    return this.drawings.find((d) => d.id === this.selectedId) ?? null;
  }

  hitTest(x: number, y: number, coords: CoordinateMapper): string | null {
    const threshold = HIT_TEST_THRESHOLD_PX;

    for (let i = this.drawings.length - 1; i >= 0; i -= 1) {
      const drawing = this.drawings[i];
      if (!drawing) continue;

      if (this.isHit(drawing, x, y, coords, threshold)) {
        return drawing.id;
      }
    }

    return null;
  }

  startDraft(tool: DrawingTool, point: DrawingPoint): void {
    this.draft = { tool, points: [point] };
  }

  updateDraft(point: DrawingPoint): void {
    if (!this.draft) return;

    const { tool, points } = this.draft;

    if (tool === "risk-box") {
      if (points.length < 3) {
        this.draft.points = [...points, point];
      } else {
        this.draft.points = [points[0]!, points[1]!, point];
      }
      return;
    }

    if (points.length === 1) {
      this.draft.points = [points[0]!, point];
    } else {
      this.draft.points = [points[0]!, point];
    }
  }

  commitDraft(): DrawingObject | null {
    if (!this.draft) return null;

    const { tool, points } = this.draft;
    const minPoints = tool === "risk-box" ? 3 : tool === "horizontal" ? 1 : 2;

    if (points.length < minPoints) {
      this.draft = null;
      return null;
    }

    const object = this.add({ tool, points: [...points] });

    if (tool === "risk-box" && points.length >= 3) {
      const entry = points[0]?.price;
      const stopLoss = points[1]?.price;
      const takeProfit = points[2]?.price;
      this.update(object.id, { entry, stopLoss, takeProfit });
    }

    this.draft = null;
    return this.getAll().find((d) => d.id === object.id) ?? object;
  }

  cancelDraft(): void {
    this.draft = null;
  }

  getDraft(): DraftState | null {
    return this.draft ? { tool: this.draft.tool, points: [...this.draft.points] } : null;
  }

  private isHit(
    drawing: DrawingObject,
    x: number,
    y: number,
    coords: CoordinateMapper,
    threshold: number,
  ): boolean {
    const pts = drawing.points;

    switch (drawing.tool) {
      case "trendline":
      case "ray":
      case "fib-retracement": {
        if (pts.length < 2) return false;
        const p0 = pts[0]!;
        const p1 = pts[1]!;
        const dist = distanceToSegment(
          x,
          y,
          coords.indexToX(p0.timeIndex),
          coords.priceToY(p0.price),
          coords.indexToX(p1.timeIndex),
          coords.priceToY(p1.price),
        );
        return dist <= threshold;
      }

      case "horizontal": {
        const p = pts[0];
        if (!p) return false;
        const lineY = coords.priceToY(p.price);
        return Math.abs(y - lineY) <= threshold;
      }

      case "rectangle": {
        if (pts.length < 2) return false;
        const p0 = pts[0]!;
        const p1 = pts[1]!;
        const x1 = coords.indexToX(p0.timeIndex);
        const y1 = coords.priceToY(p0.price);
        const x2 = coords.indexToX(p1.timeIndex);
        const y2 = coords.priceToY(p1.price);

        const onEdge =
          distanceToSegment(x, y, x1, y1, x2, y1) <= threshold ||
          distanceToSegment(x, y, x2, y1, x2, y2) <= threshold ||
          distanceToSegment(x, y, x2, y2, x1, y2) <= threshold ||
          distanceToSegment(x, y, x1, y2, x1, y1) <= threshold;

        return onEdge || pointInRect(x, y, x1, y1, x2, y2);
      }

      case "risk-box": {
        if (pts.length < 2) return false;
        const p0 = pts[0]!;
        const p1 = pts[1]!;
        const x1 = coords.indexToX(Math.min(p0.timeIndex, p1.timeIndex));
        const x2 = coords.indexToX(Math.max(p0.timeIndex, p1.timeIndex));
        const y1 = coords.priceToY(Math.max(p0.price, p1.price));
        const y2 = coords.priceToY(Math.min(p0.price, p1.price));
        return pointInRect(x, y, x1, y1, x2, y2);
      }

      default:
        return false;
    }
  }
}
