/** A number that was worked out from others follows from them as they stand today. A landing asks only for what it touches: stale.mjs --since. */
import { spawnSync } from 'node:child_process';
import { expect, test } from 'vitest';
import { records } from '../world/records.mjs';
import { partOf } from '../world/whose.mjs';
import { PARTS } from './lib/parts.mjs';
import { DERIVED } from './stale.mjs';

const MINUTES = 15;
const stale = (...args: string[]) => {
  const { stdout, stderr, status } = spawnSync(process.execPath, ['scripts/data/stale.mjs', ...args], { encoding: 'utf8' });
  return { status, said: `${stdout}${stderr}` };
};

test('a landing can ask for what it touches: every fact in the list has its place in model/', () => {
  expect(stale('--since', 'HEAD')).toMatchObject({ status: 0 });
}, 60_000);

// Most of them read tables by name. Food factories had a new method that no table held, so what they add was handed to nobody.
test('no number that these scripts read stands outside the tables', async () => {
  const read = new Set(Object.values(DERIVED).flatMap(({ reads }) => reads.split(' ')));
  const tables = Object.values(PARTS.facts ?? {}).map(entry => partOf(entry));
  const outside = (await records('facts')).filter(row => read.has(row.indicator ?? '') && !tables.some(holds => holds(row)));
  expect([...new Set(outside.map(({ indicator, method_id: method }) => `${indicator ?? ''} ${method ?? ''}`))]).toEqual([]);
}, 60_000);

test('what our scripts worked out from our own records still follows from them', () => {
  const { status, said } = stale();
  expect(status, said).toBe(0);
}, MINUTES * 60_000);
