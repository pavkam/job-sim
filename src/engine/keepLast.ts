import type { Progress, Scenario } from '../contract';
import { paceFor, type Pace } from './pace';

/** Share pending calls and keep the last few answers. A pending call can still be stopped, however many new ones came along. */
export function keepLast<T, Heard = Progress>(
  work: (scenario: Scenario, tell: (heard: Heard) => void, pace: Pace) => Promise<T>,
  most = 1,
  keyFor: (scenario: Scenario) => string = scenario => JSON.stringify(scenario),
): ((scenario: Scenario, hear?: (heard: Heard) => void) => Promise<T>) & {
  forget(key: string): void;
  ready(scenario: Scenario): Promise<T> | undefined;
} {
  interface Kept {
    readonly answer: Promise<T>;
    readonly listeners: Set<(heard: Heard) => void>;
    readonly users: Set<string>;
    cancelled: boolean;
  }
  const pending = new Map<string, Kept>();
  const kept = new Map<string, Promise<T>>();
  const remember = (key: string, answer: Promise<T>) => {
    kept.delete(key);
    kept.set(key, answer);
    const [oldest] = kept.keys();
    if (kept.size > most && oldest !== undefined) {
      kept.delete(oldest);
    }
    return answer;
  };
  const ask = (scenario: Scenario, hear?: (heard: Heard) => void): Promise<T> => {
    const key = keyFor(scenario);
    const known = kept.get(key);
    if (known) {
      return remember(key, known);
    }
    const running = pending.get(key);
    if (running) {
      running.users.add(JSON.stringify(scenario));
      if (hear) {
        running.listeners.add(hear);
      }
      return running.answer;
    }
    const listeners = new Set<(heard: Heard) => void>(hear ? [hear] : []);
    const one: Kept = {
      listeners,
      users: new Set([JSON.stringify(scenario)]),
      cancelled: false,
      answer: Promise.resolve().then(async () => {
        const pace = paceFor(() => one.cancelled);
        await pace(0);
        return work(scenario, heard => listeners.forEach(listener => listener(heard)), pace);
      }),
    };
    pending.set(key, one);
    const finish = (ok: boolean) => {
      listeners.clear();
      if (pending.get(key) === one) {
        pending.delete(key);
        if (ok) {
          void remember(key, one.answer);
        }
      }
    };
    one.answer.then(
      () => finish(true),
      () => finish(false),
    );
    return one.answer;
  };
  const forget = (key: string): void => {
    kept.delete(key);
    for (const [shared, one] of pending) {
      if (one.users.delete(key) && !one.users.size) {
        one.cancelled = true;
        one.listeners.clear();
        pending.delete(shared);
      }
    }
  };
  return Object.assign(ask, { forget, ready: (scenario: Scenario) => kept.get(keyFor(scenario)) });
}
