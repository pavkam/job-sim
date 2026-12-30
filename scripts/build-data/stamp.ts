/** A short mark of the data and the model, so that a shared link can tell whether they changed since. */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** What a run is made of. The records, the sources and the count of checks only explain the numbers, so they don't count. */
const PARTS = ['public/data', 'src/engine', 'src/contract'];

const EXPLAINS = ['coverage.json', 'sources.json', 'different.json'];

export function stampOf(root: string): string {
  const hash = createHash('sha256');
  for (const part of PARTS.map(path => join(root, path)).filter(path => existsSync(path))) {
    const files = readdirSync(part, { recursive: true, encoding: 'utf8' })
      .filter(path => /\.(?:json|ts)$/.test(path))
      .filter(
        path =>
          !path.startsWith('records') && !EXPLAINS.includes(path) && !path.endsWith('.test.ts'),
      )
      .sort();
    for (const path of files) {
      hash.update(path).update(readFileSync(join(part, path)));
    }
  }
  return hash.digest('base64url').slice(0, 6);
}
