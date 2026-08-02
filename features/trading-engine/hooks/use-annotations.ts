"use client";

import { useAnnotationStore } from "../stores/annotation-store";
import { useEngineChartStore } from "../stores/chart-store";

export function useAnnotations() {
  const annotations = useAnnotationStore((s) => s.annotations);
  const selectedId = useAnnotationStore((s) => s.selectedId);
  const select = useAnnotationStore((s) => s.select);
  const showAnnotations = useEngineChartStore((s) => s.showAnnotations);
  const toggleAnnotations = useEngineChartStore((s) => s.toggleAnnotations);

  return {
    annotations,
    selectedId,
    select,
    showAnnotations,
    toggleAnnotations,
  };
}
