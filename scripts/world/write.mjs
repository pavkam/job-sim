/** Puts the files that files.mjs makes into model/. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import prettier from 'prettier';

const config = { ...(await prettier.resolveConfig('model/x.ts')), parser: 'typescript' };
/** Prettier may break a long line another way once it has broken it, so until nothing changes. */
export async function format(text) {
  let [before, now] = [text, await prettier.format(text, config)];
  while (now !== before) {
    [before, now] = [now, await prettier.format(now, config)];
  }
  return now;
}
export async function formatted(files) {
  const made = new Map();
  for (const [path, text] of files) {
    made.set(path, await format(text));
  }
  return made;
}

export function put(path, text) {
  mkdirSync(dirname(path), { recursive: true });
  // What is the same stays untouched, so that a build sees no change.
  if (!existsSync(path) || readFileSync(path, 'utf8') !== text) {
    writeFileSync(path, text);
  }
}
