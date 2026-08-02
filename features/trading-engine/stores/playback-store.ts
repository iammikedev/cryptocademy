import { create } from "zustand";

import { PLAYBACK_SPEEDS, type PlaybackSpeed } from "../engine/constants";
import type { PlaybackStatus } from "../types/playback";

interface PlaybackStoreState {
  status: PlaybackStatus;
  speed: PlaybackSpeed;
  currentIndex: number;
  candleProgress: number;
  loop: boolean;
  setStatus: (status: PlaybackStatus) => void;
  setSpeed: (speed: PlaybackSpeed) => void;
  setIndex: (index: number, progress?: number) => void;
  setLoop: (loop: boolean) => void;
  reset: () => void;
}

const INITIAL = {
  status: "idle" as PlaybackStatus,
  speed: 1 as PlaybackSpeed,
  currentIndex: 0,
  candleProgress: 1,
  loop: false,
};

export const usePlaybackStore = create<PlaybackStoreState>((set) => ({
  ...INITIAL,
  setStatus: (status) => set({ status }),
  setSpeed: (speed) => {
    if (!PLAYBACK_SPEEDS.includes(speed)) return;
    set({ speed });
  },
  setIndex: (index, progress = 1) => set({ currentIndex: index, candleProgress: progress }),
  setLoop: (loop) => set({ loop }),
  reset: () => set({ ...INITIAL }),
}));
