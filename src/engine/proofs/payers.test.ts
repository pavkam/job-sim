/**
 * Who pays what households get: every income has a payer who has exactly that much less, and every payment a receiver.
 * Equations and their marks: docs/model/equations.md, section "Who pays what households get".
 *
 * The method needs nothing from inside the engine: make one payment dearer at its source, leave the rest alone, and look whose
 * books move. Where only one side moves, the money comes from nowhere or goes nowhere.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  NODE_IDS,
  type Country,
  type Fact,
  type FactKey,
  type MetricId,
  type Run,
  type Scenario,
} from '../../contract';
import { simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { apart, byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** Every group loses 3% a year for three years, in a run of 6 years. */
const steady = (where: string, policy?: Scenario['policy']): Scenario => {
  const quiet = emptyScenario(where, 2027, 2032);
  return {
    ...quiet,
    groups: byGroup(() => ({
      lost: quiet.groups.farming.lost.map((_, k) => (k < 3 ? 0.03 : 0)),
      created: quiet.groups.farming.created.map(() => 0),
      pay: quiet.groups.farming.pay.map(() => 1),
    })),
    ...(policy === undefined ? {} : { policy }),
  };
};

interface Changes {
  /** Other strengths, by effect. */
  readonly effects?: Readonly<Record<string, number>>;
  /** Other facts, by key. One that the country doesn't have stays away. */
  readonly facts?: Readonly<Record<string, (value: number) => number>>;
}

function withFacts(country: Country, changes: NonNullable<Changes['facts']>): Country {
  const facts: Record<FactKey, Fact> = { ...country.facts };
  for (const [name, change] of Object.entries(changes)) {
    const key: FactKey = name;
    const own = facts[key];
    if (own !== undefined) {
      facts[key] = { ...own, value: change(own.value) };
    }
  }
  return { ...country, facts };
}

async function runWith(
  scenario: Scenario,
  { effects = {}, facts = {} }: Changes = {},
): Promise<Run> {
  return simulate(
    withFacts(await library.country(scenario.where), facts),
    scenario,
    (await library.effects()).map(effect =>
      effect.id in effects ? { ...effect, default: effects[effect.id]! } : effect,
    ),
    TAXONOMY,
  );
}

const change = (run: Run, id: MetricId, m: number): number =>
  run.metrics[id].values[m]! - run.metrics[id].baseline;
/** What one cause did to a series by month m. Nothing where the series has no such cause. */
const part = (run: Run, id: MetricId, cause: string, m: number): number =>
  run.metrics[id].causes.find(one => one.id === cause)?.values[m] ?? 0;
/** By how much more a series changed in the second run than in the first. */
const moved = (before: Run, after: Run, id: MetricId, m: number): number =>
  change(after, id, m) - change(before, id, m);
/** The largest relative gap between two lines over all months. */
const gapOver = (run: Run, a: (m: number) => number, b: (m: number) => number): number =>
  Math.max(...Array.from({ length: run.months }, (_, k) => apart(a(k + 1), b(k + 1))));

const PLACES = ['USA', 'DEU', 'BRA', 'IND'];

