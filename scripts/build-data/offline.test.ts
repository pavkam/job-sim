import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { listsOf } from './offline.ts';

let folder = '';
const put = (path: string, text = '{}') => {
  mkdirSync(dirname(join(folder, path)), { recursive: true });
  writeFileSync(join(folder, path), text);
};

beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), 'offline-'));
  for (const path of [
    'data/countries.json',
    'data/country/USA.json',
    'data/records/USA.json',
    'map/world-50m.json',
    'map/world-10m.json',
    'map/regions/index.json',
  ]) {
    put(path);
  }
});
afterEach(() => rmSync(folder, { recursive: true }));

test('what every screen needs comes first, records last, and nothing is left out', () => {
  const { first, later } = listsOf(folder, ['assets/index-1.js', 'index.html', 'offline.js']);
  expect(first).toEqual([
    './',
    'assets/index-1.js',
    'data/countries.json',
    'map/regions/index.json',
    'map/world-50m.json',
  ]);
  expect(later).toEqual(['data/country/USA.json', 'map/world-10m.json', 'data/records/USA.json']);
});

test('the version changes with the code, with any number and with nothing else', () => {
  const versionOf = (built = ['assets/index-1.js']) => listsOf(folder, built).version;
  const before = versionOf();
  expect(versionOf()).toBe(before);
  expect(versionOf(['assets/index-2.js'])).not.toBe(before);
  put('data/records/USA.json', '{"gdp":1}');
  expect(versionOf()).not.toBe(before);
});
