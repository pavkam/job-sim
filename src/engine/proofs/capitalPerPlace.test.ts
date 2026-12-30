/** How the bank's rate reaches what companies invest, in whole runs of real countries. Equations: docs/model/equations.md. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, METRICS, type Country, type Run, type Scenario } from '../../contract';
import { holds } from '../model/centralBank';
import { definitionOf } from '../model/define';
import { beginRun } from '../model/run';
import type { NewRules } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const YEARS = 6;
/** The country at rest, with a bank that holds its rate this far from the start. */
async function heldAt(country: Country, above: number, rate: 'comes back' | 'stays'): Promise<Run> {
  const own = definitionOf(country);
  const currency = { ...own.money.currency, bank: holds(above) };
  const newRules: NewRules = { rate, investment: 'by what capital costs' };
  const run = beginRun(
    country,
    emptyScenario(country.iso3, 2027, 2026 + YEARS),
    await library.effects(),
    TAXONOMY,
    undefined,
    { alone: true, newRules },
    { ...own, money: { ...own.money, currency } },
  );
  for (let month = 1; month <= YEARS * 12; month++) {
    run.step(month);
  }
  return run.finish();
}
/** What the rate adds to investment in this month, as a share of all investment at the start. */
const byRate = ({ metrics: { investment } }: Run, month: number): number =>
  investment.causes.find(({ id }) => id === 'rate')!.values[month]! / investment.baseline;

describe('the rate in what companies invest', () => {
  // Theory: what a machine costs a year hangs on the rate over its whole life, so a rise that is soon gone moves little.
  it('CP1 a higher rate lowers investment, and more so where people expect it to stay', async () => {
    for (const where of ['USA', 'DEU', 'JPN', 'BRA', 'MEX', 'POL']) {
      const country = await library.country(where);
      const back = byRate(await heldAt(country, 0.01, 'comes back'), 1);
      const stays = byRate(await heldAt(country, 0.01, 'stays'), 1);
      expect(back, where).toBeLessThan(0);
      expect(stays, where).toBeLessThan(back);
    }
  });

  it('CP2 where a fact about capital is missing, the rate moves no investment, and no old rule steps in', async () => {
    const country = await library.country('DEU');
    for (const missing of [
      'equity_price_per_profit',
      'company_capital_borrowed',
      'profit_tax_rate',
      'new_capital_tax',
    ]) {
      const facts = Object.fromEntries(
        Object.entries(country.facts).filter(([key]) => key !== missing),
      );
      const run = await heldAt({ ...country, facts }, 0.01, 'comes back');
      for (let month = 1; month <= YEARS * 12; month++) {
        expect(byRate(run, month), `${missing} month ${month}`).toBeCloseTo(0, 15);
      }
    }
  });

  // Theory: the bank reaches what companies invest through the rate in what money buys, and through nothing else.
  it('CP3 a bank that never moves, and prices that nobody expects to move, give the run without this rule, to the last bit', async () => {
    const still: Record<string, number> = {
      phillips_slope: 0,
      cost_price_pass_through: 0,
      inflation_anchoring: 1,
    };
    const effects = (await library.effects()).map(effect => ({
      ...effect,
      default: still[effect.id] ?? effect.default,
    }));
    for (const where of ['USA', 'DEU', 'BRA', 'POL']) {
      const country = await library.country(where);
      const own = definitionOf(country);
      const currency = { ...own.money.currency, bank: holds(0) };
      const quiet = emptyScenario(where, 2027, 2036);
      const lost = quiet.groups.office.lost.map((_, year) => (year < 5 ? 0.04 : 0));
      const scenario: Scenario = {
        ...quiet,
        groups: byGroup(id => ({ ...quiet.groups[id], lost })),
      };
      const [on, off] = [{ investment: 'by what capital costs' } as const, {}].map(rule => {
        const run = beginRun(
          country,
          scenario,
          effects,
          TAXONOMY,
          undefined,
          { alone: true, newRules: { rate: 'comes back', ...rule } },
          { ...own, money: { ...own.money, currency } },
        );
        for (let month = 1; month <= 120; month++) {
          run.step(month);
        }
        return run.finish();
      });
      expect(on!.metrics.gdp.values[60], where).toBeLessThan(on!.metrics.gdp.baseline);
      for (const { id } of METRICS) {
        expect(on!.metrics[id].values, `${where} ${id}`).toEqual(off!.metrics[id].values);
      }
    }
  });

  it('CP4 without a path of the rate nobody can say what capital costs, so the run stops', async () => {
    await expect(
      runOf(emptyScenario('USA', 2027, 2028), undefined, { investment: 'by what capital costs' }),
    ).rejects.toThrow('rate');
  });
});
