import type { Candle } from "@/features/chart/types/candle";

export const REPLAY_SPEEDS = [0.5, 1, 2, 4] as const;
export type ReplaySpeed = (typeof REPLAY_SPEEDS)[number];

export interface ReplaySession {
  candles: Candle[];
  cursorIndex: number;
  playing: boolean;
  speed: ReplaySpeed;
}

export interface ReplayDataset {
  id: string;
  title: string;
  seed: number;
  candleCount: number;
}
