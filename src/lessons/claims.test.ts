/**
 * The texts of the six questions make claims about their runs. This holds every one of them against the real data.
 * When one is no longer true, the question is rewritten, never the number.
 */
import { readFile } from 'node:fs/promises';
import { beforeAll, describe, expect, test } from 'vitest';
import { causesAt, NODE_IDS, type RangedMetricId, type SimulatedFigure } from '../contract';
import { rangeIn } from '../provenance/sure';
import { isOurs } from '../how/effects';
import { createHost } from '../engine/host';
import {
  changeWords,
  answerTo,
  MONTHS,
  QUESTIONS,
  questionOf,
  type Answer,
  type QuestionId,
} from './questions';

/** `npm test` writes the data first. Without it there is nothing to hold a claim against, so this never passes silently. */
const host = createHost(async path => {
  const text = await readFile(`public/data/${path}`, 'utf8').catch(() => {
    throw new Error('public/data is missing. Run: npm run data');
  });
  return JSON.parse(text) as unknown;
});
const answers = new Map<QuestionId, Answer>();
const answerOf = (id: QuestionId) => answers.get(id)!;
const last = (line: readonly number[]) => line[MONTHS]!;

beforeAll(async () => {
  for (const question of QUESTIONS) {
    answers.set(
      question.id,
      await answerTo(question, { run: host.run, runBeside: host.runInWorld }),
    );
  }
}, 120_000);

/** The causes, at the end or in another month, the largest first. */
const causesOf = (id: QuestionId, metric: 'gdp' | 'profits' | 'investment', month = MONTHS) => {
  const { run } = answerOf(id);
  return causesAt(run.metrics[metric], month).toSorted(
    (a, b) => Math.abs(b.amount) - Math.abs(a.amount),
  );
};

const rangeAtEnd = async (id: QuestionId, metric: RangedMetricId) =>
  endsOf(id, { of: 'metric', id: metric }, answerOf(id).run.metrics[metric].baseline);

async function endsOf(id: QuestionId, figure: SimulatedFigure, baseline: number) {
  const { scenario } = answerOf(id);
  for (;;) {
    const part = await host.rangePart(scenario);
    if (part === undefined || typeof part !== 'number') {
      const { low, high } = rangeIn(part!, figure)!;
      return { low: low[MONTHS]! / baseline - 1, high: high[MONTHS]! / baseline - 1 };
    }
  }
}

describe('every question', () => {
  test.each(QUESTIONS.map(one => [one.id, one] as const))(
    '%s stays within its chart, and says why without a hole',
    (id, question) => {
      const answer = answerOf(id);
      const { line, given = [] } = answer;
      const times = given.map(value => value * (question.given?.times?.by ?? 1));
      expect(line).toHaveLength(MONTHS + 1);
      for (const value of [...line, ...given, ...times]) {
        expect(Math.abs(value)).toBeLessThan(0.9 * question.scale);
      }
      expect(question.why(answer)).not.toMatch(/NaN|undefined|\b0%/);
    },
  );
});

