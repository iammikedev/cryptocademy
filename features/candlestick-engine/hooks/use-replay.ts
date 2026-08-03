"use client";

import { useCallback } from "react";

import { REPLAY_SPEEDS } from "../types/chart";
import type { ReplaySpeed } from "../types/chart";
import { useReplayStore } from "../stores/replay-store";
import { useCandlestickEngine } from "./use-candlestick-engine";

export function useReplay() {
  const { engine } = useCandlestickEngine();
  const status = useReplayStore((s) => s.status);
  const speed = useReplayStore((s) => s.speed);
  const index = useReplayStore((s) => s.index);
  const progress = useReplayStore((s) => s.progress);
  const loop = useReplayStore((s) => s.loop);

  const play = useCallback(() => {
    engine.replay.play();
  }, [engine]);

  const pause = useCallback(() => {
    engine.replay.pause();
  }, [engine]);

  const togglePlay = useCallback(() => {
    engine.replay.toggle();
  }, [engine]);

  const next = useCallback(() => {
    engine.next();
  }, [engine]);

  const previous = useCallback(() => {
    engine.previous();
  }, [engine]);

  const setSpeed = useCallback(
    (nextSpeed: ReplaySpeed) => {
      if (!(REPLAY_SPEEDS as readonly number[]).includes(nextSpeed)) return;
      engine.setSpeed(nextSpeed);
    },
    [engine],
  );

  const setLoop = useCallback(
    (nextLoop: boolean) => {
      engine.setLoop(nextLoop);
    },
    [engine],
  );

  const seek = useCallback(
    (targetIndex: number) => {
      engine.seek(targetIndex);
    },
    [engine],
  );

  const replay = useCallback(() => {
    engine.seek(0);
    engine.replay.play();
  }, [engine]);

  return {
    status,
    speed,
    index,
    progress,
    loop,
    playing: status === "playing",
    play,
    pause,
    togglePlay,
    next,
    previous,
    setSpeed,
    setLoop,
    seek,
    replay,
  };
}
