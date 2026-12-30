import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { openLibrary } from '../data/library';
import { TAXONOMY } from '../taxonomy';
import { readEffects } from './effects';
import { prepare } from './start';

/** `npm test` writes the data first. */
const read = (path: string): Promise<unknown> =>
  Promise.resolve(JSON.parse(readFileSync(join('public/data', path), 'utf8')) as unknown);

it('lets no kind of business lose more than all its sales abroad, keeps all exports and says where the sources disagree', async () => {
  const library = openLibrary(read);
  const records = await library.effects();
  const all = (await library.list()).map(({ iso3 }) => iso3).filter(iso3 => iso3 !== 'WLD');
  const told: string[] = [];
  for (const iso3 of all) {
    const country = await library.country(iso3);
    const { sectors, exports, gdp } = prepare(country, readEffects(records, country), TAXONOMY);
    sectors.byExports.forEach(value => expect(value).toBeLessThanOrEqual(1 + 1e-9));
    const lost = sectors.byExports.reduce(
      (sum, value, s) => sum + value * sectors.valueAdded[s]!,
      0,
    );
    expect(lost).toBeLessThanOrEqual(exports / gdp + 1e-9);
    if (sectors.oversold) {
      told.push(iso3);
      expect(sectors.oversold.share).toBeGreaterThan(0);
      expect(sectors.oversold.sectors.length).toBeGreaterThan(0);
    }
  }
  // Goods from elsewhere pass through Hong Kong, so it sells more abroad than it makes. Taiwan's mix of business, from the
  // OECD trade tables, the US's, from its own accounts, and Brunei's, from the UN's, fit.
  expect(told).toContain('HKG');
  expect(told).not.toContain('BRN');
  expect(told).not.toContain('TWN');
  expect(told).not.toContain('USA');
}, 120_000);
