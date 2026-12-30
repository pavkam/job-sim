import { expect, test } from 'vitest';
import { emptyScenario } from '../contract';
import { toShocks } from '../curves/shape';
import { FIRST_STORY } from '../curves/stories';
import { exampleCountry, exampleRun } from '../engine/example';
import {
  harderMonth,
  informalIn,
  jobsGoneAt,
  scaledTo,
  sizeWords,
  smallerAt,
  stillWorkingAt,
  twoWords,
  sentence,
} from './twoCountries';
import type { Run } from '../contract';

const draft = FIRST_STORY.draft;
const runOf = (iso3: 'USA' | 'DEU') =>
  exampleRun(exampleCountry(iso3), {
    ...emptyScenario(iso3, draft.from, draft.to),
    groups: toShocks(draft),
  });

test('the other country is scaled to this one: amounts change, shares stay', () => {
  const own = runOf('USA');
  const other = runOf('DEU');
  const scaled = scaledTo(own, other);
  expect(scaled.metrics.gdp.baseline).toBeCloseTo(own.metrics.gdp.baseline, 0);
  expect(scaled.metrics.employed.values[0]).toBeCloseTo(own.metrics.employed.values[0]!, 0);
  // What a state owes is an amount too, though not one of a year.
  expect(scaled.metrics.debtOwed.baseline).toBeCloseTo(own.metrics.debtOwed.baseline, 0);
  for (const m of [0, 40, other.months]) {
    expect(smallerAt(scaled, m)).toBeCloseTo(smallerAt(other, m), 9);
    expect(jobsGoneAt(scaled, m)).toBeCloseTo(jobsGoneAt(other, m), 9);
  }
  expect(scaled.metrics.unemploymentRate).toBe(other.metrics.unemploymentRate);
  expect(scaled.fifths).toBe(other.fifths);
  // The nodes still add up to the total.
  const sum = scaled.people.reduce((all, node) => all + node[30]!, 0);
  expect(sum).toBeCloseTo(scaled.total, 0);
});

test('who still works and the jobs gone add up to those who had work at the start, and informal work counts in both', () => {
  const own = runOf('USA');
  const start = own.metrics.employed.values[0]!;
  // 4% of them do informal work since they lost their job: they work, and their job is gone.
  const turned = { ...own, informal: own.informal.map((_, m) => (m === 0 ? 0 : start * 0.04)) };
  const none = { ...own, informal: own.informal.map(() => 0) };
  expect(stillWorkingAt(own, 0)).toBe(1);
  for (const m of [12, 60, own.months]) {
    expect(stillWorkingAt(none, m) * 100 + jobsGoneAt(none, m)).toBeCloseTo(100, 9);
    expect(stillWorkingAt(turned, m)).toBe(stillWorkingAt(none, m));
    expect(jobsGoneAt(turned, m)).toBeCloseTo(jobsGoneAt(none, m) + 4, 9);
  }
});

test('informal work is named as the reason where it explains why more people keep working', () => {
  const base = runOf('USA');
  const withInformal = (run: Run, part: number): Run => ({
    ...run,
    informal: run.informal.map((_, m) => (m === 0 ? 0 : run.metrics.employed.values[0]! * part)),
  });
  const india = withInformal(shaped(base, 0.05, 4), 0.06);
  const germany = withInformal(shaped(base, 0.05, 14), 0);
  expect(informalIn(india, germany, 10)).toBe(india);
  expect(informalIn(germany, india, 10)).toBe(india);
  // Too little of it to be the reason, or no difference to explain.
  expect(informalIn(withInformal(india, 0.01), germany, 10)).toBeUndefined();
  expect(informalIn(india, shaped(base, 0.05, 5), 10)).toBeUndefined();
});

