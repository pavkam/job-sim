/**
 * The table of docs/model/typical-returns.md, over all 148 places without a rent and upkeep of their own. It takes about a minute, so it
 * runs only when asked: TRIAL=1 npx vitest run --project logic src/engine/proofs/typicalReturnsTrial.test.ts
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { factOf, type Country, type Run } from '../../contract';
import { typicalReturns, withTypicalReturns } from '../model/typicalReturns';
import { aiStory, openProofs } from './cases';

const { library, places, runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
const moved = ({ metrics }: Run): number =>
  metrics.housePrices.values.at(-1)! / metrics.housePrices.values[0]! - 1;
/** The lowest, the middle and the highest, to a tenth of a percent. */
const spread = (values: readonly number[]): readonly number[] => {
  const s = values.toSorted((a, b) => a - b);
  const middle = (s[(s.length - 1) >> 1]! + s[s.length >> 1]!) / 2;
  return [s[0]!, middle, s.at(-1)!].map(x => Math.round(x * 1000) / 1000);
};

it.runIf(process.env.TRIAL === '1')(
  'gives the table of the page',
  async () => {
    const all: Country[] = [];
    for (const iso3 of await places()) {
      all.push(await library.country(iso3));
    }
    const typical = typicalReturns(all);
    const poland = all.find(({ iso3 }) => iso3 === 'POL')!;
    const cases = {
      typical,
      withoutPoland: typicalReturns(all, ['POL']),
      asPoland: { rent: typical.rent, upkeep: factOf(poland, 'home_upkeep_share')! },
    };
    const found: Record<string, number[]> = {
      employment: [],
      typical: [],
      withoutPoland: [],
      asPoland: [],
    };
    const lacking = all.filter(one => !factOf(one, 'home_rent_yield'));
    for (const country of lacking) {
      const story = aiStory(country.iso3);
      found.employment!.push(moved(await runOf(story, country, { rate: 'comes back' })));
      for (const [name, returns] of Object.entries(cases)) {
        const made = withTypicalReturns(country, returns);
        if (made.is === 'assumed') {
          const rules = { rate: 'comes back', housing: { value: 'rents and rates' } } as const;
          found[name]!.push(moved(await runOf(story, made.country, rules)));
        }
      }
    }
    expect(lacking).toHaveLength(148);
    expect(Object.fromEntries(Object.entries(found).map(([name, v]) => [name, spread(v)]))).toEqual(
      {
        employment: [-0.298, -0.129, -0.088],
        typical: [-0.054, -0.009, 2.392],
        withoutPoland: [-0.054, -0.009, 2.383],
        asPoland: [-0.074, -0.009, 3.621],
      },
    );
  },
  300_000,
);
