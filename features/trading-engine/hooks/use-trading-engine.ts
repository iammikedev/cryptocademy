"use client";

import { useCallback } from "react";

import type { PlaybackSpeed } from "../engine/constants";
import { useTradingEngineContext } from "./trading-engine-provider";
import { usePlaybackStore } from "../stores/playback-store";

/**
 * Primary hook — engine controls + latest snapshot.
 */
export function useTradingEngine() {
  const { engine, snapshot } = useTradingEngineContext();

  const play = useCallback(() => engine.play(), [engine]);
  const pause = useCallback(() => engine.pause(), [engine]);
  const resume = useCallback(() => engine.resume(), [engine]);
  const replay = useCallback(() => engine.replay(), [engine]);
  const next = useCallback(() => engine.next(), [engine]);
  const previous = useCallback(() => engine.previous(), [engine]);
  const seek = useCallback((index: number) => engine.seek(index), [engine]);
  const setSpeed = useCallback((speed: PlaybackSpeed) => engine.setSpeed(speed), [engine]);
  const setLoop = useCallback((loop: boolean) => engine.setLoop(loop), [engine]);
  const loadScenario = useCallback(
    (id: string) => {
      const ok = engine.loadScenario(id);
      return ok;
    },
    [engine],
  );

  return {
    engine,
    snapshot,
    play,
    pause,
    resume,
    replay,
    next,
    previous,
    seek,
    setSpeed,
    setLoop,
    loadScenario,
  };
}

/**
 * Playback controls mirrored from the playback store + engine actions.
 */
export function usePlayback() {
  const { play, pause, resume, replay, next, previous, seek, setSpeed, setLoop } =
    useTradingEngine();
  const status = usePlaybackStore((s) => s.status);
  const speed = usePlaybackStore((s) => s.speed);
  const currentIndex = usePlaybackStore((s) => s.currentIndex);
  const candleProgress = usePlaybackStore((s) => s.candleProgress);
  const loop = usePlaybackStore((s) => s.loop);

  const togglePlay = useCallback(() => {
    if (status === "playing") pause();
    else play();
  }, [status, pause, play]);

  return {
    status,
    speed,
    currentIndex,
    candleProgress,
    loop,
    play,
    pause,
    resume,
    replay,
    next,
    previous,
    seek,
    setSpeed,
    setLoop,
    togglePlay,
  };
}
