/**
 * What things cost, by kind of thing: the price level is the sum of its lines, and what one kind of business saves makes no line
 * dearer. Equations and their marks: docs/model/equations.md, section "Prices".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { causesAt, emptyScenario, yearCount, type Run } from '../../contract';
import { explainRun } from '../explain';
import { readEffects } from '../model/effects';
import { beginKindPrices, budgetsOf, KIND_LINES, type Basket } from '../model/kindPrices';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** Rich, poor, large, small, in and out of a union: all have their own budgets and a table of who buys from whom. */
const PLACES = ['USA', 'DEU', 'JPN', 'GRC', 'IND', 'BRA', 'NOR'];

async function budgetsIn(where: string) {
  const country = await library.country(where);
  const start = prepare(country, readEffects(await library.effects(), country), TAXONOMY);
  const budgets = budgetsOf(country, start, TAXONOMY, 0.2);
  if (budgets === undefined) {
    throw new Error(`${where} has no budgets`);
  }
  return { start, budgets };
}

function runIn(where: string, lost: number): Promise<Run> {
  const quiet = emptyScenario(where, 2027, 2040);
  return runOf({
    ...quiet,
    outputKept: 1,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: Array.from({ length: yearCount(quiet) }, (_, y) => (y < 5 ? lost : 0)),
    })),
  });
}

/** What a basket costs by the end, when each kind of business saves this much a year for each dollar it sells. */
function costs(basket: Basket, saved: ArrayLike<number>): number {
  return 1 - basket.byCost.reduce((sum, part, s) => sum + part * saved[s]!, 0);
}

