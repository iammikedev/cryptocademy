"use client";

import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useReplayStore } from "@/features/replay/stores/replay-store";
import { REPLAY_SPEEDS } from "@/features/replay/types";
import { cn } from "@/lib/utils";

/** Base tick rate for 1x playback — divided by `speed` for faster stepping. */
const BASE_TICK_MS = 700;

export function ReplayControls() {
  const candles = useReplayStore((state) => state.candles);
  const cursorIndex = useReplayStore((state) => state.cursorIndex);
  const playing = useReplayStore((state) => state.playing);
  const speed = useReplayStore((state) => state.speed);
  const play = useReplayStore((state) => state.play);
  const pause = useReplayStore((state) => state.pause);
  const stepForward = useReplayStore((state) => state.stepForward);
  const stepBack = useReplayStore((state) => state.stepBack);
  const setSpeed = useReplayStore((state) => state.setSpeed);
  const setCursor = useReplayStore((state) => state.setCursor);

  const maxIndex = Math.max(candles.length - 1, 0);
  const atEnd = cursorIndex >= maxIndex;

  useEffect(() => {
    if (!playing) return;

    const id = window.setInterval(() => {
      stepForward();
    }, BASE_TICK_MS / speed);

    return () => window.clearInterval(id);
  }, [playing, speed, stepForward]);

  return (
    <div className="flex flex-col gap-3 rounded-md border border-border bg-card p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={stepBack}
          disabled={cursorIndex <= 0}
          aria-label="Step back one candle"
        >
          <SkipBack aria-hidden="true" />
        </Button>
        <Button
          type="button"
          size="icon"
          onClick={() => (playing ? pause() : play())}
          disabled={atEnd && !playing}
          aria-label={playing ? "Pause replay" : "Play replay"}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={stepForward}
          disabled={atEnd}
          aria-label="Step forward one candle"
        >
          <SkipForward aria-hidden="true" />
        </Button>

        <div className="ml-1 flex items-center gap-1" role="group" aria-label="Playback speed">
          {REPLAY_SPEEDS.map((option) => (
            <Button
              key={option}
              type="button"
              variant={option === speed ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setSpeed(option)}
              className={cn("px-2", option === speed && "font-semibold")}
            >
              {option}x
            </Button>
          ))}
        </div>

        <span className="ml-auto text-xs text-muted-foreground">
          Candle {Math.min(cursorIndex + 1, candles.length)} / {candles.length}
        </span>
      </div>

      <Slider
        value={[cursorIndex]}
        min={0}
        max={maxIndex}
        step={1}
        onValueChange={([value]) => setCursor(value ?? 0)}
        aria-label="Replay scrub position"
      />
    </div>
  );
}
