import { expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, INDICATORS } from '../contract';
import { compareCrisis, countryIn, History } from './compare';
import { EXAMPLE_EFFECTS, exampleCountry } from './example';
import type { PackedEpisode } from './files';
import { simulate } from './model/run';
import { TAXONOMY } from './taxonomy';

const country = exampleCountry('USA');
const crisis = { iso3: 'USA', from: 2026, to: 2029, fitted: ['gini'] as const };
const quiet = emptyScenario('USA', 2027, 2029);
const shock = { lost: [0.04, 0.03, 0], created: [0, 0, 0.02], pay: [1, 1, 1] };
/** A crisis the model made up itself, so we know the right answer. */
const madeUp = simulate(
  country,
  {
    ...quiet,
    outputKept: 0,
    groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
  },
  EXAMPLE_EFFECTS,
  TAXONOMY,
  undefined,
  undefined,
  // A real crisis hit one country, not all of them.
  { alone: true },
);

const record = (indicator: string, year: number, value: number): PackedEpisode => ({
  iso3: 'USA',
  indicator,
  year,
  value,
  quality: 'measured',
  source: 'known',
  locator: 'made up',
  note: '',
  checks: [
    {
      check: 'second_source',
      result: 'agrees',
      source: 'known',
      value: value,
      by: 'someone',
      on: '2026-12-29',
      note: '',
    },
  ],
});
const { employed, gdp, unemploymentRate, publicDebt } = madeUp.metrics;
const before = (id: string): number => country.facts[id]!.value;
const gdpThen = (gdp.values[36]! / gdp.baseline) * before('gdp');
const episodes = [
  ...['workforce', 'employment', 'unemployment_rate', 'gdp', 'public_debt'].map(id =>
    record(id, 2026, before(id)),
  ),
  ...[1, 2, 3].map(k =>
    record(
      'employment',
      2026 + k,
      (before('employment') * employed.values[k * 12]!) / employed.baseline,
    ),
  ),
  record('unemployment_rate', 2029, unemploymentRate.values[36]!),
  record('gdp', 2029, gdpThen),
  record('public_debt', 2029, publicDebt.values[36]!),
];
const source = { id: 'known', title: 'Known', publisher: '', url: '', accessed: '', licence: '' };
it('uses only the opening year rate and identifies a gap instead of copying a later year', () => {
  const today = exampleCountry('USA', { policy_rate: 0.03 });
  const past = new History(
    'USA',
    [record('policy_rate', 2007, 0.0425), record('policy_rate', 2008, 0.00125)],
    { sources: { known: source }, methods: {} },
  );
  expect(countryIn(today, 2007, past).country.facts.policy_rate).toEqual({
    value: 0.0425,
    year: 2007,
    quality: 'measured',
  });
  expect(countryIn(today, 2008, past).country.facts.policy_rate?.value).toBe(0.00125);
  expect(countryIn(today, 2008, past).ofToday).not.toContain('policy_rate');
  const earlier = countryIn(today, 2006, past);
  expect(earlier.ofToday).toContain('policy_rate');
  expect(earlier.country.facts.policy_rate).toEqual(today.facts.policy_rate);
});

it('prefers a historical benefit amount over a current monthly schedule', () => {
  const today = exampleCountry('USA', {
    benefit_paid_months: 6,
    'benefit_steps:m1': 0.65,
    'benefit_steps:m7': 0,
  });
  const past = new History('USA', [record('benefit_replacement', 2010, 0.3)], {
    sources: { known: source },
    methods: {},
  });
  const then = countryIn(today, 2010, past).country;
  expect(then.facts.benefit_replacement?.value).toBe(0.3);
  expect(then.facts.benefit_paid_months).toBeUndefined();
  expect(then.facts['benefit_steps:m7']).toBeUndefined();
  expect(countryIn(today, 2011, past).country.facts.benefit_paid_months?.value).toBe(6);
});
const result = compareCrisis(country, crisis, episodes, EXAMPLE_EFFECTS, {
  sources: { known: source },
  methods: {},
});
const figure = (id: string) => result.figures.find(one => one.id === id)!;

it('finds back a crisis that the model made up, from its jobs alone', () => {
  expect(result.jobs).toBeCloseTo(employed.values[36]! / employed.baseline - 1, 9);
  for (const id of ['unemployment', 'gdp', 'publicDebt']) {
    expect(figure(id).real).toBeDefined();
    expect(figure(id).model).toBeCloseTo(figure(id).real!, 3);
  }
  // The same jobs, but nothing less produced for want of people.
  expect(figure('gdp').modelOutputKept).toBeGreaterThan(figure('gdp').model);
});

it('says where a figure comes from, what was fitted and what is missing', () => {
  expect(figure('gdp').records.map(({ year, source: from }) => [year, from?.id])).toEqual([
    [2026, 'known'],
    [2029, 'known'],
  ]);
  expect(figure('gdp').records[0]?.checks).toMatchObject([
    { result: 'agrees', secondSource: { id: 'known' }, secondValue: before('gdp') },
  ]);
  expect(result.figures.filter(({ fitted }) => fitted).map(({ id }) => id)).toEqual(['gini']);
  expect(figure('badLoans').real).toBeUndefined();
  expect(result.ofToday).toContain(INDICATORS.find(one => one.id === 'policy_rate')!.what);
  expect(result.ofToday).toHaveLength(15);
});
