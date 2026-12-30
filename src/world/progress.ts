/** Progress of a long piece of work, kept outside React, so that a render that is thrown away never sets state. */
import { useSyncExternalStore } from 'react';
import { isSettled } from '../app/simulator';
import type { Progress } from '../contract';

/** The part done, 0 to 1, or that and what is being worked through. */
export type Tell = (done: number | Progress) => void;

/** What someone who waits can follow. */
export interface Followed {
  readonly subscribe: (listener: () => void) => () => void;
  /** Part done, 0 to 1. */
  readonly part: () => number;
  /** How far it is, by number: "Month 96 of 216". Empty as long as nobody knows. */
  readonly words: () => string;
  /** As it was told last. */
  readonly last: () => number | Progress;
}

export interface Job<T> extends Followed {
  readonly promise: Promise<T>;
}

const followed = new WeakMap<Promise<unknown>, Followed>();

const NOTHING_TOLD: Followed = {
  subscribe: () => () => undefined,
  part: () => 0,
  words: () => '',
  last: () => 0,
};

function say(done: number | Progress | undefined): string {
  if (typeof done !== 'object') {
    return '';
  }
  switch (done.doing) {
    case 'months':
      return `Month ${done.done} of ${done.of}`;
    case 'countries':
      return `Adding up, ${done.done} of ${done.of} countries`;
    case 'draws':
      return '';
  }
}

export function withProgress<T>(start: (tell: Tell) => Promise<T>): Job<T> {
  const listeners = new Set<() => void>();
  let done: number | Progress | undefined;
  const promise = start(now => {
    done = now;
    listeners.forEach(listener => listener());
  });
  const job: Job<T> = {
    promise,
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    part: () => (typeof done === 'object' ? done.part : (done ?? 0)),
    words: () => say(done),
    last: () => done ?? 0,
  };
  followed.set(promise, job);
  return job;
}

/** How far the work behind a promise is, if it tells. */
export const progressOf = (promise: Promise<unknown>): Followed =>
  followed.get(promise) ?? NOTHING_TOLD;

/** The same work under another promise, such as one for a part of its answer. */
export function tellsLike<T>(promise: Promise<T>, other: Followed): Promise<T> {
  followed.set(promise, other);
  return promise;
}

/** Passes on what the work behind a promise tells. */
export function passOn<T>(promise: Promise<T>, tell: Tell): Promise<T> {
  const from = progressOf(promise);
  // It may have begun a while ago.
  if (from.part() > 0) {
    tell(from.last());
  }
  const stop = from.subscribe(() => tell(from.last()));
  promise.then(stop, stop);
  return promise;
}

const PLACES = ['First', 'Second'];

/** One bar for runs that are worked out one after the other. Those that were there already don't count. */
export function inTurn(promises: readonly Promise<unknown>[]): Omit<Followed, 'last'> {
  const open = promises.filter(promise => !isSettled(promise));
  const partOf = (promise: Promise<unknown>) =>
    isSettled(promise) ? 1 : progressOf(promise).part();
  return {
    subscribe: listener => {
      const stops = open.map(promise => progressOf(promise).subscribe(listener));
      return () => stops.forEach(stop => stop());
    },
    part: () => open.reduce((sum, promise) => sum + partOf(promise), 0) / (open.length || 1),
    words: () => {
      const turn = open.findIndex(promise => partOf(promise) < 1);
      const words = turn < 0 ? '' : progressOf(open[turn]!).words();
      return words && open.length > 1
        ? `${PLACES[turn]} of ${open.length} runs, ${words.toLowerCase()}`
        : words;
    },
  };
}

type Shown = Omit<Followed, 'last'>;

export const useProgress = (job: Shown): number =>
  useSyncExternalStore(job.subscribe, job.part, job.part);

export const useProgressWords = (job: Shown): string =>
  useSyncExternalStore(job.subscribe, job.words, job.words);