test('the comparison speaks of the month in which the harder-hit economy is lowest', () => {
  const own = runOf('USA');
  const other = runOf('DEU');
  const { month, ownHarder } = harderMonth(own, other);
  const hit = ownHarder ? own : other;
  for (let m = 1; m <= hit.months; m += 1) {
    expect(smallerAt(hit, m)).toBeLessThanOrEqual(smallerAt(hit, month) + 1e-12);
  }
  expect(smallerAt(ownHarder ? own : other, month)).toBeGreaterThanOrEqual(
    Math.max(
      ...Array.from({ length: (ownHarder ? other : own).months + 1 }, (_, m) =>
        smallerAt(ownHarder ? other : own, m),
      ),
    ) - 1e-12,
  );
});

/** A run whose economy is `smaller` lower and `gone` of 100 jobs gone in every month after the start. */
function shaped(base: Run, smaller: number, gone: number): Run {
  const { gdp, employed } = base.metrics;
  const start = employed.values[0]!;
  return {
    ...base,
    metrics: {
      ...base.metrics,
      gdp: { ...gdp, values: gdp.values.map((_, m) => gdp.baseline * (m === 0 ? 1 : 1 - smaller)) },
      employed: {
        ...employed,
        values: employed.values.map((_, m) => start * (m === 0 ? 1 : 1 - gone / 100)),
      },
    },
  };
}

test('harder means the economy; when the jobs say the opposite, a second sentence says so', () => {
  const base = runOf('USA');
  const usa = shaped(base, 0.074, 6);
  const deu = shaped(base, 0.011, 13);
  expect(twoWords(usa, deu, 10, 'the United States', 'Germany')).toEqual({
    harder: 'the United States',
    head: 'The same curves hit the United States harder',
    but: 'But more people keep working in the United States.',
    moreWorkIn: 'the United States',
  });
  expect(
    twoWords(shaped(base, 0.074, 13), deu, 10, 'the United States', 'Germany').but,
  ).toBeUndefined();
  // Economies alike, jobs 6 and 13 of 100 gone: the jobs get their own sentence.
  expect(twoWords(shaped(base, 0.0111, 6), deu, 10, 'the United States', 'Germany')).toEqual({
    harder: undefined,
    head: 'The economy shrinks about alike in both.',
    but: 'But more people keep working in the United States.',
    moreWorkIn: 'the United States',
  });
  // Both alike: the old sentence.
  expect(twoWords(shaped(base, 0.0111, 12), deu, 10, 'the United States', 'Germany').head).toBe(
    'The same curves hit both about alike.',
  );
});

test('the sentence takes its reason from the model, never from us', () => {
  const words = {
    harder: 'the United States',
    head: 'The same curves hit the United States harder',
    but: undefined,
  };
  const reason = {
    cause: 'trade',
    name: 'Trade',
    amount: -0.02,
    borrowed: -0.047,
    because: 'it trades less with other countries',
    estimated: false,
  } as const;
  const at = { own: -0.074, other: -0.011, gap: -0.063, harder: 'own', reasons: [reason] } as const;
  expect(sentence(words, undefined)).toBe('The same curves hit the United States harder.');
  expect(sentence(words, at as never)).toBe(
    'The same curves hit the United States harder. The largest reason: it trades less with other countries.',
  );
  expect(sentence(words, { ...at, reasons: [] })).toBe(
    'The same curves hit the United States harder. The two countries differ in many ways at once. No single one explains it.',
  );
  expect(sentence(words, { own: -0.01, other: -0.01, gap: 0, reasons: [] })).toBe(
    'The same curves hit both about alike.',
  );
});

test('an economy that grew is larger, never "-1.3% smaller"', () => {
  const [falls, more, grows] = [0.042, 0.039, -0.013].map(smaller =>
    shaped(runOf('USA'), smaller, 0),
  );
  expect(sizeWords(falls!, 12)).toBe('4.2% smaller');
  expect(sizeWords(grows!, 12)).toBe('1.3% larger');
  expect(sizeWords(more!, 12, falls)).toBe('3.9%');
  expect(sizeWords(grows!, 12, falls)).toBe('1.3% larger');
});
