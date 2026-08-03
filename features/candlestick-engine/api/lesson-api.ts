import type { CandlestickEngine } from "../core/candlestick-engine";
import type { LessonAction, LessonScript } from "../types/lesson";
import type { ReplaySpeed } from "../types/chart";

export interface LessonCallbacks {
  highlightCandles: (indices: number[], color?: string) => void;
  highlightSwing: (index: number, kind: "high" | "low") => void;
  animateBos: (direction: "bullish" | "bearish", index: number) => void;
  pauseReplay: () => void;
  resumeReplay: () => void;
  setSpeed: (speed: ReplaySpeed) => void;
  showExplanation: (title: string, body: string) => void;
  continueLesson: () => void;
  waitForClick: (hint?: string) => Promise<void>;
}

export interface LessonController {
  script: LessonScript;
  actionIndex: number;
  isComplete: boolean;
  play: () => Promise<void>;
  pause: () => void;
  step: () => Promise<void>;
  reset: () => void;
  getCurrentAction: () => LessonAction | null;
}

/**
 * Creates a lesson controller that steps through scripted actions.
 */
export function createLessonController(
  engine: CandlestickEngine,
  script: LessonScript,
  callbacks: LessonCallbacks,
): LessonController {
  let actionIndex = 0;
  let playing = false;
  let paused = false;
  let clickResolver: (() => void) | null = null;

  const pause = (): void => {
    playing = false;
    paused = true;
    engine.pause();
    callbacks.pauseReplay();
  };

  const resume = (): void => {
    paused = false;
    if (playing) {
      engine.play();
      callbacks.resumeReplay();
    }
  };

  const executeAction = async (action: LessonAction): Promise<void> => {
    switch (action.type) {
      case "highlight-candle":
        callbacks.highlightCandles(action.indices, action.color);
        break;
      case "highlight-swing":
        callbacks.highlightSwing(action.index, action.kind);
        break;
      case "animate-bos":
        callbacks.animateBos(action.direction, action.index);
        break;
      case "pause":
        pause();
        await new Promise<void>((resolve) => {
          setTimeout(resolve, action.durationMs);
        });
        resume();
        break;
      case "show-explanation":
        pause();
        callbacks.showExplanation(action.title, action.body);
        break;
      case "continue":
        callbacks.continueLesson();
        resume();
        break;
      case "wait-click":
        pause();
        await new Promise<void>((resolve) => {
          clickResolver = resolve;
        });
        resume();
        break;
      case "set-speed":
        engine.setSpeed(action.speed);
        callbacks.setSpeed(action.speed);
        break;
      default: {
        const _exhaustive: never = action;
        void _exhaustive;
      }
    }
  };

  const step = async (): Promise<void> => {
    const action = script.actions[actionIndex];
    if (!action) return;
    await executeAction(action);
    actionIndex += 1;
  };

  const play = async (): Promise<void> => {
    playing = true;
    paused = false;

    while (playing && actionIndex < script.actions.length) {
      if (paused) {
        await new Promise<void>((resolve) => {
          const check = (): void => {
            if (!paused) resolve();
            else requestAnimationFrame(check);
          };
          check();
        });
      }
      if (!playing) break;
      await step();
    }

    playing = false;
  };

  const reset = (): void => {
    playing = false;
    paused = false;
    actionIndex = 0;
    if (clickResolver) {
      clickResolver();
      clickResolver = null;
    }
  };

  return {
    get script() {
      return script;
    },
    get actionIndex() {
      return actionIndex;
    },
    get isComplete() {
      return actionIndex >= script.actions.length;
    },
    play,
    pause,
    step,
    reset,
    getCurrentAction: () => script.actions[actionIndex] ?? null,
  };
}