import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import { emptyScenario, WORLD, type FactRecord, type Traced } from '../contract';
import { isGuessed } from '../stage/guessed';
import { createHost } from './host';
import { tracePovertyLine } from './traced';

const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);
const lineOf = async (iso3: string, reader = host) => {
  // The line stands still, so a year without a shock tells it as well as any run.
  const run = await reader.run(emptyScenario(iso3, 2027, 2027));
  return (
    run.earn &&
    (await reader.explain({
      kind: 'simulated',
      scenario: run.scenario,
      month: 0,
      figure: { of: 'earn', id: 'povertyLine' },
    }))
  );
};

test('the formula of the poverty line gives the number of the run', async () => {
  let shown = 0;
  let without = 0;
  for (const { iso3 } of await host.countries()) {
    if (iso3 === WORLD) {
      continue;
    }
    const line = await lineOf(iso3);
    if (line?.traced === undefined) {
      without += line === undefined ? 0 : 1;
      continue;
    }
    shown++;
    const { steps, amounts } = line.traced;
    const { value } = amounts[steps.at(-1)!.name]!;
    // The kinds of tax are published with six digits, and add up to all taxes only as far.
    expect(Math.abs(value / line.value! - 1), iso3).toBeLessThan(1e-4);
    // The ≈ beside the number and its records say the same.
    const isGuess =
      line.facts.some(({ quality }) => quality === 'estimated') ||
      line.limits.includes('assume everyone lives from pay');
    for (const row of line.traced.alternatives ?? []) {
      expect(row.result, iso3).toBeGreaterThan(0);
      expect(Number.isFinite(row.result), iso3).toBe(true);
    }
    expect(isGuessed(await host.country(iso3), 'povertyLine'), iso3).toBe(isGuess);
  }
  expect(shown).toBeGreaterThan(150);
  expect(without).toBe(0);
}, 120_000);

test('Taiwan uses registered seniors in 2024 with the separately dated pension rate', async () => {
  const line = await lineOf('TWN');
  const seniors = line?.facts.find(f => f.key === 'population_by_age:65_plus');
  expect(seniors?.year).toBe(2024);
  expect(seniors?.value).toBeCloseTo(4488707 / 23400220, 10);
  expect((100 * seniors!.value).toFixed(4)).toBe('19.1823');
  expect(line?.facts.find(f => f.key === 'pension_coverage')).toMatchObject({
    value: 0.993,
    year: 2023,
  });
  expect(line?.limits).not.toContain('assume everyone lives from pay');
  expect(line?.traced?.amounts['People who live from a pension']?.value).toBeCloseTo(
    4488707 * 0.993,
    3,
  );
});

test('when the age split is missing the formula counts everyone and labels the assumption', async () => {
  const withoutAges = createHost(async path => {
    const data: unknown = JSON.parse(await readFile(`public/data/${path}`, 'utf8'));
    if (path === 'country/TWN.json' && data !== null && typeof data === 'object') {
      return Object.fromEntries(
        Object.entries(data).filter(([k]) => !k.startsWith('population_by_age:')),
      );
    }
    return data;
  });
  const line = await lineOf('TWN', withoutAges);
  expect(line?.limits).toContain('assume everyone lives from pay');
  expect(line?.facts.some(fact => fact.key === 'population_by_age:65_plus')).toBe(false);
  const population = line!.facts.find(fact => fact.key === 'population')!;
  expect(line?.traced?.amounts['Everyone (number of pensioners unknown)']?.value).toBe(
    population.value,
  );
  expect(line?.traced?.amounts['People who live from a pension']).toBeUndefined();
  expect(line?.traced?.inputs).toBe(7);
  expect(line?.traced?.alternatives).toBeUndefined();
});

