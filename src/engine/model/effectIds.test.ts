import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { EFFECTS } from '../../../model/effects';
import { CAUSES, type CauseInfo } from './causes';

/** Every effect in model/effects, whatever the country. */
const known = new Set(EFFECTS.map(({ id }) => id));

/** The ids that the engine's code reads by name, as in effects.of('…'); ids put together from parts are checked as they run. */
function namedInCode(): string[] {
  const files = readdirSync('src/engine', { recursive: true, encoding: 'utf8' }).filter(
    path => path.endsWith('.ts') && !path.endsWith('.test.ts'),
  );
  return files.flatMap(path =>
    [
      ...readFileSync(`src/engine/${path}`, 'utf8').matchAll(
        /\.(?:of|maybe|range|lag|ofBand)\(\s*'([a-z0-9_]+)'/g,
      ),
    ].map(([, id]) => id!),
  );
}

it('reads no effect by an id that model/effects lacks', () => {
  const ids = namedInCode();
  expect(ids.length).toBeGreaterThan(50);
  expect([...new Set(ids)].filter(id => !known.has(id))).toEqual([]);
});

it('names no effect in a cause that model/effects lacks', () => {
  const named = Object.values<readonly CauseInfo[]>(CAUSES).flatMap(causes =>
    causes.flatMap(({ effects }) => effects ?? []),
  );
  expect([...new Set(named)].filter(id => !known.has(id))).toEqual([]);
});
