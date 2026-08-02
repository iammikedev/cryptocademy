"use client";

import { useMotionValue, useSpring, type MotionValue } from "motion/react";
import {
  useCallback,
  useEffect,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

export type MousePosition = {
  x: number;
  y: number;
  /** Normalized -0.5 … 0.5 relative to element center */
  nx: number;
  ny: number;
};

export type UseMousePositionOptions = {
  /** Track relative to element instead of window */
  ref?: RefObject<HTMLElement | null>;
  /** Spring smoothing */
  smooth?: boolean;
  stiffness?: number;
  damping?: number;
  /** Disable tracking */
  enabled?: boolean;
};

export type UseMousePositionReturn = {
  position: MousePosition;
  x: MotionValue<number>;
  y: MotionValue<number>;
  onPointerMove: (event: ReactPointerEvent) => void;
  onPointerLeave: () => void;
};

/**
 * Mouse / pointer tracking with optional spring interpolation.
 */
export function useMousePosition(
  options: UseMousePositionOptions = {},
): UseMousePositionReturn {
  const {
    ref,
    smooth = true,
    stiffness = 280,
    damping = 28,
    enabled = true,
  } = options;

  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const x = useSpring(mvX, { stiffness, damping });
  const y = useSpring(mvY, { stiffness, damping });

  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    nx: 0,
    ny: 0,
  });

  const update = useCallback(
    (clientX: number, clientY: number) => {
      if (!enabled) return;
      const el = ref?.current;
      let px = clientX;
      let py = clientY;
      let nx = 0;
      let ny = 0;

      if (el) {
        const rect = el.getBoundingClientRect();
        px = clientX - rect.left;
        py = clientY - rect.top;
        nx = (px - rect.width / 2) / rect.width;
        ny = (py - rect.height / 2) / rect.height;
      } else if (typeof window !== "undefined") {
        nx = clientX / window.innerWidth - 0.5;
        ny = clientY / window.innerHeight - 0.5;
      }

      setPosition({ x: px, y: py, nx, ny });
      mvX.set(px);
      mvY.set(py);
    },
    [enabled, ref, mvX, mvY],
  );

  useEffect(() => {
    if (!enabled || ref) return;

    const onMove = (e: PointerEvent) => update(e.clientX, e.clientY);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, ref, update]);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent) => {
      update(event.clientX, event.clientY);
    },
    [update],
  );

  const onPointerLeave = useCallback(() => {
    if (!ref?.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setPosition({ x: cx, y: cy, nx: 0, ny: 0 });
    mvX.set(cx);
    mvY.set(cy);
  }, [ref, mvX, mvY]);

  return {
    position,
    x: smooth ? x : mvX,
    y: smooth ? y : mvY,
    onPointerMove,
    onPointerLeave,
  };
}
