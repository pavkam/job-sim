/**
 * The central bank's rule: what must hold for the rate and prices whatever the effects say.
 * Equations and their marks: docs/model/equations.md, section "The central bank".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Run } from '../../contract';
import { random } from '../random';
import { openProofs, told } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

async function floorOf(): Promise<number> {
  const floor = (await library.effects()).find(effect => effect.id === 'rate_floor');
  expect(floor, 'rate_floor is in data/effects').toBeDefined();
  return floor!.default;
}

/** The first month in which a series of the bank leaves its start, or -1. */
const firstMove = (values: Float64Array, baseline: number): number =>
  values.findIndex(value => Math.abs(value - baseline) > 1e-12 * Math.max(1, Math.abs(baseline)));

describe('the central bank', () => {
  // Theory: the bank answers a slump: without a shock there is no gap of inflation, unemployment or output, so its rate and
  // prices stay at their start in every country, whatever its regime (R1).
  it('R1 does nothing without a shock, in every country', async () => {
    const next = random(11);
    const moved: string[] = [];
    for (const iso3 of await places()) {
      const from = 2026 + Math.floor(next() * 5);
      const run = await runOf({ ...emptyScenario(iso3, from, from + 3), outputKept: 2 * next() });
      if (run.money === undefined) {
        continue;
      }
      const { policyRate, priceLevel } = run.money;
      const rate = firstMove(policyRate.values, policyRate.baseline);
      const prices = firstMove(priceLevel.values, priceLevel.baseline);
      if (rate >= 0 || prices >= 0) {
        moved.push(
          `${iso3} (${run.money.regime}): rate ${policyRate.baseline} -> ${policyRate.values[Math.max(rate, 0)]} in month ${rate}, prices move in month ${prices}`,
        );
      }
    }
    expect(moved).toEqual([]);
  }, 60_000);

  // Theory: the rate is the larger of the floor and what the rule wishes, so it never goes below the floor; a country that
  // starts below it stays where it started until the rule pushes up (R2).
  it('R2 the rate never goes below its floor, or its start where that is lower', async () => {
    const floor = await floorOf();
    for (const one of await drawCases(40, 901)) {
      const run: Run = await runOf(one.scenario);
      if (run.money === undefined) {
        continue;
      }
      const { values, baseline } = run.money.policyRate;
      const lowest = Math.min(floor, baseline);
      const m = values.findIndex(value => !(value >= lowest - 1e-12));
      expect(
        m,
        told(one, `rate ${values[m]} in month ${m}, floor ${floor}, start ${baseline}`),
      ).toBe(-1);
    }
  }, 60_000);

  // Theory: a peg, a basket or another country's money leaves the rate to others: the country's own slump has weight 0 in
  // the rule, so its own rate never moves, however large the shock (R3). Prices may still move.
  it('R3 a country without a rate of its own keeps it, however large the shock', async () => {
    let tried = 0;
    for (const one of await drawCases(120, 1001)) {
      const run = await runOf(one.scenario);
      if (run.money === undefined || !['peg', 'basket', 'dollarised'].includes(run.money.regime)) {
        continue;
      }
      tried++;
      const { values, baseline } = run.money.policyRate;
      const m = firstMove(values, baseline);
      expect(
        m,
        told(one, `${run.money.regime}: rate ${baseline} -> ${values[m]} in month ${m}`),
      ).toBe(-1);
    }
    expect(tried, 'some cases have a pegged or borrowed money').toBeGreaterThan(5);
  }, 60_000);

  // Theory: as every series, the rate and prices are their start plus the parts that pushed them (R4).
  it('R4 the causes of the rate and of prices add up to their change', async () => {
    for (const one of await drawCases(40, 901)) {
      const run = await runOf(one.scenario);
      if (run.money === undefined) {
        continue;
      }
      for (const [name, { values, baseline, causes }] of Object.entries({
        rate: run.money.policyRate,
        prices: run.money.priceLevel,
      })) {
        const m = Array.from(values).findIndex((value, k) => {
          const sum = causes.reduce((total, cause) => total + cause.values[k]!, 0);
          return !(Math.abs(value - baseline - sum) <= 1e-9 * Math.max(1, Math.abs(baseline)));
        });
        expect(m, told(one, `${name}: causes don't add up in month ${m}`)).toBe(-1);
      }
    }
  }, 60_000);
});
