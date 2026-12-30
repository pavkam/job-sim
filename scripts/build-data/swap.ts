/** Puts new files in place of old ones in one step, so that an open app never meets half-written ones. */
import { existsSync, mkdirSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';

const TRIES = 5;
const NAME = /^swap-(\d+)-/;

export function isRunning(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    // Not ours to signal, but there.
    return (error as NodeJS.ErrnoException).code === 'EPERM';
  }
}

/** What runs that died have left behind. */
function clean(workshop: string): void {
  for (const name of readdirSync(workshop)) {
    const pid = NAME.exec(name)?.[1];
    if (pid !== undefined && !isRunning(Number(pid))) {
      rmSync(join(workshop, name), { recursive: true, force: true });
    }
  }
}

/**
 * Fills a new folder or file beside, in `workshop`, then renames it to `target`. If anything fails, the old one stays.
 * Both must be on the same disk.
 */
export function replace(target: string, workshop: string, fill: (path: string) => void): void {
  mkdirSync(workshop, { recursive: true });
  mkdirSync(dirname(target), { recursive: true });
  clean(workshop);
  const fresh = join(workshop, `swap-${process.pid}-new`);
  const old = join(workshop, `swap-${process.pid}-old`);
  const drop = (path: string) => rmSync(path, { recursive: true, force: true });
  drop(fresh);
  try {
    fill(fresh);
    for (let k = 1; ; k += 1) {
      drop(old);
      try {
        if (existsSync(target)) {
          renameSync(target, old);
        }
        renameSync(fresh, target);
        return;
      } catch (error) {
        if (!existsSync(target) && existsSync(old)) {
          renameSync(old, target);
        }
        // Another run may have put its files there at this very moment.
        if (k === TRIES) {
          throw error;
        }
      }
    }
  } finally {
    drop(fresh);
    drop(old);
  }
}
