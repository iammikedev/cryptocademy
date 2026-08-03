"use client";

import { useCallback, useEffect, useRef } from "react";

import { useCandlestickEngine } from "./use-candlestick-engine";
import { useCrosshairStore } from "../stores/crosshair-store";
import { useViewportStore } from "../stores/viewport-store";

interface UseViewportInteractionOptions {
  enabled?: boolean;
}

/**
 * Wires wheel zoom, pan drag, pinch, and double-click reset on a canvas element.
 */
export function useViewportInteraction(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  options: UseViewportInteractionOptions = {},
) {
  const { enabled = true } = options;
  const { engine } = useCandlestickEngine();
  const panningRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const lastPinchDistRef = useRef<number | null>(null);

  const getCandleWidth = useCallback((): number => {
    const scales = engine.rendering.getScales();
    return scales?.candleWidth ?? 8;
  }, [engine]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const scales = engine.rendering.getScales();
      const anchorIndex = scales?.xToIndex(x) ?? 0;
      useViewportStore.getState().zoomAt(event.deltaY, anchorIndex);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      panningRef.current = true;
      lastPointerRef.current = { x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const scales = engine.rendering.getScales();

      if (panningRef.current) {
        const dx = event.clientX - lastPointerRef.current.x;
        lastPointerRef.current = { x: event.clientX, y: event.clientY };
        useViewportStore.getState().panBy(dx, getCandleWidth());
        return;
      }

      if (scales) {
        useCrosshairStore.getState().setCrosshair({
          visible: true,
          x,
          y,
          candleIndex: Math.round(scales.xToIndex(x)),
          price: scales.yToPrice(y),
        });
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      panningRef.current = false;
      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
    };

    const onPointerLeave = () => {
      panningRef.current = false;
      useCrosshairStore.getState().hide();
    };

    const onDoubleClick = () => {
      const count = engine.data.getLength();
      useViewportStore.getState().reset(count);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length === 2) {
        const [a, b] = [event.touches[0], event.touches[1]];
        if (!a || !b) return;
        const dx = a.clientX - b.clientX;
        const dy = a.clientY - b.clientY;
        lastPinchDistRef.current = Math.hypot(dx, dy);
      }
    };

    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 2 || lastPinchDistRef.current === null) return;
      event.preventDefault();
      const [a, b] = [event.touches[0], event.touches[1]];
      if (!a || !b) return;
      const dx = a.clientX - b.clientX;
      const dy = a.clientY - b.clientY;
      const dist = Math.hypot(dx, dy);
      const scale = dist / lastPinchDistRef.current;
      lastPinchDistRef.current = dist;

      const viewport = useViewportStore.getState().viewport;
      const next = engine.interaction.pinchZoom(scale, viewport);
      useViewportStore.getState().setViewport(next);
    };

    const onTouchEnd = () => {
      lastPinchDistRef.current = null;
    };

    canvas.addEventListener("wheel", onWheel, { passive: false });
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("dblclick", onDoubleClick);
    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd);

    return () => {
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("dblclick", onDoubleClick);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
    };
  }, [canvasRef, enabled, engine, getCandleWidth]);
}
