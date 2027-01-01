/**
 * Where lost pay goes, and what a country lends. Equations: docs/model/equations.md, section "Who pays what households get".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, yearCount, type MetricId, type Run } from '../../contract';
import { keptByOwners, lendingOf, wherePayGoes, type BoughtAtStart } from '../accounts';
import { MATERIALS, netOf } from '../commodities';
import { beginRun, simulate } from '../model/run';
import type { Abroad } from '../model/simulation';
import { sumOfWorth } from '../model/worth';
import { TAXONOMY } from '../taxonomy';
import { aiStory, apart, openProofs, told, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const EXACT = 1e-9;
const boughtIn = async (where: string): Promise<BoughtAtStart> => {
  const country = await library.country(where);
  return {
    state: factOf(country, 'government_consumption')!.value,
    exports: factOf(country, 'exports')!.value,
  };
};
const abroadOf = async (where: string): Promise<number> =>
  factOf(await library.country(where), 'profit_owned_abroad')!.value;
/** The same runs for both accounts, made once. */
let made: Promise<readonly { readonly one: Case; readonly run: Run }[]> | undefined;
const runs = () =>
  (made ??= drawCases(24, 901).then(cases =>
    Promise.all(cases.map(async one => ({ one, run: await runOf(one.scenario) }))),
  ));
const causeOf = (run: Run, id: MetricId, cause: string, m: number): number =>
  run.metrics[id].causes.find(one => one.id === cause)!.values[m]!;
/** The first month in which something is off, or -1. */
const firstMonth = (run: Run, isFine: (m: number) => boolean): number => {
  for (let m = 1; m <= run.months; m++) {
    if (!isFine(m)) {
      return m;
    }
  }
  return -1;
};

describe('where lost pay goes', () => {
  // Identity: by C7 what isn't paid as pay is either not made or a profit, and a profit has an owner or is a tax.
  it('H14 every dollar of lost pay is somewhere, in every month', async () => {
    for (const { one, run } of await runs()) {
      const abroad = await abroadOf(one.scenario.where);
      const gdp = run.metrics.gdp.baseline;
      const m = firstMonth(run, k => {
        const { lost, ...parts } = wherePayGoes(run, k, abroad);
        const sum = Object.values(parts).reduce((a, b) => a + b, 0);
        return apart(sum, lost, gdp) < EXACT;
      });
      expect(m, told(one, `month ${m}`)).toBe(-1);
    }
  });

  it('H15 without a shock nobody has more or less', async () => {
    for (const where of ['USA', 'DEU', 'IND', 'LUX']) {
      const run = await runOf(emptyScenario(where, 2027, 2036));
      expect(
        keptByOwners(run, await abroadOf(where)).every(value => value === 0),
        where,
      ).toBe(true);
    }
  });
});

