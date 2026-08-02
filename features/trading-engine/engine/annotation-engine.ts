import { ANNOTATION_ANIMATION } from "./constants";
import type { AnimatedAnnotation, Annotation } from "../types/annotation";
import { pulseWave } from "../animations/easing";
import { clamp } from "../utils/math";

/**
 * Annotation engine — filters scenario annotations by playback index
 * and computes animation progress for each visible overlay.
 */
export class AnnotationEngine {
  /**
   * Resolve annotations visible at `currentIndex` with animation progress.
   */
  resolve(
    annotations: Annotation[],
    currentIndex: number,
    candleProgress: number,
    nowMs: number = 0,
  ): AnimatedAnnotation[] {
    return annotations
      .filter((annotation) => {
        if (currentIndex < annotation.appearAt) return false;
        if (annotation.disappearAt !== undefined && currentIndex > annotation.disappearAt) {
          return false;
        }
        return true;
      })
      .map((annotation) => {
        const age = currentIndex - annotation.appearAt + candleProgress;
        const fadeInBars = ANNOTATION_ANIMATION.fadeIn / 400;
        let progress = clamp(age / Math.max(fadeInBars, 0.25), 0, 1);

        if (annotation.animation === "pulse" || annotation.kind === "pulse") {
          const cycle = (nowMs % ANNOTATION_ANIMATION.pulseDuration) / ANNOTATION_ANIMATION.pulseDuration;
          progress = pulseWave(cycle);
        }

        if (annotation.animation === "none") {
          progress = 1;
        }

        return {
          ...annotation,
          progress,
          visible: true,
        };
      });
  }
}
