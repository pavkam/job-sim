/** A number that was worked out from others follows from them as they stand today. A landing asks only for what it touches: stale.mjs --since. */
import { spawnSync } from 'node:child_process';
import { expect, test } from 'vitest';

const MINUTES = 15;
const stale = (...args: string[]) => {
  const { stdout, stderr, status } = spawnSync(process.execPath, ['scripts/data/stale.mjs', ...args], { encoding: 'utf8' });
  return { status, said: `${stdout}${stderr}` };
};

test('a landing can ask for what it touches: every fact in the list has its place in model/', () => {
  expect(stale('--since', 'HEAD')).toMatchObject({ status: 0 });
}, 60_000);

test('what our scripts worked out from our own records still follows from them', () => {
  const { status, said } = stale();
  expect(status, said).toBe(0);
}, MINUTES * 60_000);
