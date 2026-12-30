/**
 * Prices: cheaper goods raise what pay buys and nothing else, prices fall at most by what companies save, and a price level
 * that is only scaled changes nothing real. Equations and their marks: docs/model/equations.md, section "Prices".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf, GROUP_IDS, METRICS, type Run, type Scenario } from '../../contract';
import { openLibrary } from '../data/library';
import { simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { byGroup, openProofs, told, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const load = (path: string) =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown);
const { drawCases, runOf } = openProofs(load);
const library = openLibrary(load);

/**
 * Prices against those that people reckoned with when they took the loans they still owe, worked out from inflation alone, as
 * docs/model/equations.md says: a part 1/T of all loans is repaid a year and lent anew at the prices and hopes of the day.
 */
async function againstLoans(run: Run): Promise<number[]> {
  const effects = await library.effects();
  const of = (id: string): number => effects.find(one => one.id === id)!.default;
  const repaid = 1 / (12 * of('household_loan_years'));
  const ignored = of('inflation_anchoring');
  const { values: prices, causes } = run.money!.priceLevel;
  // Loans weigh by what everything but rent costs. People expect what they see, rents among it.
  const rents = causes.find(({ id }) => id === 'rents')?.values;
  const rest = prices.map((value, m) => value - (rents?.[m] ?? 0));
  let [expected, reckoned, away] = [0, 0, 0];
  /** Inflation of a month, as a change since the start: a year at the pace of that month. */
  const inflation = (m: number, of = prices): number =>
    m < 1 ? 0 : (of[m]! / of[m - 1]!) ** 12 - 1;
  return Array.from(prices, (_, m) => {
    if (m === 0) {
      return 0;
    }
    expected += ((1 - ignored) * inflation(m - 1) - expected) / 12;
    away = (away + Math.log((1 + inflation(m, rest)) / (1 + reckoned)) / 12) * (1 - repaid);
    reckoned += repaid * (expected - reckoned);
    return Math.exp(away) - 1;
  });
}

/** The case's losses alone, with nothing created, no answer of the state and output kept at most 1. */
const lossOnly = (one: Case): Scenario => ({
  ...one.scenario,
  policy: undefined,
  outputKept: Math.min(1, one.scenario.outputKept),
  groups: byGroup(id => ({
    ...one.scenario.groups[id],
    created: one.scenario.groups[id].created.map(() => 0),
    pay: one.scenario.groups[id].pay.map(() => 1),
  })),
});

const firstMonth = (run: Run, holds: (m: number) => boolean): number => {
  for (let m = 0; m <= run.months; m++) {
    if (!holds(m)) {
      return m;
    }
  }
  return -1;
};

describe('pay and prices', () => {
  // Theory: the pay the labour market sets falls after a loss of jobs alone (W1, labour.test.ts); cheaper goods raise only
  // what that pay buys, pay_m = marketPay_m / costLevel_(m-1), one month late, and nothing else does (W1b); and prices fall at
  // most by what companies save: Y0 (1 - costLevel_m) <= the most that labour income has been lower so far at the pay the market
  // sets, with what people earn in informal work, which no company pays, since a saving takes months to get to prices and to
  // leave them. They rise at most by what pay has risen (W1c).
  it('W1b, W1c cheaper goods only raise what pay buys, and prices fall by at most what companies save', async () => {
    let cheaper = 0;
    let priced = 0;
    for (const one of await drawCases(24, 1801)) {
      const run = await runOf(lossOnly(one));
      const cost = run.money?.costLevel;
      for (const id of GROUP_IDS) {
        const { pay, marketPay } = run.groups[id];
        const w1b = firstMonth(run, m => {
          const level = cost === undefined || m === 0 ? 1 : cost[m - 1]!;
          return Math.abs(pay[m]! - marketPay[m]! / level) <= 1e-9 * Math.abs(pay[m]!);
        });
        expect(
          w1b,
          told(
            one,
            `pay of ${id} in month ${w1b}: ${pay[w1b]}, market ${marketPay[w1b]}, cost ${cost?.[w1b - 1]}`,
          ),
        ).toBe(-1);
      }
      if (cost !== undefined) {
        const { labourIncome, gdp } = run.metrics;
        const prices = labourIncome.causes.find(cause => cause.id === 'prices');
        // What the machines cost, from the part of it bought abroad that GDP loses: machines = -s_M C_M.
        const imported =
          factOf(await library.country(one.scenario.where), 'machine_import_share')?.value ?? 0;
        const machines = gdp.causes.find(cause => cause.id === 'machines')?.values;
        const machineCost = (m: number) => (imported > 0 ? -(machines?.[m] ?? 0) / imported : 0);
        if (machineCost(run.months) > 0) {
          priced++;
        }
        const pay = labourIncome.causes.find(({ id }) => id === 'pay')!.values;
        let mostSaved = 0;
        let mostPaid = 0;
        const w1c = firstMonth(run, m => {
          // Buyers pay those in informal work, not companies.
          const saved =
            labourIncome.baseline -
            (labourIncome.values[m]! - (prices?.values[m] ?? 0)) +
            labourIncome.causes.find(({ id }) => id === 'informal')!.values[m]!;
          const passed = gdp.baseline * (1 - cost[m]!);
          mostSaved = Math.max(mostSaved, saved - machineCost(m));
          mostPaid = Math.max(mostPaid, pay[m]!);
          return (
            machineCost(m) >= -1e-6 &&
            passed <= mostSaved * (1 + 1e-9) + 1e-6 &&
            -passed <= mostPaid * (1 + 1e-9) + 1e-6
          );
        });
        expect(
          w1c,
          told(
            one,
            `month ${w1c}: prices ${cost[w1c]}, passed on ${gdp.baseline * (1 - cost[w1c]!)}, machines cost ${machineCost(w1c)}`,
          ),
        ).toBe(-1);
        if (cost.some(level => level < 1)) {
          cheaper++;
        }
      }
    }
    expect(cheaper, 'some cases make goods cheaper').toBeGreaterThan(5);
    expect(priced, 'some cases pay for machines').toBeGreaterThan(5);
  });
});