describe('what things cost', () => {
  // Theory: a price level is what a whole basket costs, so it is the sum of its lines by what is spent on them (K5). Each line's
  // causes add up to its change (K1). Without job losses none moves (K2).
  it('K1 what moves each line adds up to its change, and nothing but imports makes one dearer, K2 and none moves without a shock', async () => {
    for (const where of PLACES) {
      const [quiet, run] = [await runIn(where, 0), await runIn(where, 0.02)];
      const { kinds, priceLevel, costLevel } = run.money!;
      for (let m = 0; m <= run.months; m += 7) {
        const alike = priceLevel.values[m]! / costLevel[m]!;
        for (const line of [kinds!.necessities, kinds!.goods, kinds!.services]) {
          const causes = line.causes.reduce((sum, { values }) => sum + values[m]!, 0);
          expect(causes, where).toBeCloseTo(line.values[m]! - 1, 9);
          // Only imports can make a line dearer than what moves all alike.
          const imports = line.causes.find(({ id }) => id === 'imports')!.values[m]!;
          expect(line.values[m]!, where).toBeLessThanOrEqual(alike * (1 + imports) + 1e-9);
        }
        expect(quiet.money!.kinds!.services.values[m], where).toBe(1);
      }
      expect(kinds!.services.values[run.months], where).toBeLessThan(1);
    }
  });

  it('is explained line by line, against the first year too', async () => {
    const run = await runIn('USA', 0.02);
    const [country, records, all, effects] = await Promise.all([
      library.country('USA'),
      library.records('USA'),
      library.sources(),
      library.effects(),
    ]);
    const { services } = run.money!.kinds!;
    const told = explainRun(
      country,
      run,
      {
        kind: 'simulated',
        scenario: run.scenario,
        month: 60,
        figure: { of: 'money', id: 'services' },
      },
      effects,
      { records, library: all },
    );
    expect(told.value).toBe(services.values[60]);
    expect(told.title).toBe('Services: care, eating out and all the rest');
    expect(told.what).toContain('more than at the start');
    expect(told.causes).toEqual(causesAt(services, 60));
    expect(told.facts.some(({ key }) => key.startsWith('spending_share_by_band'))).toBe(true);
  });

  // Theory: accounting. The four lines are all that households buy, and so are the baskets of the five fifths (K3).
  it('K3 all lines and all fifths together are the whole basket, for any saving anywhere', async () => {
    for (const where of PLACES) {
      const { budgets } = await budgetsIn(where);
      for (let s = 0; s < TAXONOMY.sectors.length; s++) {
        const saved = TAXONOMY.sectors.map((_, k) => (k === s ? 0.1 : 0));
        const whole = costs(budgets.all, saved);
        const sumOver = (baskets: readonly Basket[]): number =>
          baskets.reduce((sum, basket) => sum + basket.weight * costs(basket, saved), 0);
        expect(sumOver(KIND_LINES.map(id => budgets.lines[id])), where).toBeCloseTo(whole, 12);
        expect(sumOver(budgets.fifths), where).toBeCloseTo(whole, 12);
        // K4: what one kind of business saves makes nothing dearer.
        for (const id of KIND_LINES) {
          expect(costs(budgets.lines[id], saved), `${where}, ${id}`).toBeLessThanOrEqual(1);
        }
      }
    }
  });

  // Theory: accounting, held against every country, because poor data shows here first. Households, other countries and other
  // businesses together buy at most what a business sells, so no more of its sales than all can be behind what households buy (K6).
  // And what is made here for a dollar of anything is at most a dollar (K7).
  it('K6 households buy no more than is sold, K7 and a dollar holds at most a dollar made here', async () => {
    let checked = 0;
    for (const where of await places()) {
      const country = await library.country(where);
      const start = prepare(country, readEffects(await library.effects(), country), TAXONOMY);
      const budgets = budgetsOf(country, start, TAXONOMY, 0.2);
      if (budgets === undefined) {
        continue;
      }
      checked++;
      const { sales, valueAdded } = start.sectors;
      budgets.all.byCost.forEach((part, s) => {
        const said = `${where}, ${TAXONOMY.sectors[s]!.id}`;
        expect(part * start.consumption, said).toBeLessThanOrEqual(
          sales[s]! * start.gdp * (1 + 1e-9),
        );
      });
      const baskets = [...KIND_LINES.map(id => budgets.lines[id]), ...budgets.fifths, budgets.all];
      for (const { byCost, pay } of baskets) {
        const made = byCost.reduce(
          (sum, part, s) => sum + (sales[s]! > 0 ? (part * valueAdded[s]!) / sales[s]! : 0),
          0,
        );
        expect(made, where).toBeLessThanOrEqual(1 + 1e-9);
        expect(pay, where).toBeLessThanOrEqual(made + 1e-9);
      }
    }
    expect(checked).toBeGreaterThan(170);
  }, 60_000);

  // The sum also holds month by month, while a saving is still on its way to the shops.
  it('K5 the lines add up to the price level in every month, also while savings and dearer imports are on their way', async () => {
    const { budgets, start } = await budgetsIn('USA');
    const sales = start.sectors.sales.map(share => share * start.gdp);
    const prices = beginKindPrices(budgets, { sales, months: 24, passOn: 0.85, within: 24 });
    let fallen = 0;
    const level = new Float64Array(25).fill(1);
    for (let m = 1; m <= 24; m++) {
      const { machines, pay } = prices.save(
        sales.map((dollars, s) => (s % 3) * 0.02 * dollars),
        0.05,
      );
      prices.note(m, 0.01 * m);
      fallen += (0.85 * (machines + pay) - fallen) / 24;
      level[m] = 1 - fallen + budgets.all.abroad * 0.01 * m;
    }
    const still = ['slack', 'pay', 'expectations', 'costs', 'imports'].map(id => ({
      id,
      up: '',
      down: '',
      effects: [],
      values: new Float64Array(25),
    }));
    const lines = prices.finish({ values: level, baseline: 1, causes: still }, level);
    for (let m = 0; m <= 24; m++) {
      const sum = KIND_LINES.reduce(
        (all, id) => all + budgets.lines[id].weight * lines[id].values[m]!,
        0,
      );
      expect(sum).toBeCloseTo(level[m]!, 12);
    }
  });
});
