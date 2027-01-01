import { savedStories } from './data/stories';
import { STAMP } from '../share/stamp';
import { download } from './data/download';
import { createHost } from './host';
import type { Progress, WorldRun } from '../contract';
import type { Call, Request, Response } from './messages';

const get = (name: string) => fetch(new URL(name, self.name));
const host = createHost(
  path => download(path, get),
  import.meta.env.PROD ? savedStories(path => download(path, get, []), STAMP) : undefined,
);

/** How many arguments come before the report, for the calls that have one. */
const FOLLOWED: Partial<Record<Call, number>> = { run: 1, world: 1, runInWorld: 2 };

async function answer({ id, call, args }: Request): Promise<Response> {
  try {
    const report = (progress: Progress): void =>
      self.postMessage({ id, progress } satisfies Response);
    // The calls that can take long hear how far they are. Their report comes after their own arguments, and then what hears the parts of a world.
    const onPart = (part: WorldRun): void => self.postMessage({ id, part } satisfies Response);
    const all =
      FOLLOWED[call] === undefined ? args : [...args.slice(0, FOLLOWED[call]), report, onPart];
    const value = await (host[call] as (...all: readonly unknown[]) => unknown)(...all);
    return { id, ok: true, value };
  } catch (error) {
    return { id, ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}

self.addEventListener('message', ({ data }: MessageEvent<Request>) => {
  void answer(data).then(response => self.postMessage(response));
});
