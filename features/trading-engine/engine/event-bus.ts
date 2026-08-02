import type { EngineEventHandler, EngineEventMap, EngineEventName, Unsubscribe } from "../types/events";

/**
 * Lightweight typed pub/sub for the trading engine.
 * No React dependency — safe to use in workers or Node.
 */
export class EventBus {
  private readonly handlers = new Map<EngineEventName, Set<EngineEventHandler<EngineEventName>>>();

  on<E extends EngineEventName>(event: E, handler: EngineEventHandler<E>): Unsubscribe {
    const existing = this.handlers.get(event) ?? new Set();
    existing.add(handler as EngineEventHandler<EngineEventName>);
    this.handlers.set(event, existing);
    return () => {
      existing.delete(handler as EngineEventHandler<EngineEventName>);
    };
  }

  once<E extends EngineEventName>(event: E, handler: EngineEventHandler<E>): Unsubscribe {
    const unsubscribe = this.on(event, (payload) => {
      unsubscribe();
      handler(payload);
    });
    return unsubscribe;
  }

  emit<E extends EngineEventName>(event: E, payload: EngineEventMap[E]): void {
    const set = this.handlers.get(event);
    if (!set || set.size === 0) return;
    for (const handler of set) {
      (handler as EngineEventHandler<E>)(payload);
    }
  }

  clear(): void {
    this.handlers.clear();
  }
}
