import { create } from "zustand";

import type { Candle } from "@/features/chart/types/candle";
import { generateHistoricalCandles, getReplayDataset } from "@/features/replay/utils/historical-candles";
import type { ReplayDataset, ReplaySpeed } from "@/features/replay/types";

interface ReplayState {
  dataset: ReplayDataset | null;
  candles: Candle[];
  cursorIndex: number;
  playing: boolean;
  speed: ReplaySpeed;
}

interface ReplayActions {
  loadDataset: (datasetId: string) => void;
  play: () => void;
  pause: () => void;
  stepForward: () => void;
  stepBack: () => void;
  setSpeed: (speed: ReplaySpeed) => void;
  setCursor: (index: number) => void;
  reset: () => void;
}

export type ReplayStore = ReplayState & ReplayActions;

const INITIAL_STATE: ReplayState = {
  dataset: null,
  candles: [],
  cursorIndex: 0,
  playing: false,
  speed: 1,
};

export const useReplayStore = create<ReplayStore>((set, get) => ({
  ...INITIAL_STATE,

  loadDataset: (datasetId) => {
    const dataset = getReplayDataset(datasetId);
    if (!dataset) return;

    set({
      dataset,
      candles: generateHistoricalCandles(dataset),
      cursorIndex: 0,
      playing: false,
    });
  },

  play: () => {
    const { candles, cursorIndex } = get();
    if (candles.length === 0 || cursorIndex >= candles.length - 1) return;
    set({ playing: true });
  },

  pause: () => set({ playing: false }),

  stepForward: () => {
    const { candles, cursorIndex } = get();
    if (candles.length === 0) return;

    const maxIndex = candles.length - 1;
    if (cursorIndex >= maxIndex) {
      set({ playing: false, cursorIndex: maxIndex });
      return;
    }
    set({ cursorIndex: cursorIndex + 1 });
  },

  stepBack: () => {
    set((state) => ({ cursorIndex: Math.max(state.cursorIndex - 1, 0), playing: false }));
  },

  setSpeed: (speed) => set({ speed }),

  setCursor: (index) => {
    const { candles } = get();
    const maxIndex = Math.max(candles.length - 1, 0);
    set({ cursorIndex: Math.min(Math.max(index, 0), maxIndex), playing: false });
  },

  reset: () => set({ ...INITIAL_STATE }),
}));

/** Candles up to and including the cursor — the future never leaks into the visible series. */
export function selectVisibleCandles(state: ReplayStore): Candle[] {
  return state.candles.slice(0, state.cursorIndex + 1);
}
