import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { alone, markOf } from './once';

let root = '';
const put = (path: string, text: string): void => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
};

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'once-'));
  put('model/kit/taxonomy/a.ts', 'one');
  put('src/engine/run.ts', 'two');
  put('package-lock.json', '{}');
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

test('the mark changes with a record, with the code, with the libraries and with the year', () => {
  const marks = [markOf(root, 2026), markOf(root, 2027)];
  put('model/kit/taxonomy/a.ts', 'other');
  marks.push(markOf(root, 2026));
  put('src/engine/run.ts', 'other');
  marks.push(markOf(root, 2026));
  put('package-lock.json', '{ }');
  marks.push(markOf(root, 2026));
  expect(new Set(marks).size).toBe(marks.length);
});

test('what the build makes and raw downloads do not change it', () => {
  const before = markOf(root, 2026);
  put('data/build/last.txt', 'x');
  put('data/raw/download.csv', 'x');
  expect(markOf(root, 2026)).toBe(before);
});

test('a build holds the lock while it runs and gives it back, also when it fails', async () => {
  const lock = join(root, 'lock');
  await alone(() => {
    expect(readFileSync(lock, 'utf8')).toBe(String(process.pid));
  }, lock);
  expect(existsSync(lock)).toBe(false);
  await expect(
    alone(() => {
      throw new Error('a bad record');
    }, lock),
  ).rejects.toThrow('a bad record');
  expect(existsSync(lock)).toBe(false);
});

test('a lock that a dead build left behind stops nobody', async () => {
  const lock = join(root, 'lock');
  writeFileSync(lock, '999999999');
  let ran = false;
  await alone(() => {
    ran = true;
  }, lock);
  expect(ran).toBe(true);
});
