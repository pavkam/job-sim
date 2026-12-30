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
});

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
  test('spending: the economy shrinks by less than the jobs, at first because people and companies buy less, in the end mostly because machines are bought abroad', () => {
    const end = last(answerOf('spending').line);
    expect(end).toBeLessThan(0);
    expect(end).toBeGreaterThan(-0.05);
    // Early on both fall. The bank's cheaper rate then brings much of the spending back, "and much of the building".
    const early = causesOf('spending', 'gdp', 24).slice(0, 2);
    expect(early.map(({ cause }) => cause.id).toSorted()).toEqual(['consumption', 'investment']);
    expect(Math.max(...early.map(({ amount }) => amount))).toBeLessThan(0);
    // "What is still missing in the end is mostly money for the new machines, which goes to their makers abroad."
    const [most] = causesOf('spending', 'gdp').filter(({ amount }) => amount < 0);
    expect(most!.cause.id).toBe('machines');
    const { values, baseline } = answerOf('spending').run.metrics.consumption;
    const missing = (month: number) => baseline - values[month]!;
    // "After some years people spend as much as before again."
    expect(missing(24)).toBeGreaterThan(0);
    expect(missing(MONTHS)).toBeLessThanOrEqual(0);
    const rate = answerOf('spending').run.money!.policyRate!.values;
    expect(rate[MONTHS]).toBeLessThan(rate[0]!);
    const { investment } = answerOf('spending').run.metrics;
    const notBuilt = (month: number) => investment.baseline - investment.values[month]!;
    // "And nearly as much is built."
    expect(notBuilt(MONTHS)).toBeLessThan(notBuilt(24) / 4);
    // "Companies that sell less build less, households build fewer homes, and banks lend less to both": the three largest
    // reasons for less investment while it falls. The cheaper rate is a help.
    const lower = (month: number) =>
      causesOf('spending', 'investment', month)
        .filter(({ amount }) => amount < 0)
        .map(({ cause }) => cause.id);
    expect(lower(24).slice(0, 3).toSorted()).toEqual(['credit', 'homes', 'sales']);
  });

  test('shops: pay falls there, and about as many people work there as before', () => {
    const { line, run } = answerOf('shops');
    const people = run.people[NODE_IDS.indexOf('services')]!;
    // The text names no number. A fall below 1% would be hard to see in the chart.
    expect(last(line)).toBeLessThanOrEqual(-0.01);
    // No shop job is drawn. "About as many": within 2%.
    expect(Math.abs(people[MONTHS]! / people[0]! - 1)).toBeLessThan(0.02);
  });

  test('profits: saved wages raise them, lost sales lower them, and they rise in the whole range', async () => {
    const amounts = new Map(
      causesOf('profits', 'profits').map(({ cause, amount }) => [cause.id, amount]),
    );
    expect(amounts.get('pay')).toBeGreaterThan(0);
    expect(amounts.get('sales')).toBeLessThan(0);
    expect((await rangeAtEnd('profits', 'profits')).low).toBeGreaterThan(0);
  });

  test('benefits: spending falls by less in every month, most of all in the first years', () => {
    const { line, given } = answerOf('benefits');
    const gaps = line.map((value, month) => value - given![month]!);
    expect(Math.min(...gaps.slice(1))).toBeGreaterThan(0);
    expect(gaps[MONTHS]).toBeLessThan(gaps[24]!);
  });

  test('benefits: spending falls at first and comes back with lower interest and prices, and owners get less than half of the higher profits', () => {
    const { run, line } = answerOf('benefits');
    const { consumption, profits } = run.metrics;
    const owners = causesAt(consumption, MONTHS).find(({ cause }) => cause.id === 'owners')!;
    const worst = Math.min(...line);
    expect(worst).toBeLessThan(-0.02);
    expect(line.indexOf(worst)).toBeLessThan(24);
    expect(Math.abs(last(line))).toBeLessThan(0.01);
    const parts = causesAt(consumption, MONTHS);
    const [first, second] = parts
      .filter(({ amount }) => amount > 0)
      .toSorted((a, b) => b.amount - a.amount);
    expect([first?.cause.id, second?.cause.id].toSorted()).toEqual(['prices', 'rate']);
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

  test('mexico: the United States falls less than where all countries lose jobs, because others buy more from it', async () => {
    const { scenario, given } = answerOf('mexico');
    const everywhere = answerOf('tenfold').line;
    for (const month of [24, 36, MONTHS]) {
      expect(given![month]!).toBeGreaterThan(everywhere[month]!);
      expect(given![month]!).toBeLessThan(0);
    }
    const { metrics } = await host.runInWorld(scenario, 'USA');
    const abroad = causesAt(metrics.gdp, 24).find(({ cause }) => cause.id === 'abroad');
    expect(abroad!.amount).toBeGreaterThan(0);
  });

  test('mexico: it falls by less than the United States at first and by more later, when American goods have got cheaper', async () => {
    const { line, given, run, scenario } = answerOf('mexico');
    for (const month of [12, 24, 36]) {
      expect(line[month]!).toBeLessThan(0);
      expect(line[month]!).toBeGreaterThan(given![month]!);
    }
    expect(last(line)).toBeLessThan(last(given!));
    const [largest] = causesAt(run.metrics.gdp, MONTHS).toSorted((a, b) => a.amount - b.amount);
    expect(largest!.cause.id).toBe('abroad');
    // "Pay and prices fall in the United States, by more than in Mexico. So American goods win customers." Not by a cheaper dollar:
    // in the end it is worth more than at the start, as the money of a country does whose prices fall, and American goods are cheaper all
    // the same when both are paid in one money.
    const usa = await host.runInWorld(scenario, 'USA');
    const cheaper = ({ money }: typeof usa) => 1 - money!.homePrice[MONTHS]!;
    expect(cheaper(usa)).toBeGreaterThan(2 * cheaper(run));
    expect(usa.money!.worth[MONTHS]).toBeGreaterThanOrEqual(1);
    const inOneMoney = ({ money }: typeof usa) => money!.homePrice[MONTHS]! * money!.worth[MONTHS]!;
    expect(inOneMoney(usa)).toBeLessThan(0.98 * inOneMoney(run));
    const won = causesAt(usa.metrics.gdp, MONTHS).find(({ cause }) => cause.id === 'abroad');
    expect(won!.amount).toBeGreaterThan(0);
  });
});

test('pay in shops falls in the whole range, and the question says how far', async () => {
  const { pay } = answerOf('shops').run.groups.services;
  const { low, high } = await endsOf('shops', questionOf('shops')!.figure, pay[0]!);
  const best = pay[MONTHS]! / pay[0]! - 1;
  expect(high).toBeLessThan(0);
  expect(low).toBeLessThanOrEqual(best);
  expect(high).toBeGreaterThanOrEqual(best);
});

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
