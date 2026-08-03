"use client";

import { useCallback } from "react";

import type { DrawingPoint } from "../types/drawing";
import { useDrawingStore } from "../stores/drawing-store";
import { useCandlestickEngine } from "./use-candlestick-engine";

export function useDrawing() {
  const { engine } = useCandlestickEngine();
  const tool = useDrawingStore((s) => s.tool);
  const selectedId = useDrawingStore((s) => s.selectedId);
  const draft = useDrawingStore((s) => s.draft);
  const setTool = useDrawingStore((s) => s.setTool);
  const select = useDrawingStore((s) => s.select);

  const pointerToPoint = useCallback(
    (x: number, y: number): DrawingPoint | null => {
      const scales = engine.rendering.getScales();
      if (!scales) return null;
      return {
        timeIndex: scales.xToIndex(x),
        price: scales.yToPrice(y),
      };
    },
    [engine],
  );

  const handlePointerDown = useCallback(
    (x: number, y: number) => {
      const point = pointerToPoint(x, y);
      if (!point) return;

      if (tool === "select") {
        const scales = engine.rendering.getScales();
        if (!scales) return;
        const mapper = {
          indexToX: scales.indexToX,
          priceToY: scales.priceToY,
          xToIndex: scales.xToIndex,
          yToPrice: scales.yToPrice,
        };
        const hitId = engine.drawings.hitTest(x, y, mapper);
        engine.drawings.select(hitId);
        select(hitId);
        return;
      }

      engine.drawings.startDraft(tool, point);
      useDrawingStore.getState().setDraft({ tool, points: [point] });
    },
    [engine, pointerToPoint, select, tool],
  );

  const handlePointerMove = useCallback(
    (x: number, y: number) => {
      const point = pointerToPoint(x, y);
      if (!point) return;
      engine.drawings.updateDraft(point);
      const nextDraft = engine.drawings.getDraft();
      useDrawingStore.getState().setDraft(nextDraft);
    },
    [engine, pointerToPoint],
  );

  const handlePointerUp = useCallback(() => {
    const committed = engine.drawings.commitDraft();
    useDrawingStore.getState().setDraft(null);
    if (committed) {
      useDrawingStore.getState().setDrawings(engine.drawings.getAll());
    }
  }, [engine]);

  const cancelDraft = useCallback(() => {
    engine.drawings.cancelDraft();
    useDrawingStore.getState().setDraft(null);
  }, [engine]);

  const removeSelected = useCallback(() => {
    if (!selectedId) return;
    engine.drawings.remove(selectedId);
    select(null);
    useDrawingStore.getState().setDrawings(engine.drawings.getAll());
  }, [engine, select, selectedId]);

  return {
    tool,
    selectedId,
    draft,
    setTool,
    select,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    cancelDraft,
    removeSelected,
  };
}
