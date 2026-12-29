import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { frameOf, projectAll, readOutlines, unpackLine, type WorldTopology } from './outlines';
import { around, distance, equalEarth } from './projection';

const read = (scale: string) =>
  readOutlines(JSON.parse(readFileSync(`public/map/world-${scale}.json`, 'utf8')) as WorldTopology);
const world = read('50m');
const fine = read('10m');
const find = (iso3: string) => world.find(outline => outline.iso3 === iso3)!;

test('every country of the world map has a code once and also exists in the fine outlines', () => {
  const codes = world.flatMap(outline => outline.iso3 ?? []);
  expect(new Set(codes).size).toBe(codes.length);
  expect(codes).toEqual(expect.arrayContaining(['USA', 'FRA', 'NOR', 'XKX', 'PSE', 'TWN', 'SSD']));
  const fineCodes = new Set(fine.map(outline => outline.iso3));
  expect(codes.filter(code => !fineCodes.has(code))).toEqual([]);
});

test('a country alone has exactly the lines that it has on the map of the world', () => {
  for (const iso3 of ['PRT', 'USA', 'ZAF', 'LSO', 'VAT']) {
    const file = JSON.parse(
      readFileSync(`public/map/countries/${iso3}.json`, 'utf8'),
    ) as WorldTopology;
    expect(readOutlines(file)).toEqual(fine.filter(outline => outline.iso3 === iso3));
  }
});

test('areas are truthful: the parts of a country add up to its known share of the globe', () => {
  // France with its overseas regions covers 0.126% of the globe, Brazil 1.67% (8.5 of 510 million km²).
  const share = (iso3: string) =>
    find(iso3).rings.reduce((sum, ring) => sum + ring.area, 0) / (4 * Math.PI);
  expect(share('BRA')).toBeCloseTo(0.0167, 3);
  expect(share('FRA')).toBeCloseTo(0.00126, 4);
});

test('both projections put the middle of a country in the same spot', () => {
  const [x, y] = around([25, 46]).project(25, 46);
  const [ex, ey] = equalEarth.project(25, 46);
  expect(x).toBeCloseTo(ex, 9);
  expect(y).toBeCloseTo(ey, 9);
});

test('a country is framed by its main landmass', () => {
  const width = (iso3: string) => {
    const { box } = frameOf(find(iso3));
    return ((box.x1 - box.x0) * 180) / Math.PI;
  };
  // The lower 48 states without Alaska, France without Guiana, Spain without the Canaries.
  expect(width('USA')).toBeLessThan(50);
  expect(width('FRA')).toBeLessThan(12);
  expect(width('ESP')).toBeLessThan(12);
  // Both halves of Malaysia, all large islands of Japan, New Zealand and Indonesia.
  expect(width('MYS')).toBeGreaterThan(15);
  expect(width('JPN')).toBeGreaterThan(12);
  expect(width('IDN')).toBeGreaterThan(38);
  // Fiji and Russia lie on the 180th meridian.
  expect(width('FJI')).toBeLessThan(5);
  expect(width('RUS')).toBeLessThan(100);
});

test('lines unpack to degrees and project point by point', () => {
  const line = unpackLine([10_000, 50_000, 500, -250]);
  expect([...line]).toEqual([10, 50, 10.5, 49.75]);
  expect(projectAll(line, equalEarth)).toHaveLength(4);
  expect(distance([0, 0], [90, 0])).toBeCloseTo(90);
});