describe('incomes with a payer', () => {
  // Theory: what the state pays for jobs of its own is the pay of those people and, at cost, what they make (H1).
  it('H1 a job from the state costs the state what it adds to pay and to GDP', async () => {
    for (const where of PLACES) {
      const run = await runWith(steady(where, 'publicJobs'));
      const cost = (m: number): number => change(run, 'policyCost', m);
      expect(cost(30), where).toBeGreaterThan(0);
      expect(
        gapOver(run, cost, m => part(run, 'gdp', 'policy', m)),
        where,
      ).toBeLessThan(1e-9);
      expect(
        gapOver(run, cost, m => -part(run, 'budgetBalance', 'policy', m)),
        where,
      ).toBeLessThan(1e-9);
    }
  });

  // Theory: a tax on profits that is paid out alike to everyone is a transfer: companies pay exactly what households get (H2).
  it('H2 what everyone gets from a tax on profits, companies pay', async () => {
    let paid = 0;
    for (const where of PLACES) {
      const run = await runWith(steady(where, 'profitTax'));
      const cost = (m: number): number => change(run, 'policyCost', m);
      paid += cost(30);
      expect(
        gapOver(run, cost, m => part(run, 'taxOnProfits', 'policy', m)),
        where,
      ).toBeLessThan(1e-9);
    }
    expect(paid).toBeGreaterThan(0);
  });

  // Theory: with one pay for all, everybody on benefits gets the same, so what the state pays more is people times that. The
  // people are counted from the run, the amount from the facts (H3).
  it('H3 the state pays for benefits what the people on benefits get', async () => {
    const alike = {
      ...Object.fromEntries(GROUP_IDS.map(id => [`pay_by_group:${id}`, () => 1])),
      'employment_by_sector:agri': () => 0,
      assistance_coverage: () => 0,
      assistance_replacement: () => 0,
      pension_coverage: () => 0,
      disability_coverage: () => 0,
    };
    for (const where of ['USA', 'DEU']) {
      const run = await runWith(steady(where), { facts: alike });
      const country = await library.country(where);
      const { labourIncome, employed, taxOnPay } = run.metrics;
      const each =
        ((labourIncome.baseline - taxOnPay.baseline) / employed.baseline) *
        factOf(country, 'benefit_replacement')!.value;
      const people = run.people[NODE_IDS.indexOf('benefits')]!;
      const more = (m: number): number => (people[m]! - people[0]!) * each;
      expect(more(30), where).toBeGreaterThan(0);
      // Whole people in the nodes, parts of people in the books: one person a group and month.
      for (let m = 1; m <= run.months; m++) {
        expect(
          Math.abs(change(run, 'welfareCost', m) - more(m)),
          `${where}, month ${m}`,
        ).toBeLessThan(each * GROUP_IDS.length * (m + 1));
      }
    }
  });
});