describe('what a country lends', () => {
  it('H18 what companies, the state and people lose or gain is what trade does, in every month', async () => {
    for (const where of ['SAU', 'NOR', 'CHL', 'IND', 'JPN']) {
      const country = await library.country(where);
      const scenario = emptyScenario(where, 2027, 2032);
      const months = yearCount(scenario) * 12;
      const falls = (most: number) =>
        Float64Array.from({ length: months + 1 }, (_, m) => most * Math.min(1, m / 24));
      const net = netOf(country);
      const fall = { fuel: falls(0.3), metals: falls(0.2), food: falls(0.1) };
      const abroad: Abroad = {
        exportsLost: new Float64Array(months + 1),
        materials: {
          net,
          fall,
          prices: {
            fuel: fall.fuel.map(value => 1 - value),
            metals: fall.metals.map(value => 1 - value),
            food: fall.food.map(value => 1 - value),
          },
        },
      };
      const steps = beginRun(country, scenario, await library.effects(), TAXONOMY, abroad);
      const inOwnMoney = new Float64Array(months + 1).fill(1);
      for (let month = 1; month <= months; month++) {
        const previous = steps.worthNow();
        inOwnMoney[month] =
          1 / Math.exp(sumOfWorth({ ...previous, prices: 0 }) + (previous.pricesApart ?? 0));
        steps.step(month);
      }
      const run = steps.finish();
      const [owned, bought] = [await abroadOf(where), await boughtIn(where)];
      const { gdp, labourIncome, profits } = run.metrics;
      const goods = run.materials!;
      if (where === 'NOR') {
        expect(run.fund?.rule).toBe('part of fund');
        expect(run.fund!.holdsLess[months]).toBeGreaterThan(0);
        expect(run.fund!.goesInLess[months]).toBeGreaterThan(0);
        expect(run.fund!.comesOutMore[months]).toBeLessThan(0);
      }
      const m = firstMonth(run, k => {
        const { lost, ...parts } = wherePayGoes(run, k, owned);
        const kept = Object.values(parts).reduce((a, b) => a + b, 0);
        const lent = lendingOf(run, k, bought);
        const gone = Object.values(lent.nobodyGets).reduce((a, b) => a + b, 0);
        const byCause = (id: 'profits' | 'taxRevenue', cause: string) =>
          run.metrics[id].causes.find(one => one.id === cause)?.values[k] ?? 0;
        const byMoney = byCause('profits', 'moneys');
        const companies = byCause('profits', 'materials') + byCause('profits', 'makers');
        const trade =
          -MATERIALS.reduce((sum, id) => sum + net[id] * fall[id][k]!, 0) * inOwnMoney[k]!;
        const near = (a: number, b: number) => apart(a, b, gdp.baseline) < EXACT;
        const fund = run.fund;
        if (fund) {
          const moved = fund.goesInLess[k]! + fund.comesOutMore[k]!;
          const release = causeOf(run, 'budgetBalance', 'fund', k);
          if (
            fund.size[k]! < 0 ||
            !near(release, moved) ||
            !near(fund.holdsLess[k]! - fund.holdsLess[k - 1]!, (moved + fund.earnsLess[k]!) / 12) ||
            !near(
              fund.budgetFeels[k]!,
              run.metrics.budgetBalance.baseline - run.metrics.budgetBalance.values[k]!,
            )
          ) {
            return false;
          }
        }
        return (
          near(goods.net[k]!, trade) &&
          near(goods.usersSave[k]! - goods.makersLose[k]! - goods.stateLoses[k]!, trade) &&
          near(goods.stateLoses[k]!, -byCause('taxRevenue', 'materials')) &&
          near(companies + byCause('taxRevenue', 'materials'), trade) &&
          near(
            labourIncome.values[k]! + profits.values[k]! - companies - byMoney,
            gdp.values[k]!,
          ) &&
          near(kept, lost) &&
          near(lent.households + lent.state + gone, lent.abroad)
        );
      });
      expect(m, where).toBe(-1);
      expect(run.metrics.budgetBalance.values[months], where).not.toBe(
        run.metrics.budgetBalance.baseline,
      );
    }
  });

  // Identity: income less spending, summed over everyone here, is what is sold abroad less what is bought there. It joins GDP by
  // income (C7), GDP by spending (C8) and the books of the state (C11), so a payment with one side only shows here.
  it('H16 what everyone here lends is what is lent abroad, but for the payments nobody gets', async () => {
    for (const { one, run } of await runs()) {
      const bought = await boughtIn(one.scenario.where);
      const gdp = run.metrics.gdp.baseline;
      const m = firstMonth(run, k => {
        const { households, state, abroad, nobodyGets } = lendingOf(run, k, bought);
        const gone = Object.values(nobodyGets).reduce((a, b) => a + b, 0);
        return apart(households + state + gone, abroad, gdp) < EXACT;
      });
      expect(m, told(one, `month ${m}`)).toBe(-1);
    }
  });

  // Identity: what the state pays in interest, lenders here and abroad get, or it comes back from the state's own central bank.
  it('H17b the interest that the state pays, its lenders get to the dollar', async () => {
    for (const { one, run } of await runs()) {
      const bought = await boughtIn(one.scenario.where);
      const { baseline } = run.metrics.interestCost;
      const m = firstMonth(
        run,
        k => apart(lendingOf(run, k, bought).nobodyGets.interest, 0, Math.max(1, baseline)) < EXACT,
      );
      expect(m, told(one, `month ${m}`)).toBe(-1);
    }
  });

  // Accounting: every buyer lacks the same part of what they ordered, and nobody pays for what never came. H16 holds the size to the dollar.
  it('H17c the state pays for just what comes, and lacks the same part of it as people do', async () => {
    let short = 0;
    for (const { one, run } of await runs()) {
      const { state } = await boughtIn(one.scenario.where);
      const { baseline } = run.metrics.gdp;
      const m = firstMonth(run, k => {
        const unpaid = -causeOf(run, 'otherStateSpending', 'missing', k);
        const ordered =
          state * baseline +
          causeOf(run, 'gdp', 'state', k) +
          causeOf(run, 'gdp', 'training', k) +
          Math.min(0, causeOf(run, 'gdp', 'policing', k));
        const homesLack = -(
          causeOf(run, 'consumption', 'shortage', k) + causeOf(run, 'consumption', 'unrest', k)
        );
        const homesWant = run.metrics.consumption.values[k]! + homesLack;
        short += Number(unpaid > EXACT * baseline);
        return (
          unpaid >= 0 &&
          unpaid <= ordered &&
          apart(unpaid * homesWant, homesLack * ordered, baseline * baseline) < EXACT
        );
      });
      expect(m, told(one, `month ${m}`)).toBe(-1);
    }
    expect(short).toBeGreaterThan(0);
  });

  // Accounting: where all that is ordered comes, the state pays for all of it, to the last bit.
  it('H17d where nothing is missing the state pays what it did', async () => {
    let whole = 0;
    for (const { run } of await runs()) {
      const { values, baseline } = run.metrics.otherStateSpending;
      for (let m = 1; m <= run.months; m++) {
        if (causeOf(run, 'gdp', 'missing', m) === 0) {
          whole += 1;
          expect(values[m]).toBe(baseline);
        }
      }
    }
    expect(whole).toBeGreaterThan(0);
  });

  it('a change in care costs reaches hospitals and their suppliers in the same month', async () => {
    const country = await library.country('USA');
    const effects = await library.effects();
    const scenario = aiStory('USA');
    const without = simulate(
      country,
      scenario,
      effects.map(effect => (effect.id === 'illness_cost' ? { ...effect, default: 0 } : effect)),
      TAXONOMY,
    );
    const withCare = await runOf(scenario);
    const order = withCare.metrics.gdp.causes.find(c => c.id === 'health')!.values;
    const month = order.findIndex(value => value > 0);
    expect(month).toBeGreaterThan(0);
    expect(causeOf(without, 'gdp', 'health', month)).toBe(0);
    const sales = (run: Run) => run.sectors.find(sector => sector.id === 'health')!.sales[month]!;
    expect(sales(withCare)).toBeGreaterThan(sales(without));
  });

  it('H17 every payment of the state has a receiver in every month', async () => {
    let extra = 0;
    let missing = 0;
    for (const { one, run } of await runs()) {
      const bought = await boughtIn(one.scenario.where);
      const gdp = run.metrics.gdp.baseline;
      const m = firstMonth(run, k => {
        const { households, state, abroad, nobodyGets } = lendingOf(run, k, bought);
        const services = (['health', 'policing'] as const).every(service => {
          const order = causeOf(run, 'gdp', service, k);
          const cost = service === 'health' ? 'healthCost' : 'policingCost';
          const paid = run.metrics[cost].values[k]! - run.metrics[cost].baseline;
          const notMade = -causeOf(run, cost, 'missing', k);
          extra += Number(paid > EXACT * gdp);
          missing += Number(notMade > EXACT * gdp);
          return (
            notMade >= 0 &&
            notMade <= Math.max(order, 0) &&
            apart(paid + notMade, order, gdp) < EXACT
          );
        });
        return (
          services &&
          Object.values(nobodyGets).every(gone => Math.abs(gone) < EXACT * gdp) &&
          apart(households + state, abroad, gdp) < EXACT
        );
      });
      expect(m, told(one, `month ${m}`)).toBe(-1);
    }
    expect(extra).toBeGreaterThan(0);
    expect(missing).toBeGreaterThan(0);
  });
});