const byLaw = ['Taxes, if all pay paid this part', 'All pay less these taxes, as a part of GDP'];
const byAverage = ['Pay after tax, as a part of GDP'];
test.each([
  ['USA', byLaw],
  ['NGA', byAverage],
])(
  '%s: every number in it stands below with its record, and none states an error',
  async (iso3, kept) => {
    const { traced, facts: named } = (await lineOf(iso3)) as {
      traced: Traced;
      facts: readonly FactRecord[];
    };
    // What the law takes from this pay is one number of ours. The steps that it was worked out from stand below too.
    const facts = named.filter(
      ({ indicator, category }) =>
        kept === byAverage ||
        !(['tax_by_type', 'tax_average_pay'].includes(indicator) || /^s\d+$/.test(category)),
    );
    expect(traced.steps.at(-1)?.formula).toContain('average pay at the start (2027)');
    expect(named.length > facts.length).toBe(kept === byLaw);
    expect(traced.steps.map(({ name }) => name)).toEqual([
      'People who live from a pension',
      'People who live from pay',
      'What they need in a year',
      ...kept,
      'All pay after tax in a year',
      'The part of all pay that they need',
      'Poverty line, as pay before tax',
    ]);
    expect(traced.inputs).toBe(facts.length);
    expect(traced.withoutError).toBe(traced.inputs);
    const begun = Object.entries(traced.amounts).filter(
      ([name]) => !traced.steps.some(step => step.name === name),
    );
    const sorted = (all: readonly { readonly value: number }[]) =>
      all.map(({ value }) => value).sort((a, b) => a - b);
    expect(sorted(begun.map(([, one]) => one))).toEqual(sorted(facts));
    // The one formula has nothing in it but those.
    const namesIn = (text: string) => [...text.matchAll(/⟨(.+?)⟩/g)].map(([, name]) => name!);
    expect(new Set(namesIn(traced.whole.text))).toEqual(new Set(begun.map(([name]) => name)));
    for (const { numbers, name } of traced.steps) {
      // People read from left to right, so no line mixes × and ÷ with −.
      expect(/ [×÷] /.test(numbers) && numbers.includes(' − '), `${name}: ${numbers}`).toBe(false);
      for (const one of namesIn(numbers)) {
        expect(traced.amounts[one], `${one} in ${name}`).toBeDefined();
      }
    }
  },
);

test('an error that a publisher states goes through the formula, and the other numbers stay without one', async () => {
  const line = await lineOf('USA');
  const facts = new Map(line!.facts.map(one => [one.key, one]));
  const pay = facts.get('average_pay')!;
  expect(pay.quality).not.toBe('estimated');
  // Nine times in ten within 1.6449%, so one standard error is 1% of it. The line rises in step with pay.
  const covers = 0.9;
  const [low, high] = [-1, 1].map(side => pay.value * (1 + side * 0.016449));
  const error = { low: low!, high: high!, covers, locator: 'Table 2' } as const;
  const shown = tracePovertyLine(
    line!.value!,
    key => (key === 'average_pay' ? { ...pay, error } : facts.get(key)),
    { part: facts.get('tax_at_this_pay')!, behind: [] },
  );
  expect(shown!.traced.error / line!.value!).toBeCloseTo(0.01, 4);
  expect(shown!.traced.withoutError).toBe(shown!.traced.inputs - 1);
});

test('changing one starting pay record shows a separate sensitivity, never a published error', async () => {
  const line = await lineOf('USA');
  const facts = new Map(line!.facts.map(fact => [fact.key, fact]));
  const pay = facts.get('average_pay')!;
  const secondSource = { ...pay.source!, id: 'comparison', publisher: 'Separate survey' };
  const other = {
    ...pay,
    checks: [
      {
        check: 'second_source',
        result: 'differs_open',
        checkedBy: '',
        checkedOn: '2026-12-29',
        note: 'Same year',
        secondSource,
        secondValue: pay.value * 1.05,
        secondYear: pay.year,
      },
    ],
  } as const;
  const traced = tracePovertyLine(
    line!.value!,
    key => (key === 'average_pay' ? other : facts.get(key)),
    { part: facts.get('tax_at_this_pay')!, behind: [] },
  )!.traced;
  const changed = traced.alternatives?.find(row => row.publisher === secondSource.publisher);
  expect(changed?.value).toBe(pay.value * 1.05);
  expect(changed!.result / line!.value!).toBeCloseTo(1.05, 4);
  expect(traced.withoutError).toBe(traced.inputs);
  expect(traced.error).toBe(0);
});
