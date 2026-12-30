/** Keeps the build of the data cheap: not again when nothing changed, and never two at a time on one computer. */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { isRunning } from './swap.ts';

/** Everything the build reads. The licences of the libraries follow from the lock file. */
const READ = ['data', 'docs/model', 'model', 'package-lock.json', 'scripts/build-data', 'src'];

/** What the build makes itself, and raw downloads that it never opens. */
const LEFT_OUT = /^(?:build|raw)(?:[/\\]|$)/;

/** A mark of all that goes into the build. Another year counts too, since records grow old. */
export function markOf(root: string, year: number): string {
  const hash = createHash('sha256').update(String(year));
  const add = (path: string) => hash.update(path).update(readFileSync(join(root, path)));
  for (const part of READ.filter(path => existsSync(join(root, path)))) {
    if (part.includes('.')) {
      add(part);
      continue;
    }
    readdirSync(join(root, part), { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile())
      .map(({ parentPath, name }) => join(parentPath, name).slice(join(root, part).length + 1))
      .filter(path => part !== 'data' || !LEFT_OUT.test(path))
      .sort()
      .forEach(path => add(join(part, path)));
  }
  return hash.digest('hex');
}

const LOCK = join(tmpdir(), 'if-ai-works-data.lock');

function take(lock: string): boolean {
  try {
    writeFileSync(lock, String(process.pid), { flag: 'wx' });
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') {
      throw error;
    }
    return false;
  }
}

function holderOf(lock: string): number | undefined {
  try {
    return Number(readFileSync(lock, 'utf8')) || undefined;
  } catch {
    return undefined;
  }
}

/** Runs `work` when no other build runs on this computer: each needs most of a GB, and several at once stop a small one. */
export async function alone(work: () => void | Promise<void>, lock = LOCK): Promise<void> {
  const pause = new Int32Array(new SharedArrayBuffer(4));
  for (let waited = 0; !take(lock); waited += 1) {
    const holder = holderOf(lock);
    if (holder !== undefined && !isRunning(holder)) {
      rmSync(lock, { force: true });
      continue;
    }
    if (waited === 0) {
      console.error('Another build of the data runs on this computer. Waiting for it to end.');
    }
    Atomics.wait(pause, 0, 0, 300);
  }
  const free = () => {
    if (holderOf(lock) === process.pid) {
      rmSync(lock, { force: true });
    }
  };
  process.once('exit', free);
  try {
    await work();
  } finally {
    free();
    process.off('exit', free);
  }
}