describe('the claims', () => {
  test('spending: the economy shrinks by less than the jobs, at first because people and companies buy less, in the end mostly because less is built', () => {
    const end = last(answerOf('spending').line);
    expect(end).toBeLessThan(0);
    expect(end).toBeGreaterThan(-0.05);
    // Early on both fall. The bank's cheaper rate then brings much of the spending back, "and much of the building".
    const early = causesOf('spending', 'gdp', 24).slice(0, 2);
    expect(early.map(({ cause }) => cause.id).toSorted()).toEqual(['consumption', 'investment']);
    expect(Math.max(...early.map(({ amount }) => amount))).toBeLessThan(0);
    const [largest] = causesOf('spending', 'gdp');
    expect(largest!.cause.id).toBe('investment');
    expect(largest!.amount).toBeLessThan(0);
    const { values, baseline } = answerOf('spending').run.metrics.consumption;
    const missing = (month: number) => baseline - values[month]!;
    expect(missing(MONTHS)).toBeLessThan(missing(24) / 2);
    const rate = answerOf('spending').run.money!.policyRate!.values;
    expect(rate[MONTHS]).toBeLessThan(rate[0]!);
    const { investment } = answerOf('spending').run.metrics;
    const notBuilt = (month: number) => investment.baseline - investment.values[month]!;
    expect(notBuilt(MONTHS)).toBeLessThan(notBuilt(24) / 2);
    expect(notBuilt(MONTHS)).toBeGreaterThan(0);
    // "Companies that sell less build less, households build fewer homes, and banks lend less to both": the three largest
    // reasons for less investment while it falls. The cheaper rate is a help.
    const lower = (month: number) =>
      causesOf('spending', 'investment', month)
        .filter(({ amount }) => amount < 0)
        .map(({ cause }) => cause.id);
    expect(lower(24).slice(0, 3).toSorted()).toEqual(['credit', 'homes', 'sales']);
    // "But banks go on lending less, and fewer homes are built." What companies sell no longer holds them back by then.
    expect(lower(MONTHS).slice(0, 2).toSorted()).toEqual(['credit', 'homes']);
    expect(lower(MONTHS)).not.toContain('sales');
  });

  test('shops: pay falls there, and about as many people work there as before', () => {
    const { line, run } = answerOf('shops');
    const people = run.people[NODE_IDS.indexOf('services')]!;
    expect(last(line)).toBeLessThanOrEqual(-0.02);
    // No shop job is drawn. A few go because others buy less (jobs_per_output_*, Eurostat national accounts by kind of business),
    // so shops end up a little smaller, not as large as before.
    expect(people[MONTHS]! / people[0]! - 1).toBeGreaterThanOrEqual(-0.005);
  });

  test('profits: saved wages raise them, lost sales lower them, and they rise in the whole range', async () => {
    const amounts = new Map(
      causesOf('profits', 'profits').map(({ cause, amount }) => [cause.id, amount]),
    );
    expect(amounts.get('pay')).toBeGreaterThan(0);
    expect(amounts.get('sales')).toBeLessThan(0);
    expect((await rangeAtEnd('profits', 'profits')).low).toBeGreaterThan(0);
  }, 120_000);

  test('benefits: spending falls by less in every month, and the help shrinks when they run out', () => {
    const { line, given } = answerOf('benefits');
    const gaps = line.map((value, month) => value - given![month]!);
    expect(Math.min(...gaps.slice(1))).toBeGreaterThan(0);
    expect(gaps[MONTHS]).toBeLessThan(gaps[24]!);
    expect(line[48]).toBeLessThan(line[24]!);
  });

  test('benefits: spending still falls, and owners get less than half of the higher profits', () => {
    const { run, line } = answerOf('benefits');
    const { consumption, profits } = run.metrics;
    const owners = causesAt(consumption, MONTHS).find(({ cause }) => cause.id === 'owners')!;
    expect(last(line)).toBeLessThan(0);
    // What owners spend is what reaches them as dividends (profit_payout_households) times what they spend of it (mpc_dividends,
    // 0.35). That they get less than half rests on dividends against operating surplus in the national accounts.
    const received = owners.amount / 0.35;
    expect(owners.amount).toBeGreaterThan(0);
    expect(received).toBeLessThan(0.5 * (profits.values[MONTHS]! - profits.baseline));
  });

  test('tenfold: ten times the losses do more than ten times the harm', () => {
    const { line, given } = answerOf('tenfold');
    expect(last(given!)).toBeLessThan(0);
    // What the question asks. How much more rests on credit_tightening and mortgage_arrears_without_work, both our judgement.
    expect(last(line) / last(given!)).toBeGreaterThan(10);
  });

  test('mexico: in the first years the United States falls a little further than alone, because others buy less', async () => {
    const { scenario, given } = answerOf('mexico');
    const alone = answerOf('tenfold').line;
    for (const month of [24, 36]) {
      expect(given![month]!).toBeLessThan(alone[month]!);
      expect(given![month]!).toBeGreaterThan(alone[month]! * 1.2);
    }
    const { metrics } = await host.runInWorld(scenario, 'USA');
    const abroad = causesAt(metrics.gdp, 24).find(({ cause }) => cause.id === 'abroad');
    expect(abroad!.amount).toBeLessThan(0);
  }, 120_000);

  test('mexico: it falls, by less than the United States', () => {
    const { line, given } = answerOf('mexico');
    expect(last(line)).toBeLessThan(0);
    expect(last(line)).toBeGreaterThan(last(given!));
  });
});

test('pay in shops falls in the whole range, and the question says how far', async () => {
  const { pay } = answerOf('shops').run.groups.services;
  const { low, high } = await endsOf('shops', questionOf('shops')!.figure, pay[0]!);
  const best = pay[MONTHS]! / pay[0]! - 1;
  expect(high).toBeLessThan(0);
  expect(low).toBeLessThanOrEqual(best);
  expect(high).toBeGreaterThanOrEqual(best);
}, 120_000);

test('what a question rests on is known, and the strength in tenfold is our own judgement', async () => {
  const effects = await host.effects();
  const behind = (id: string) => effects.filter(effect => effect.id === id);
  for (const { restsOn = [] } of QUESTIONS) {
    expect(restsOn.filter(id => behind(id).length === 0)).toEqual([]);
  }
  expect(questionOf('tenfold')!.restsOn!.flatMap(behind).every(isOurs)).toBe(true);
});

test('small changes get two digits, so that ten times a number still looks like it', () => {
  expect([-0.0035, -0.035, 0.0999, 0.12, -0.00004].map(changeWords)).toEqual([
    '0.35% lower',
    '3.5% lower',
    '10% higher',
    '12% higher',
    'as before',
  ]);
});

test('an address leads to its question', () => {
  expect(questionOf('shops')?.id).toBe('shops');
  expect(questionOf('nonsense')).toBeUndefined();
});
