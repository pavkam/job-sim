import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf } from '../../contract';
import { lendingOf } from '../accounts';
import { beginDistribution, beginHolders, type PaymentPlan } from '../model/incomeHolders';
import { beginRun } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { aiStory, openProofs } from './cases';

const { library, runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
const direct = { companies: 0, funds: 0, pensions: 0, state: 0 };
const over = { companies: 3, funds: 1, pensions: 'saved' } as const;
const passThrough: PaymentPlan = {
  domestic: { ...direct, companies: 0.3, state: 0.2 },
  foreign: { ...direct, pensions: 0.25, funds: 0.25, state: 0.25 },
  interest: { ...direct, state: 0.5 },
  over,
};

describe('how much of each payment reaches people', () => {
  it('the part held back is still owned, with both signs and across overlapping distributions', () => {
    const ledger = beginHolders(passThrough, 25);
    let held = 0;
    for (let m = 1; m <= 25; m++) {
      const funds = [100, -20, 5, 0, -12, 50][m - 1] ?? 0;
      const interest = m === 2 ? 40 : 0;
      ledger.step(m, funds, funds / 2, interest);
      const now = ledger.told(m);
      const received = now.state[m]! + now.paidHere[m]! + now.received[m]! + now.interest[m]!;
      expect(received + 12 * (now.held[m]! - held)).toBeCloseTo(funds * 1.5 + interest, 10);
      held = now.held[m]!;
    }
    expect(held).toBeCloseTo(((100 - 20 + 5 - 12 + 50) * 0.5 * 0.25) / 12, 11);
  });
  it('a delayed payment reaches households once and invalid shares and dates do not run', () => {
    const stream = beginDistribution({ ...direct, companies: 1 }, over);
    expect([stream(90).paid, stream(0).paid, stream(0).paid, stream(0).paid]).toEqual([
      30, 30, 30, 0,
    ]);
    expect(() => beginDistribution({ ...direct, state: 0.6, pensions: 0.6 }, over)).toThrow('one');
    expect(() => beginDistribution(direct, { ...over, companies: 0 })).toThrow('months');
  });
  it('balances foreign receipts, income of the state and what lenders at home get, every month', async () => {
    const country = await library.country('USA');
    const monthCount = 24;
    const interestReceived = new Float64Array(monthCount + 1);
    const profitsReceived = new Float64Array(monthCount + 1);
    interestReceived[1] = 100_000_000;
    profitsReceived[1] = 1_000_000_000;
    const run = beginRun(
      country,
      aiStory('USA'),
      await library.effects(),
      TAXONOMY,
      { interestReceived, profitsReceived, exportsLost: new Float64Array(monthCount + 1) },
      { newRules: { passThrough } },
    );
    for (let m = 1; m <= monthCount; m++) {
      run.step(m);
    }
    const result = run.finish(monthCount);
    const paid = result.distributions!;
    expect(paid.received[1]).toBe(500_000_000);
    expect(paid.interest[1]).toBe(50_000_000);
    expect(paid.state[1]).toBe(300_000_000);
    expect(result.metrics.interestHere.causes.find(c => c.id === 'abroad')!.values[1]).toBe(
      50_000_000,
    );
    expect(run.finish(3).distributions!.state.length).toBe(4);
    const bought = {
      state: factOf(country, 'government_consumption')!.value,
      exports: factOf(country, 'exports')!.value,
    };
    for (let m = 1; m <= monthCount; m++) {
      const { households, state, abroad, nobodyGets } = lendingOf(result, m, bought);
      expect(Math.abs(households + state - abroad) / result.metrics.gdp.baseline).toBeLessThan(
        1e-10,
      );
      expect(Math.abs(nobodyGets.interest) / result.metrics.gdp.baseline).toBeLessThan(1e-10);
      expect(result.metrics.budgetBalance.causes.find(c => c.id === 'property')!.values[m]).toBe(
        paid.state[m],
      );
    }
  });
  it('direct payment changes no result and deferred payment changes spending only after profits move', async () => {
    const scenario = aiStory('USA');
    const off = await runOf(scenario);
    const directRun = await runOf(scenario, undefined, {
      passThrough: { domestic: direct, foreign: direct, interest: direct, over },
    });
    const later = await runOf(scenario, undefined, { passThrough });
    expect(directRun.metrics.consumption.values).toEqual(off.metrics.consumption.values);
    expect(later.metrics.consumption.values[1]).toBe(off.metrics.consumption.values[1]);
    expect(later.metrics.consumption.values).not.toEqual(off.metrics.consumption.values);
    const quiet = await runOf(emptyScenario('USA', 2027, 2032), undefined, { passThrough });
    expect(quiet.distributions!.held.every(x => Math.abs(x) < 1)).toBe(true);
  });
});
