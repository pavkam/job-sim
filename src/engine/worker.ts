import { createHost } from './host';
import type { Request, Response } from './messages';

const host = createHost(async path => {
  const response = await fetch(new URL(path, self.name));
  if (!response.ok) {
    throw new Error(`Could not load ${path}: ${response.status}`);
  }
  return response.json();
});

async function answer({ id, call, args }: Request): Promise<Response> {
  try {
    const report = (progress: number): void =>
      self.postMessage({ id, progress } satisfies Response);
    const all = call === 'world' ? [args[0], report] : args;
    const value = await (host[call] as (...all: readonly unknown[]) => unknown)(...all);
    return { id, ok: true, value };
  } catch (error) {
    return { id, ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}

self.addEventListener('message', ({ data }: MessageEvent<Request>) => {
  void answer(data).then(response => self.postMessage(response));
});
