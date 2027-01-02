/** What the panel of sources says where two counts of closed firms don't fit: docs/model/closures-check.md. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { IndicatorId } from '../contract';
import { recordsOf } from '../engine/explain';
import { openProofs } from '../engine/proofs/cases';
import { gapNote, gapsOver, type PopulationYear } from '../../scripts/data/lib/populationGap.mjs';
import { checkLines } from './checks';

const read = (path: string) => JSON.parse(readFileSync(path, 'utf8')) as unknown;
const { rows } = read('model/businessPopulation.json') as {
  rows: Record<'businesses' | 'employers', (PopulationYear & { iso3: string })[]>;
};
const { library } = openProofs(path => Promise.resolve(read(`public/data/${path}`)));
const shownOf = async (iso3: string, id: IndicatorId) =>
  recordsOf(await library.country(iso3), id, {
    records: await library.records(iso3),
    library: await library.sources(),
  });
const OPEN = [
  ['businesses', 'GRC'],
  ['employers', 'BEL'],
  ['employers', 'EST'],
  ['employers', 'GRC'],
  ['employers', 'ROU'],
] as const;

describe('closed firms in the panel of sources', () => {
  it('tells the gap of every year at each kind of business, and claims no missed closings', async () => {
    for (const [who, iso3] of OPEN) {
      const words = gapNote(who, gapsOver(rows[who].filter(row => row.iso3 === iso3))!);
      // Farming and a few more kinds aren't in Eurostat's tables and come from elsewhere.
      const facts = (await shownOf(iso3, `${who}_closing`)).filter(({ locator }) =>
        locator.startsWith('bd_'),
      );
      expect(facts.length).toBeGreaterThan(5);
      for (const fact of facts) {
        const lines = checkLines(fact).filter(
          ({ kind, sign }) => kind === 'total' && sign === 'open',
        );
        const shown = lines.flatMap(({ text, notes }) => [text, ...notes]).join(' ');
        expect(shown, `${iso3} ${fact.key}`).toContain(words);
        expect(shown).not.toContain('misses many');
      }
    }
  });

  it('shows no closings for Albania, and says why at its openings', async () => {
    expect(await shownOf('ALB', 'businesses_closing')).toEqual([]);
    const openings = await shownOf('ALB', 'businesses_opening');
    expect(openings.length).toBeGreaterThan(5);
    for (const { method } of openings) {
      expect(method?.explanation).toContain('left out for Albania');
    }
  });
});
