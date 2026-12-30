import { expect, test } from 'vitest';
import { emptyScenario, fifthsRatio, nodeIndex, NODE_IDS } from '../contract';
import type { DifferenceRanges, Run } from '../contract';
import { exampleCountry, exampleRun } from '../engine/example';
import { lineOf } from './brings';

const without = exampleRun(exampleCountry('USA'), emptyScenario('USA', 2027, 2028));
const END = without.months;
const atEnd = (values: Float64Array, more: number) =>
  values.map((value, month) => (month === END ? value + more : value));
/** The same run, with $24 billion a year paid out, more people at work and fewer without income at its end. */
const run: Run = {
  ...without,
  metrics: {
    ...without.metrics,
    policyCost: {
      ...without.metrics.policyCost,
      values: without.metrics.policyCost.values.map((_, month) => (month === 0 ? 0 : 24e9)),
    },
    employed: {
      ...without.metrics.employed,
      values: atEnd(without.metrics.employed.values, 604_000),
    },
  },
  people: NODE_IDS.map((_, node) =>
    node === nodeIndex('noIncome') ? atEnd(without.people[node]!, -539_000) : without.people[node]!,
  ),
};
const band = (low: number, high: number) => ({
  low: new Float32Array(END + 1).fill(low),
  high: new Float32Array(END + 1).fill(high),
});
const ranges = (work = band(1, 2)) =>
  ({
    metrics: { employed: work },
    places: { noIncome: band(-2, -1) },
    fifthsRatio: band(-2, -1),
  }) as unknown as DifferenceRanges;
const text = (...asked: Parameters<typeof lineOf>) =>
  lineOf(...asked)
    .map(piece => (typeof piece === 'string' ? piece : piece.strong))
    .join('');

test('an answer says what is paid over the whole run and what it brings by its end', () => {
  expect(text('publicJobs', run, without, ranges())).toBe(
    '$48.0bn paid by 2028, 604,000 more at work',
  );
  expect(text('benefits', run, without, ranges())).toBe(
    '$48.0bn paid by 2028, 539,000 fewer without income',
  );
});

test('it is open where the range goes from less to more, and waits until the range is there', () => {
  expect(text('publicJobs', run, without, ranges(band(-420_000, 983_000)))).toBe(
    '$48.0bn paid by 2028, more or fewer at work: open',
  );
  expect(text('publicJobs', run, without, undefined)).toBe('$48.0bn paid by 2028');
  // In the pill.
  expect(text('publicJobs', run, without, ranges(), true)).toBe(
    '$48.0bn by 2028, 604,000 more at work',
  );
});

test('the tax on profits is paid by companies and is there for the gap', () => {
  const line = text('profitTax', run, without, ranges());
  expect(line).toMatch(/^\$48\.0bn from companies by 2028, /);
  // Nothing moved the incomes in this run.
  expect(fifthsRatio(run)[END]).toBe(fifthsRatio(without)[END]);
  expect(line).toContain('about the same rich–poor gap');
});

test('a clear harm to something else stands in the same line, one that is open does not', () => {
  const fewer = {
    ...run,
    metrics: {
      ...run.metrics,
      employed: {
        ...run.metrics.employed,
        values: atEnd(without.metrics.employed.values, -980_000),
      },
    },
  };
  expect(text('benefits', fewer, without, ranges(band(-1_250_000, -136_000)))).toBe(
    '$48.0bn paid by 2028, 539,000 fewer without income, but 980,000 fewer at work',
  );
  expect(text('benefits', fewer, without, ranges(band(-1_250_000, 136_000)))).toBe(
    '$48.0bn paid by 2028, 539,000 fewer without income',
  );
});

test('a gap is given in times, against the same run without the answer', () => {
  const [lowest, ...rest] = without.fifths;
  const fairer = { ...run, fifths: [lowest!.map(share => share * 1.1), ...rest] };
  expect(text('profitTax', fairer, without, ranges())).toMatch(
    /, rich–poor gap [\d.]+ times, not [\d.]+$/,
  );
});

test('an answer that changes hardly anything says so', () => {
  expect(
    text(
      'shortTime',
      { ...run, metrics: { ...run.metrics, employed: without.metrics.employed } },
      without,
      ranges(),
    ),
  ).toBe('$48.0bn paid by 2028, about as many at work');
  expect(text('profitTax', without, without, ranges())).toBe('Changes nothing here');
});
