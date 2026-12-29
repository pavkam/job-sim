import { spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { replace } from './swap.ts';

let root = '';
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'swap-'));
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

const put = (folder: string, files: Readonly<Record<string, string>>) => {
  mkdirSync(folder, { recursive: true });
  Object.entries(files).forEach(([name, text]) => writeFileSync(join(folder, name), text));
};
const target = () => join(root, 'public/data');
const workshop = () => join(root, 'build');

test('the new folder takes the place of the old one, with nothing of it left', () => {
  put(target(), { 'a.json': 'old', 'gone.json': 'old' });
  replace(target(), workshop(), path => {
    put(path, { 'a.json': 'new' });
    // While it is being written, the app still reads the old files.
    expect(readFileSync(join(target(), 'a.json'), 'utf8')).toBe('old');
  });
  expect(readdirSync(target())).toEqual(['a.json']);
  expect(readFileSync(join(target(), 'a.json'), 'utf8')).toBe('new');
  expect(readdirSync(workshop())).toEqual([]);
});

test('if writing fails, the old files stay', () => {
  put(target(), { 'a.json': 'old' });
  expect(() =>
    replace(target(), workshop(), path => {
      put(path, { 'a.json': 'half' });
      throw new Error('disk full');
    }),
  ).toThrow('disk full');
  expect(readFileSync(join(target(), 'a.json'), 'utf8')).toBe('old');
  expect(readdirSync(workshop())).toEqual([]);
});

test('what a dead run left behind goes, and everything else stays', () => {
  const { pid } = spawnSync(process.execPath, ['--version']);
  put(join(workshop(), `swap-${pid}-new`), { 'a.json': 'left' });
  put(workshop(), { 'other.sqlite': 'keep' });
  replace(target(), workshop(), path => put(path, { 'a.json': 'new' }));
  expect(readdirSync(workshop())).toEqual(['other.sqlite']);
});

test('a single file works too', () => {
  const file = join(root, 'build/all.sqlite');
  put(workshop(), { 'all.sqlite': 'old' });
  replace(file, workshop(), path => writeFileSync(path, 'new'));
  expect(readFileSync(file, 'utf8')).toBe('new');
  expect(existsSync(join(workshop(), `swap-${process.pid}-old`))).toBe(false);
});
