/** Progress of a long piece of work, kept outside React, so that a render that is thrown away never sets state. */
import { useSyncExternalStore } from 'react';

export interface Job<T> {
  readonly promise: Promise<T>;
  readonly subscribe: (listener: () => void) => () => void;
  /** Part done, 0 to 1. */
  readonly part: () => number;
}

export function withProgress<T>(start: (tell: (part: number) => void) => Promise<T>): Job<T> {
  const listeners = new Set<() => void>();
  let done = 0;
  const promise = start(part => {
    done = part;
    listeners.forEach(listener => listener());
  });
  return {
    promise,
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    part: () => done,
  };
}

export function useProgress(job: Job<unknown>): number {
  return useSyncExternalStore(job.subscribe, job.part, job.part);
}
