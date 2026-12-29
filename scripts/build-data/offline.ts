/** Tells the part that works offline which files there are, and gives it a version that changes when any of them does. */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

/** Name of the file in the build. It lies beside index.html, because it may only answer for its own folder. */
export const OFFLINE = 'offline.js';

export interface Lists {
  readonly version: string;
  readonly first: readonly string[];
  readonly later: readonly string[];
}

/** The records behind single numbers come last. They are the largest part, and only an (i) needs them. */
export function listsOf(publicFolder: string, built: readonly string[]): Lists {
  const files = readdirSync(publicFolder, { recursive: true, encoding: 'utf8' })
    .map(path => path.replaceAll('\\', '/'))
    .filter(path => path.endsWith('.json'))
    .sort();
  const isFirst = (path: string) =>
    /^data\/[^/]+$/.test(path) || path === 'map/world-50m.json' || path.endsWith('/index.json');
  const isRecord = (path: string) => path.startsWith('data/records/');
  const hash = createHash('sha256').update(built.join());
  files.forEach(path => hash.update(path).update(readFileSync(join(publicFolder, path))));
  return {
    version: hash.digest('base64url').slice(0, 10),
    first: ['./', ...built.filter(path => path.startsWith('assets/')), ...files.filter(isFirst)],
    later: [...files.filter(path => !isFirst(path) && !isRecord(path)), ...files.filter(isRecord)],
  };
}

export function offline(): Plugin {
  let publicFolder = '';
  return {
    name: 'offline',
    apply: 'build',
    configResolved: config => {
      publicFolder = config.publicDir;
    },
    generateBundle: (_, bundle) => {
      const chunk = bundle[OFFLINE];
      if (chunk?.type !== 'chunk') {
        throw new Error(`The build has no ${OFFLINE}`);
      }
      const lists = listsOf(publicFolder, Object.keys(bundle).sort());
      chunk.code = chunk.code.replace('__OFFLINE__', () => JSON.stringify(lists));
    },
  };
}
