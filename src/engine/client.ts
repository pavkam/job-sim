import {
  WORLD,
  type Progress,
  type Ranges,
  type Run,
  type Scenario,
  type Simulator,
  type WorldRun,
} from '../contract';
import { roughRanges, WORLD_DRAWS } from './rough';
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

/** What someone who waits hears on the way. */
interface Following {
  readonly onProgress?: ((progress: Progress) => void) | undefined;
  readonly onPart?: ((part: WorldRun) => void) | undefined;
}

/** Work in many small pieces that waits behind everything else. */
interface Background {
  readonly stop: (key: string) => void;
  /** Asks for the next piece: a number says how much is done, anything else is the answer. */
  readonly ask: () => Promise<unknown>;
  /** Whether a newer call took its place. */
  readonly stale: () => boolean;
  readonly resolve: (value: unknown) => void;
  readonly reject: (error: unknown) => void;
}

/**
 * Workers of their own for the rough range of the world, beside the one that does everything else. Without them, or with fewer
 * than four cores, or on a phone, the world has no range.
 */
export interface Spares {
  readonly start: () => Port;
  readonly cores: number;
  readonly phone: boolean;
}

/** Where the page can start more workers: the page says how many cores it has and whether it is a phone. */
export function sparesFor(data: string, page: Omit<Spares, 'start'>): Spares {
  return { ...page, start: () => startWorker(data) };
}

/** The world runs of the rough range, on spare workers, each one draw at a time. */
interface WorldPool {
  /** Runs the draws not yet done for this scenario. Resolves when all are done, or when stopped. */
  readonly run: (scenario: Scenario) => Promise<readonly (readonly Float32Array[])[] | undefined>;
  /** How many draws of the scenario are done. */
  readonly done: (scenario: Scenario) => number;
  /** Whether the draws are those of this scenario, as `JSON.stringify` writes it. */
  readonly isFor: (key: string) => boolean;
  /** Ends every spare worker at once. Draws already done are kept. */
  readonly stop: () => void;
}

function worldPool({ start, cores }: Spares): WorldPool {
  const size = Math.max(1, Math.floor(cores / 2));
  let kept: { readonly key: string; readonly draws: (readonly Float32Array[] | undefined)[] } = {
    key: '',
    draws: [],
  };
  let workers: Port[] = [];
  let stopped: (() => void)[] = [];
  const stop = (): void => {
    workers.forEach(worker => worker.terminate());
    workers = [];
    stopped.forEach(end => end());
    stopped = [];
  };
  const keptFor = (scenario: Scenario) => {
    const key = JSON.stringify(scenario);
    if (kept.key !== key) {
      kept = { key, draws: Array.from({ length: WORLD_DRAWS }, () => undefined) };
    }
    return kept;
  };
  /** One draw on one worker. Undefined when the worker was ended. */
  const drawOn = (worker: Port, scenario: Scenario, k: number) =>
    new Promise<Float32Array[] | undefined>((resolve, reject) => {
      stopped.push(() => resolve(undefined));
      worker.addEventListener('message', ({ data }) => {
        if ('ok' in data) {
          if (data.ok) {
            resolve(data.value as Float32Array[]);
          } else {
            reject(new Error(data.error));
          }
        }
      });
      worker.addEventListener('error', ({ message }) =>
        reject(
          new Error(`A worker of the world's range broke off${message ? `: ${message}` : ''}`),
        ),
      );
      worker.postMessage({ id: k, call: 'worldDraw', args: [scenario, k] });
    });
  return {
    done: scenario => keptFor(scenario).draws.filter(Boolean).length,
    isFor: key => kept.key === key,
    stop,
    run: async scenario => {
      stop();
      const mine = keptFor(scenario);
      const missing = mine.draws.flatMap((draw, k) => (draw ? [] : [k]));
      let ended = false;
      stopped.push(() => (ended = true));
      const lane = async (): Promise<void> => {
        const worker = start();
        workers.push(worker);
        try {
          for (let k = missing.shift(); k !== undefined && !ended; k = missing.shift()) {
            const draw = await drawOn(worker, scenario, k);
            if (draw === undefined) {
              return;
            }
            mine.draws[k] = draw;
          }
        } finally {
          // A worker that is done gives its core back at once.
          worker.terminate();
          workers = workers.filter(other => other !== worker);
        }
      };
      await Promise.all(Array.from({ length: Math.min(size, missing.length) }, lane));
      return mine.draws.every(Boolean) ? (mine.draws as Float32Array[][]) : undefined;
    },
  };
}