describe('incomes and payments with one side only', () => {
  const at = {
    interest: { paid: 0, spent: 0 },
    crime: { lost: 0, profits: 0 },
    owners: { seen: 0, spent: 0 },
    ill: { spent: 0, spentWithNobodyIll: 0, paid: 0 },
    training: { paid: 0, made: 0 },
    informal: [] as { where: string; earned: number; sold: number; expected: number }[],
  };

  beforeAll(async () => {
    const usa = steady('USA');
    const plain = await runWith(usa);

    const dearDebt = await runWith(usa, { facts: { interest_rate_debt: v => 2 * v } });
    at.interest.paid = moved(plain, dearDebt, 'interestCost', 48);
    at.interest.spent = moved(plain, dearDebt, 'consumption', 48);

    // Month 1, before anyone has reacted to it.
    const theft = await runWith(usa, { facts: { business_crime_cost: v => 2 * v } });
    at.crime.lost = moved(plain, theft, 'crimeCost', 1);
    at.crime.profits = moved(plain, theft, 'profits', 1);

    const effects = await library.effects();
    const share = (id: string): number => effects.find(effect => effect.id === id)!.default;
    // Half as much again of a change in profits is paid out to owners.
    const paidOut = await runWith(usa, {
      effects: { profit_payout: 1.5 * share('profit_payout') },
    });
    const by = (metric: MetricId): number =>
      Math.abs(part(paidOut, metric, 'owners', 24) / part(plain, metric, 'owners', 24) - 1);
    at.owners = { seen: by('gini'), spent: by('consumption') };

    // Nobody in India gets unemployment benefits. Here nobody gets a disability benefit either.
    const india = steady('IND');
    const nobody = { benefit_coverage: () => 0, disability_coverage: () => 0 };
    const higher = { ...nobody, benefit_replacement: (v: number) => v + 0.2 };
    const [low, high] = [
      await runWith(india, { facts: nobody }),
      await runWith(india, { facts: higher }),
    ];
    at.ill.spent = moved(low, high, 'consumption', 1);
    at.ill.paid = moved(low, high, 'welfareCost', 1);
    const healthy = { illness_after_job_loss: 1 };
    const none = { early_exit_disabled_share: () => 0 };
    at.ill.spentWithNobodyIll = moved(
      await runWith(india, { effects: healthy, facts: { ...nobody, ...none } }),
      await runWith(india, { effects: healthy, facts: { ...higher, ...none } }),
      'consumption',
      1,
    );

    const trained = await runWith(steady('USA', 'training'));
    at.training.paid = change(trained, 'policyCost', 30);
    at.training.made = part(trained, 'gdp', 'policy', 30);

    // Two gaps of informal pay differ in the first month by what newcomers earn, and by nothing else: nobody spends more out of
    // it (mpc 0) and nobody there earns less by it (crowding 0).
    const still = { mpc_by_band: 0, informal_pay_crowding: 0 };
    for (const where of ['IND', 'MEX', 'BRA']) {
      const country = await library.country(where);
      const fact = (id: Parameters<typeof factOf>[1], category?: string): number =>
        (category === undefined ? factOf(country, id) : factOf(country, id, category))?.value ?? 0;
      const [little, much] = [
        await runWith(steady(where), { effects: { ...still, informal_pay_gap: 0.4 } }),
        await runWith(steady(where), { effects: { ...still, informal_pay_gap: 0 } }),
      ];
      const m = much.informal.findIndex(people => people > 0);
      const all = much.sectors.reduce((sum, { id }) => sum + fact('sector_value_added', id), 0);
      /** What companies add in value, dollars a year against the start. */
      const made = (run: Run): number =>
        run.sectors.reduce(
          (sum, { id, sales }) => sum + (fact('sector_value_added', id) / all) * (sales[m]! - 1),
          0,
        ) * run.metrics.gdp.baseline;
      // Of a dollar not spent at companies, the part made at home, as for every other buyer (C17).
      const imports =
        fact('household_consumption') +
        fact('investment') +
        fact('government_consumption') +
        fact('exports') -
        1;
      const earned = moved(little, much, 'labourIncome', m);
      at.informal.push({
        where,
        earned,
        sold: made(much) - made(little),
        expected: -earned / (1 + Math.max(0, imports)),
      });
    }
  }, 60_000);

  // A test marked as failing also fails when the amounts were never measured. This one makes sure that they were.
  it('H0 the payments looked at below are there', () => {
    expect(at.interest.paid).toBeGreaterThan(0);
    expect(at.crime.lost).toBeGreaterThan(0);
    expect(at.training.paid).toBeGreaterThan(0);
    expect(at.owners.seen).toBeGreaterThan(0.01);
    expect(Number.isFinite(at.owners.spent)).toBe(true);
    // Where nobody is ill, a benefit that nobody gets moves nothing: so what moves in H8 is the spending of the ill.
    expect(at.ill.spentWithNobodyIll).toBe(0);
    expect(at.ill.paid).toBe(0);
    expect(at.informal).toHaveLength(3);
    for (const { where, earned, sold, expected } of at.informal) {
      expect(earned, where).toBeGreaterThan(0);
      expect(expected, where).toBeLessThan(0);
      expect(Number.isFinite(sold), where).toBe(true);
    }
  });

  // Theory: what those who fall back on informal work earn, their buyers pay, and spend that much less at companies: X = L + S,
  // here with L = 0. Finding F9: nobody buys less at companies.
  it.fails('H4 what informal work earns, companies no longer sell', () => {
    for (const { where, sold, expected } of at.informal) {
      expect(sold / expected, where).toBeGreaterThan(0.98);
      expect(sold / expected, where).toBeLessThan(1.02);
    }
  });

  // Theory: dividends are one amount. Who has more of them, spends more. Finding F10: half of a change in profits counts for who
  // has how much, a fifth for what is spent.
  it.fails('H5 the dividends that make owners richer are those they spend', () => {
    // Half as much again, up to what a changed run does back.
    expect(at.owners.spent).toBeGreaterThan(0.4);
    expect(at.owners.spent).toBeLessThan(0.6);
  });

  // Theory: interest is paid to those who hold the debt. In the United States most of them live there and spend a part.
  // Finding F11: nobody gets it.
  it.fails('H6 the interest that the state pays, someone gets', () => {
    expect(at.interest.spent).toBeGreaterThan(0);
  });

  // Theory: what is stolen from companies is gone from their profits. Finding F12: no book has less by it.
  it.fails('H7 what companies lose to theft, their profits lose', () => {
    expect(at.crime.profits / -at.crime.lost).toBeCloseTo(1, 6);
  });

  // Theory: a benefit that nobody gets changes nobody's spending. Finding F13: people too ill to work spend as if on benefits.
  it.fails('H8 those too ill to work spend no benefit that nobody pays', () => {
    expect(at.ill.spent).toBe(0);
  });

  // Theory: training that the state buys is made by someone and paid at cost, as H1. Finding F14: nobody earns it.
  it.fails('H9 what the state pays for training, those who teach earn', () => {
    expect(at.training.made / at.training.paid).toBeCloseTo(1, 6);
  });
});
