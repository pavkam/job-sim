import type { Progress, Simulator } from '../contract';
import type { Call, Request, Response } from './messages';

export interface PortEvents {
  readonly message: { readonly data: Response };
  /** The worker could not load, or broke in a way that it can't report itself. */
  readonly error: { readonly message?: string };
}

/** The part of a Worker that the client needs. */
export interface Port {
  postMessage(request: Request): void;
  addEventListener<Type extends keyof PortEvents>(
    type: Type,
    listener: (event: PortEvents[Type]) => void,
  ): void;
  terminate(): void;
}

/** Milliseconds without another call before work in the background goes on. */
const QUIET = 150;

/** The app may lie in any folder, and only the page knows which. So the worker gets the place of the data as its name. */
export function startWorker(data: string): Port {
  return new Worker(new URL('./worker.ts', import.meta.url), { type: 'module', name: data });
}

/** Work in many small pieces that waits behind everything else. */
interface Background {
  /** Asks for the next piece: a number says how much is done, anything else is the answer. */
  readonly ask: () => Promise<unknown>;
  /** Whether a newer call took its place. */
  readonly stale: () => boolean;
  readonly resolve: (value: unknown) => void;
  readonly reject: (error: unknown) => void;
}

export function createSimulator(port: Port): Simulator {
  const open = new Map<
    number,
    {
      resolve: (value: never) => void;
      reject: (error: Error) => void;
      onProgress: ((progress: Progress) => void) | undefined;
      /** The scenario asked about, for `cancel`. */
      key: string | undefined;
    }
  >();
  let next = 0;
  /** Set once nobody will answer any more. */
  let closed: Error | undefined;
  let idle: (() => void)[] = [];
  const sleepUntilIdle = (): Promise<void> => new Promise(resolve => idle.push(resolve));
  port.addEventListener('message', ({ data }) => {
    const waiting = open.get(data.id);
    if ('progress' in data) {
      waiting?.onProgress?.(data.progress);
      return;
    }
    open.delete(data.id);
    if (data.ok) {
      waiting?.resolve(data.value as never);
    } else {
      waiting?.reject(new Error(data.error));
    }
    if (open.size === 0) {
      wakeIdle();
    }
  });
  const wakeIdle = (): void => {
    idle.forEach(wake => wake());
    idle = [];
  };
  const close = (reason: string): void => {
    const error = (closed ??= new Error(reason));
    open.forEach(({ reject }) => reject(error));
    open.clear();
    wakeIdle();
  };
  port.addEventListener('error', ({ message }) =>
    close(`The simulator could not start or broke off${message ? `: ${message}` : ''}`),
  );
  const askAndFollow = <T>(
    onProgress: ((progress: Progress) => void) | undefined,
    call: Call,
    ...args: readonly unknown[]
  ): Promise<T> =>
    new Promise<T>((resolve, reject) => {
      if (closed) {
        reject(closed);
        return;
      }
      const id = next++;
      const key = CANCELLED.includes(call) ? JSON.stringify(args[0]) : undefined;
      open.set(id, { resolve, reject, onProgress, key });
      port.postMessage({ id, call, args });
    });
  const ask = <T>(call: Call, ...args: readonly unknown[]): Promise<T> =>
    askAndFollow<T>(undefined, call, ...args);

  type Told = ((progress: Progress) => void) | undefined;
  const run = newestOnly((scenario, onProgress) =>
    askAndFollow(onProgress as Told, 'run', scenario),
  );
  const world = newestOnly((scenario, onProgress) =>
    askAndFollow(onProgress as Told, 'world', scenario),
  );
  /** The newest world call while it isn't answered. Equal calls share it. */
  let newestWorld:
    | {
        readonly key: string;
        readonly answer: ReturnType<Simulator['world']>;
        readonly listeners: Set<(progress: Progress) => void>;
      }
    | undefined;
  let newestRange = 0;
  let newestOther: string | undefined;
  let newestContrast = 0;
  /** One piece at a time, from the first in line. Two at once would each wait for the other to be quiet. */
  const background: Background[] = [];
  let working = false;
  const work = async (): Promise<void> => {
    if (working) {
      return;
    }
    working = true;
    while (background.length > 0) {
      // Everything else goes first, above all the runs while someone drags.
      while (open.size > 0) {
        await sleepUntilIdle();
        // The next run of a drag follows a moment after the last.
        await new Promise(resolve => setTimeout(resolve, QUIET));
      }
      const job = background[0]!;
      const finish = (end: () => void): void => {
        background.splice(background.indexOf(job), 1);
        end();
      };
      if (job.stale()) {
        finish(() => job.resolve(undefined));
        continue;
      }
      try {
        const part = await job.ask();
        if (typeof part !== 'number') {
          finish(() => job.resolve(job.stale() ? undefined : part));
        }
      } catch (error) {
        finish(() => job.reject(error));
      }
    }
    working = false;
  };
  const later = <T>(
    askForPart: () => Promise<unknown>,
    stale: () => boolean,
    first: boolean,
  ): Promise<T | undefined> =>
    new Promise((resolve, reject) => {
      const job: Background = {
        ask: askForPart,
        stale,
        resolve: value => resolve(value as T | undefined),
        reject,
      };
      if (first) {
        background.unshift(job);
      } else {
        background.push(job);
      }
      void work();
    });
  return {
    taxonomy: () => ask('taxonomy'),
    countries: () => ask('countries'),
    country: iso3 => ask('country', iso3),
    run: (scenario, onProgress) => run(scenario, onProgress) as ReturnType<Simulator['run']>,
    world: (scenario, onProgress) => {
      const key = JSON.stringify(scenario);
      if (newestWorld?.key !== key) {
        const listeners = new Set<(progress: Progress) => void>();
        // Only the newest call is told, so that a progress line doesn't run twice while someone drags.
        const tell = (progress: Progress): void => {
          if (newestWorld?.listeners === listeners) {
            listeners.forEach(listener => listener(progress));
          }
        };
        const forget = (): void => {
          if (newestWorld?.listeners === listeners) {
            newestWorld = undefined;
          }
        };
        const answer = world(scenario, tell) as ReturnType<Simulator['world']>;
        newestWorld = { key, answer, listeners };
        answer.then(forget, forget);
      }
      if (onProgress) {
        newestWorld.listeners.add(onProgress);
      }
      return newestWorld.answer;
    },
    range: scenario => {
      const mine = ++newestRange;
      // The lines on screen come before any comparison.
      return later(
        () => ask('rangePart', scenario),
        () => mine !== newestRange,
        true,
      );
    },
    rangeOfDifference: (scenario, other) => {
      const mine = JSON.stringify(other);
      newestOther = mine;
      return later(
        () => ask('differencePart', scenario, other),
        () => mine !== newestOther,
        false,
      );
    },
    contrast: (scenario, other) => {
      const mine = ++newestContrast;
      return later(
        () => ask('contrastPart', scenario, other),
        () => mine !== newestContrast,
        true,
      );
    },
    runInWorld: (scenario, iso3, onProgress) =>
      askAndFollow(onProgress, 'runInWorld', scenario, iso3),
    cancel: scenario => {
      const key = JSON.stringify(scenario);
      // The worker stops the work at its next pause.
      ask('cancel', scenario).catch(() => undefined);
      run.drop(key);
      world.drop(key);
      if (newestWorld?.key === key) {
        newestWorld = undefined;
      }
      open.forEach((waiting, id) => {
        if (waiting.key === key) {
          open.delete(id);
          waiting.resolve(undefined as never);
        }
      });
      if (open.size === 0) {
        wakeIdle();
      }
    },
    explain: question => ask('explain', question),
    effects: () => ask('effects'),
    comparison: () => ask('comparison'),
    dispose: () => {
      port.terminate();
      close('The simulator was closed');
    },
  };
}

/** The calls that `cancel` stops waiting for. */
const CANCELLED: readonly Call[] = ['run', 'world', 'runInWorld'];

/**
 * One call at a time, with only the newest waiting behind it. A replaced call resolves to undefined, and so does a waiting one
 * that `drop` is given the scenario of.
 */
export function newestOnly(call: (...args: readonly unknown[]) => Promise<unknown>): {
  (...args: readonly unknown[]): Promise<unknown>;
  drop(key: string): void;
} {
  let busy = false;
  let waiting: { start: () => void; drop: () => void; key: string } | undefined;
  const ask = (...args: readonly unknown[]): Promise<unknown> =>
    new Promise((resolve, reject) => {
      const start = (): void => {
        busy = true;
        call(...args)
          .then(resolve, reject)
          .finally(() => {
            busy = false;
            const following = waiting;
            waiting = undefined;
            following?.start();
          });
      };
      if (!busy) {
        start();
        return;
      }
      waiting?.drop();
      waiting = { start, drop: () => resolve(undefined), key: JSON.stringify(args[0]) };
    });
  return Object.assign(ask, {
    drop: (key: string): void => {
      if (waiting?.key === key) {
        waiting.drop();
        waiting = undefined;
      }
    },
  });
}