export function createSimulator(port: Port, spares?: Spares): Simulator {
  const pool =
    spares !== undefined && spares.cores >= 4 && !spares.phone ? worldPool(spares) : undefined;
  const open = new Map<
    number,
    {
      resolve: (value: never) => void;
      reject: (error: Error) => void;
      onProgress: ((progress: Progress) => void) | undefined;
      onPart: ((part: WorldRun) => void) | undefined;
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
    if ('part' in data) {
      waiting?.onPart?.(data.part);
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
    { onProgress, onPart }: Following,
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
      // Another run goes before the world's range: its workers give their cores back at once. Questions about the world that is
      // there are short and leave them alone, or whoever opens one (i) or country after another would make them begin again.
      if (key !== undefined && !pool?.isFor(key)) {
        pool?.stop();
      }
      open.set(id, { resolve, reject, onProgress, onPart, key });
      port.postMessage({ id, call, args });
    });
  const ask = <T>(call: Call, ...args: readonly unknown[]): Promise<T> =>
    askAndFollow<T>({}, call, ...args);

  const run = newestOnly((scenario, following) =>
    askAndFollow(following as Following, 'run', scenario),
  );
  const world = newestOnly((scenario, following) =>
    askAndFollow(following as Following, 'world', scenario),
  );
  /** The newest world call while it isn't answered. Equal calls share it. */
  let newestWorld:
    | {
        readonly key: string;
        readonly answer: ReturnType<Simulator['world']>;
        readonly listeners: Set<Following>;
        /** The months that are done, for those who ask later. */
        part?: WorldRun;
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
    ...scenarios: readonly Scenario[]
  ): Promise<T | undefined> =>
    new Promise((resolve, reject) => {
      // One piece at a time, and the world's takes long. What it has done is kept.
      pool?.stop();
      const keys = scenarios.map(scenario => JSON.stringify(scenario));
      let stopped = false;
      const job: Background = {
        ask: askForPart,
        stale: () => stopped || stale(),
        stop: key => {
          if (keys.includes(key)) {
            stopped = true;
            resolve(undefined);
          }
        },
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
  /** The next piece of the world's range: all of it, or how much is done when something else came first. */
  const worldPart = async (scenario: Scenario, stale: () => boolean): Promise<Ranges | number> => {
    const draws = await pool!.run(scenario);
    if (draws === undefined || stale()) {
      return pool!.done(scenario) / WORLD_DRAWS;
    }
    // The main run is the one on screen, kept by the worker.
    const main = await ask<Run | undefined>('run', scenario);
    return main === undefined ? 0 : roughRanges(scenario, main, draws);
  };
  return {
    taxonomy: () => ask('taxonomy'),
    countries: () => ask('countries'),
    country: iso3 => ask('country', iso3),
    // A refinement may run for seconds in the background. It must not hold up the next foreground question.
    run: (scenario, onProgress) =>
      scenario.buyers === 'world'
        ? askAndFollow({ onProgress }, 'run', scenario)
        : (run(scenario, { onProgress }) as ReturnType<Simulator['run']>),
    world: (scenario, onProgress, onPart) => {
      const key = JSON.stringify(scenario);
      if (newestWorld?.key !== key) {
        const listeners = new Set<Following>();
        // Only the newest call is told, so that a progress line doesn't run twice while someone drags.
        const tell: Following = {
          onProgress: progress => {
            if (newestWorld?.listeners === listeners) {
              listeners.forEach(one => one.onProgress?.(progress));
            }
          },
          onPart: part => {
            if (newestWorld?.listeners === listeners) {
              newestWorld.part = part;
              listeners.forEach(one => one.onPart?.(part));
            }
          },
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
      newestWorld.listeners.add({ onProgress, onPart });
      if (newestWorld.part) {
        onPart?.(newestWorld.part);
      }
      return newestWorld.answer;
    },
    range: scenario => {
      const mine = ++newestRange;
      if (scenario.where === WORLD) {
        return pool === undefined
          ? Promise.resolve(undefined)
          : later(
              () => worldPart(scenario, () => mine !== newestRange),
              () => mine !== newestRange,
              true,
              scenario,
            );
      }
      // The lines on screen come before any comparison.
      return later(
        () => ask('rangePart', scenario),
        () => mine !== newestRange,
        true,
        scenario,
      );
    },
    rangeOfDifference: (scenario, other) => {
      const mine = JSON.stringify(other);
      newestOther = mine;
      return later(
        () => ask('differencePart', scenario, other),
        () => mine !== newestOther,
        false,
        scenario,
        other,
      );
    },
    contrast: (scenario, other) => {
      const mine = ++newestContrast;
      return later(
        () => ask('contrastPart', scenario, other),
        () => mine !== newestContrast,
        true,
        scenario,
      );
    },
    runInWorld: (scenario, iso3, onProgress) =>
      askAndFollow({ onProgress }, 'runInWorld', scenario, iso3),
    cancel: scenario => {
      const key = JSON.stringify(scenario);
      // A stopped graph stops requesting further range draws and comparisons too.
      background.forEach(job => job.stop(key));
      if (pool?.isFor(key)) {
        pool.stop();
      }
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
    priceCrises: () => ask('priceCrises'),
    dispose: () => {
      pool?.stop();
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
