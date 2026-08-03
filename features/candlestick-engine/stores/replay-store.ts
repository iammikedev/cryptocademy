import { create } from "zustand";

import { REPLAY_SPEEDS } from "../types/chart";
import type { ReplaySpeed } from "../types/chart";
import type { ReplayState, ReplayStatus } from "../types/replay";

interface ReplayStoreState extends ReplayState {
  setStatus: (status: ReplayStatus) => void;
  setSpeed: (speed: ReplaySpeed) => void;
  setIndex: (index: number, progress?: number) => void;
  setProgress: (progress: number) => void;
  setLoop: (loop: boolean) => void;
  setSnapshot: (state: ReplayState) => void;
  reset: () => void;
}

const INITIAL: ReplayState = {
  status: "idle",
  speed: 1,
  index: 0,
  progress: 1,
  loop: false,
};

export const useReplayStore = create<ReplayStoreState>((set) => ({
  ...INITIAL,
  setStatus: (status) => set({ status }),
  setSpeed: (speed) => {
    if (!(REPLAY_SPEEDS as readonly number[]).includes(speed)) return;
    set({ speed });
  },
  setIndex: (index, progress = 1) => set({ index, progress }),
  setProgress: (progress) => set({ progress }),
  setLoop: (loop) => set({ loop }),
  setSnapshot: (state) => set({ ...state }),
  reset: () => set({ ...INITIAL }),
}));
