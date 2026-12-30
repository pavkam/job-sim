import { expect, it } from 'vitest';
import { GROUP_IDS, emptyScenario, yearCount, type Run, type Scenario } from '../../contract';
import { exampleCountry, exampleRun } from '../example';

const ISOS = ['USA', 'DEU', 'IND', 'BRA'] as const;

/** Nobody offers informal work, so that higher benefits leave the same people out of work: with it, some would rather live on them. */
const NO_OFFERS = {
  informal_share: { value: 0, year: 2025, quality: 'estimated' },
  informal_share_nonfarm: { value: 0, year: 2025, quality: 'estimated' },
} as const;

/** A tenth of all jobs over four years, with benefits so many times as high as the law has them. */
function runOf(iso3: (typeof ISOS)[number], over: Partial<Scenario> = {}): Run {
  const quiet = emptyScenario(iso3, 2027, 2036);
  const lost = Array.from({ length: yearCount(quiet) }, (_, k) => (k < 4 ? 0.025 : 0));
  const country = exampleCountry(iso3);
  return exampleRun(
    { ...country, facts: { ...country.facts, ...NO_OFFERS } },
    {
      ...quiet,
      groups: {
        ...quiet.groups,
        ...Object.fromEntries(GROUP_IDS.map(id => [id, { ...quiet.groups[id], lost }])),
      },
      ...over,
    },
  );
}

it.each(ISOS)('%s: more money for the same people never makes more loans fail', iso3 => {
  const [plain, more] = [runOf(iso3), runOf(iso3, { benefits: 1.4 })];
  for (const id of ['mortgageDefaults', 'badLoans', 'bankLosses'] as const) {
    const [low, high] = [more.metrics[id].values, plain.metrics[id].values];
    expect(low.every((value, m) => value <= high[m]! + 1e-9)).toBe(true);
  }
  // And it does something, once people live on benefits.
  expect(more.metrics.badLoans.values[36]).toBeLessThan(plain.metrics.badLoans.values[36]!);
});

it('without a shock nobody misses income, so no loan fails', () => {
  const quiet = exampleRun(exampleCountry('USA'), emptyScenario('USA', 2027, 2036));
  const { values, baseline } = quiet.metrics.badLoans;
  expect(values.every(value => value === baseline)).toBe(true);
});
