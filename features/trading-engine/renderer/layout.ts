import { CHART_LAYOUT } from "../engine/constants";

export interface ChartLayoutRects {
  width: number;
  height: number;
  dpr: number;
  plot: { x: number; y: number; width: number; height: number };
  volume: { x: number; y: number; width: number; height: number };
  priceScale: { x: number; y: number; width: number; height: number };
  timeScale: { x: number; y: number; width: number; height: number };
}

/**
 * Compute chart region rectangles for a given CSS size and device pixel ratio.
 */
export function computeLayout(width: number, height: number, dpr: number): ChartLayoutRects {
  const priceScaleWidth = CHART_LAYOUT.priceScaleWidth;
  const timeScaleHeight = CHART_LAYOUT.timeScaleHeight;
  const plotWidth = Math.max(width - priceScaleWidth - CHART_LAYOUT.paddingLeft, 1);
  const contentHeight = Math.max(height - timeScaleHeight, 1);
  const priceHeight = Math.max(contentHeight * CHART_LAYOUT.priceAreaRatio, 1);
  const volumeHeight = Math.max(contentHeight * CHART_LAYOUT.volumeAreaRatio, 1);
  const volumeY = CHART_LAYOUT.paddingTop + priceHeight + 8;

  return {
    width,
    height,
    dpr,
    plot: {
      x: CHART_LAYOUT.paddingLeft,
      y: CHART_LAYOUT.paddingTop,
      width: plotWidth,
      height: priceHeight,
    },
    volume: {
      x: CHART_LAYOUT.paddingLeft,
      y: volumeY,
      width: plotWidth,
      height: volumeHeight,
    },
    priceScale: {
      x: CHART_LAYOUT.paddingLeft + plotWidth,
      y: CHART_LAYOUT.paddingTop,
      width: priceScaleWidth,
      height: priceHeight + volumeHeight + 8,
    },
    timeScale: {
      x: CHART_LAYOUT.paddingLeft,
      y: height - timeScaleHeight,
      width: plotWidth,
      height: timeScaleHeight,
    },
  };
}
