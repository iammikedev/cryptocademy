import type {
  ProgressionEvent,
  ProgressionEventHandler,
  ProgressionEventMap,
  ProgressionEventName,
  Unsubscribe,
} from "@/features/progress/types/events";

/**
 * Lightweight typed pub/sub for progression.
 * No React dependency — safe for stores, utils, and future workers.
 */
export class ProgressionEventBus {
  private readonly handlers = new Map<
    ProgressionEventName,
    Set<ProgressionEventHandler<ProgressionEventName>>
  >();

  private readonly anyHandlers = new Set<(event: ProgressionEvent) => void>();

  on<E extends ProgressionEventName>(event: E, handler: ProgressionEventHandler<E>): Unsubscribe {
    const existing = this.handlers.get(event) ?? new Set();
    existing.add(handler as ProgressionEventHandler<ProgressionEventName>);
    this.handlers.set(event, existing);
    return () => {
      existing.delete(handler as ProgressionEventHandler<ProgressionEventName>);
    };
  }

  onAny(handler: (event: ProgressionEvent) => void): Unsubscribe {
    this.anyHandlers.add(handler);
    return () => {
      this.anyHandlers.delete(handler);
    };
  }

  once<E extends ProgressionEventName>(event: E, handler: ProgressionEventHandler<E>): Unsubscribe {
    const unsubscribe = this.on(event, (payload, full) => {
      unsubscribe();
      handler(payload, full);
    });
    return unsubscribe;
  }

  emit<E extends ProgressionEventName>(event: E, payload: ProgressionEventMap[E]): ProgressionEvent<E> {
    const full: ProgressionEvent<E> = { type: event, payload, at: Date.now() };
    const set = this.handlers.get(event);
    if (set) {
      for (const handler of set) {
        (handler as ProgressionEventHandler<E>)(payload, full);
      }
    }
    for (const handler of this.anyHandlers) {
      handler(full as ProgressionEvent);
    }
    return full;
  }

  clear(): void {
    this.handlers.clear();
    this.anyHandlers.clear();
  }
}

/** Singleton bus used by the progress store and UI hooks. */
export const progressionBus = new ProgressionEventBus();

export function emitProgressionEvent<E extends ProgressionEventName>(
  event: E,
  payload: ProgressionEventMap[E],
): ProgressionEvent<E> {
  return progressionBus.emit(event, payload);
}
