/** What unsold goods do to prices, held against theory in every country. */
import { readFile } from 'node:fs/promises';
import { expect, it } from 'vitest';
import { emptyScenario, factOf, WORLD } from '../../contract';
import { toShocks } from '../../curves/shape';
import { STORIES } from '../../curves/stories';
import { openLibrary } from '../data/library';
import { simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';

const load = async (path: string): Promise<unknown> =>
  JSON.parse(await readFile(`public/data/${path}`, 'utf8'));
const library = openLibrary(load);

/**
 * Where the accounts leave companies nothing after wear, any fall of prices takes more than that. We doubt the records and not the
 * rule: in Nigeria the pay of people who work for themselves takes three quarters of all that is made.
 */
const MARGIN_IN_DOUBT = new Set(['NGA']);

// Theory: nobody sells below cost for long. Unsold goods can take from a price the margin over pay and wear, and no more. The rule
// doesn't hold prices there, because companies stop replacing capital long before: this proof says so if they ever don't.
it('N2 unsold goods never take more from prices than companies earn after pay and wear', async () => {
  const effects = await library.effects();
  const { draft } = STORIES.find(({ id }) => id === 'drain')!;
  const wrong: string[] = [];
  const stillInDoubt: string[] = [];
  let seen = 0;
  for (const { iso3 } of await library.list()) {
    if (iso3 === WORLD) {
      continue;
    }
    const country = await library.country(iso3);
    const capital = factOf(country, 'capital_output_ratio')?.value;
    const wear = factOf(country, 'depreciation_rate')?.value;
    const pay = factOf(country, 'labour_share')?.value;
    if (country.cannotRun || capital === undefined || wear === undefined || pay === undefined) {
      continue;
    }
    const scenario = { ...emptyScenario(iso3, draft.from, draft.to), groups: toShocks(draft) };
    const { money } = simulate(country, scenario, effects, TAXONOMY);
    const slack = money?.priceLevel.causes.find(({ id }) => id === 'slack');
    if (!money || !slack) {
      continue;
    }
    seen++;
    const margin = 1 - pay - capital * wear;
    const taken = Math.max(
      ...slack.values.map((value, month) => -value / (money.priceLevel.values[month]! - value)),
    );
    if (taken > margin) {
      if (MARGIN_IN_DOUBT.has(iso3)) {
        stillInDoubt.push(iso3);
      } else {
        wrong.push(`${iso3}: ${taken.toFixed(3)} of ${margin.toFixed(3)}`);
      }
    }
  }
  expect(wrong).toEqual([]);
  // Whoever no longer goes over comes off the list.
  expect(stillInDoubt).toEqual([...MARGIN_IN_DOUBT]);
  expect(seen).toBeGreaterThan(150);
}, 120_000);