describe('a price level that is only scaled', () => {
  // Theory: money is a veil: if every price is halved from the start and nothing else changes, nothing measured in prices of
  // the start moves, nor any share or count. Any series that mixed prices of the start with money of the month would move (N1).
  it('N1 halving all prices changes nothing real', async () => {
    const effects = await library.effects();
    for (const where of ['USA', 'DEU', 'BRA', 'JPN']) {
      const country = await library.country(where);
      const [one] = await drawCases(1, where.charCodeAt(0) * 7 + where.charCodeAt(1));
      const scenario = { ...one!.scenario, where };
      const plain = simulate(country, scenario, effects, TAXONOMY);
      const halved = simulate(country, scenario, effects, TAXONOMY, undefined, undefined, {
        pricesTimes: 0.5,
      });
      const moved = METRICS.filter(({ id }) =>
        plain.metrics[id].values.some(
          (value, m) =>
            !(
              Math.abs(value - halved.metrics[id].values[m]!) <=
              1e-9 * Math.max(1, Math.abs(value))
            ),
        ),
      ).map(({ id }) => id);
      expect(moved, `${where}: ${JSON.stringify(scenario)}`).toEqual([]);
      expect(halved.people, where).toEqual(plain.people);
      expect(halved.money?.priceLevel.values[12], `${where}: the probe halves prices`).toBeCloseTo(
        0.5 * plain.money!.priceLevel.values[12]!,
        9,
      );
    }
  });
});

describe('debts owed in money', () => {
  const causeOf = (run: Run, metric: 'debtOwed' | 'consumption' | 'mortgageDefaults', id: string) =>
    run.metrics[metric].causes.find(cause => cause.id === id)?.values;

  // Theory: a debt is owed in money. When prices go from P_(m-1) to P_m the debt of last month weighs P_(m-1)/P_m as much in
  // prices of the start, so the part of the state's debt due to prices is the running sum of (D - F)_(m-1) (P_(m-1)/P_m - 1), P the
  // prices of what is made here. F, what the worth of moneys adds to the debt, is weighed anew each month and holds them already (D2p).
  // And those who owe cut spending by Auclert's measure of the whole: c_debts = phi (e^U_m - 1) C_0, phi =
  // fisher_consumption_elasticity, C_0 spending at the start, U_m how far prices are from what loans still owed reckoned with (D3p).
  it('D2p, D3p prices change the weight of debts, and nothing else does it', async () => {
    const phi = (await library.effects()).find(
      ({ id }) => id === 'fisher_consumption_elasticity',
    )!.default;
    let moved = 0;
    for (const one of await drawCases(24, 1901)) {
      const run = await runOf(one.scenario);
      if (run.money === undefined) {
        continue;
      }
      const P = run.money.homePrice;
      const debt = run.metrics.debtOwed.values;
      const byMoneys = causeOf(run, 'debtOwed', 'moneys')!;
      const prices = causeOf(run, 'debtOwed', 'prices')!;
      let sum = 0;
      const d2 = firstMonth(run, m => {
        if (m > 0) {
          sum += (debt[m - 1]! - byMoneys[m - 1]!) * (P[m - 1]! / P[m]! - 1);
        }
        return Math.abs(prices[m]! - sum) <= 1e-9 * Math.max(1e-6, Math.abs(debt[m]!));
      });
      expect(d2, told(one, `month ${d2}: prices part ${prices[d2]}, expected ${sum}`)).toBe(-1);
      const debts = causeOf(run, 'consumption', 'debts')!;
      const c0 = run.metrics.consumption.baseline;
      const away = await againstLoans(run);
      const d3 = firstMonth(
        run,
        m =>
          Math.abs(debts[m]! - phi * away[m]! * c0) <=
          1e-9 * c0 * Math.max(1e-6, Math.abs(away[m]!)),
      );
      expect(
        d3,
        told(one, `month ${d3}: debts ${debts[d3]}, prices against loans ${away[d3]}`),
      ).toBe(-1);
      if (prices.some(value => value !== 0)) {
        moved++;
      }
    }
    expect(moved, 'some cases move prices').toBeGreaterThan(5);
  });

  // Theory: a home is under water when its loan is more than it is worth; the loan is in money, so equity counts at
  // (1 + housePrices) e^U - 1, and prices below those that loans reckoned with leave more homes under water: the part of mortgage
  // defaults due to prices is zero while prices haven't moved, and never below zero while U is (D4p).
  it('D4p lower prices never make fewer home loans fail', async () => {
    for (const one of await drawCases(24, 1901)) {
      const run = await runOf(one.scenario);
      const part = causeOf(run, 'mortgageDefaults', 'prices');
      if (run.money === undefined || part === undefined) {
        continue;
      }
      const away = await againstLoans(run);
      const scale = Math.max(1e-9, ...run.metrics.mortgageDefaults.values.map(Math.abs));
      const d4 = firstMonth(run, m => {
        const still = away.slice(0, m + 1).every(one => one === 0);
        return still
          ? Math.abs(part[m]!) <= 1e-9 * scale
          : away[m]! >= 0 || part[m]! >= -1e-9 * scale;
      });
      expect(
        d4,
        told(one, `month ${d4}: prices part ${part[d4]}, prices against loans ${away[d4]}`),
      ).toBe(-1);
    }
  });
});
