import { describe, expect, it } from 'vitest';
import { factKey, GROUP_IDS, type FactKey } from '../../contract';
import { exampleCountry } from '../example';
import { random } from '../random';
import { TAXONOMY } from '../taxonomy';
import { sumOf } from './numbers';
import { bySteps, earnedAbove, payTaxOf, takenOf, type Step } from './payTax';

/** Free up to half of average pay, then 20%, and 40% from twice the average on. */
const RISING: readonly Step[] = [
  { from: 0, rate: 0 },
  { from: 0.5, rate: 0.2 },
  { from: 2, rate: 0.4 },
];
/** 10% up to the ceiling. */
const CEILING: readonly Step[] = [
  { from: 0, rate: 0.1 },
  { from: 1.5, rate: 0 },
];
const PAYS = [0.1, 0.3, 0.6, 1, 1.4, 2, 3, 6];

/** Of a normal curve, by Box and Muller. */
function drawn(count: number): number[] {
  const draw = random(7);
  return Array.from(
    { length: count },
    () => Math.sqrt(-2 * Math.log(1 - draw())) * Math.cos(2 * Math.PI * draw()),
  );
}

describe('tax by steps', () => {
  it('takes nothing below the first step, and each rate only of what lies above it', () => {
    expect(bySteps(RISING, 0.4, 0)).toBe(0);
    expect(bySteps(RISING, 1, 0)).toBeCloseTo(0.1, 12);
    expect(bySteps(RISING, 3, 0)).toBeCloseTo(0.2 * 1.5 + 0.4, 12);
    expect(bySteps(CEILING, 5, 0)).toBeCloseTo(0.15, 12);
    // With pay spread out somebody always earns more, but fewer and fewer.
    expect(bySteps(RISING, 0.02, 0.5)).toBeLessThan(1e-9);
  });

  it('comes to what drawn people pay one by one', () => {
    const people = drawn(200_000);
    for (const spread of [0.3, 0.6]) {
      for (const mean of [0.4, 1, 2.5]) {
        const each = people.map(z =>
          bySteps(RISING, mean * Math.exp(spread * z - spread ** 2 / 2), 0),
        );
        expect(bySteps(RISING, mean, spread) / (sumOf(each) / each.length)).toBeCloseTo(1, 1.5);
      }
    }
  });

  it('never falls when pay rises, and takes a larger part of higher pay where the rates only rise', () => {
    for (const spread of [0, 0.3, 0.7]) {
      for (let k = 1; k < PAYS.length; k++) {
        const [less, more] = [PAYS[k - 1]!, PAYS[k]!];
        for (const steps of [RISING, CEILING]) {
          expect(bySteps(steps, more, spread)).toBeGreaterThanOrEqual(bySteps(steps, less, spread));
        }
        expect(bySteps(RISING, more, spread) / more).toBeGreaterThanOrEqual(
          bySteps(RISING, less, spread) / less,
        );
        expect(bySteps(CEILING, more, spread) / more).toBeLessThanOrEqual(
          bySteps(CEILING, less, spread) / less + 1e-9,
        );
      }
    }
  });

  it('brings no less where the same pay is spread wider', () => {
    for (const apart of [0.1, 0.4, 0.8]) {
      const spreadOut = bySteps(RISING, 1 - apart, 0.4) + bySteps(RISING, 1 + apart, 0.4);
      expect(spreadOut).toBeGreaterThanOrEqual(2 * bySteps(RISING, 1, 0.4) - 1e-12);
    }
    expect(earnedAbove(1, 0.8, 1)).toBeGreaterThan(earnedAbove(1, 0.2, 1));
  });
});

const JOBS = [10, 20, 10, 30, 10, 10, 8, 2];
const INCOME = [20, 40, 40, 30, 45, 45, 80, 150].map(one => one * 1000);
const facts = (steps: Readonly<Record<string, readonly Step[]>>): Record<FactKey, number> =>
  Object.fromEntries(
    Object.entries(steps).flatMap(([id, all]) =>
      all.flatMap(({ from, rate }, k) => [
        [`${id}_from:s${k + 1}`, from],
        [`${id}_rate:s${k + 1}`, rate],
      ]),
    ),
  );
const LAW = facts({
  income_tax: RISING,
  worker_contribution: CEILING,
  company_contribution: CEILING,
});
const taxOf = (more: Record<FactKey, number>, income: number, social: number) =>
  payTaxOf({
    country: exampleCountry('PRT', { [factKey('pay_spread_within')]: 0.4, ...more }),
    taxonomy: TAXONOMY,
    jobs: JOBS,
    income: INCOME,
    brings: { income, social },
    onIncome: 1.5,
  });
const paidByAll = (tax: ReturnType<typeof taxOf>): number =>
  sumOf(GROUP_IDS.map((_, g) => JOBS[g]! * tax.owed(g, INCOME[g]!)));

describe('what people at work pay', () => {
  it('rejects holes, duplicate cutoffs and invalid rates without forbidding a taper', () => {
    const hole = { ...LAW };
    delete hole['income_tax_rate:s2'];
    delete hole['income_tax_from:s2'];
    expect(() => taxOf(hole, 300, 400)).toThrow('s2 in income_tax_from');
    for (const bad of [0, -0.5, NaN, Infinity]) {
      expect(() => taxOf({ ...LAW, 'income_tax_from:s2': bad }, 300, 400)).toThrow(
        'income_tax_from:s2',
      );
      expect(() => taxOf({ ...LAW, tax_average_pay: bad }, 300, 400)).toThrow('tax_average_pay');
    }
    for (const bad of [-0.01, 1.01, NaN, Infinity]) {
      expect(() => taxOf({ ...LAW, 'worker_contribution_rate:s2': bad }, 300, 400)).toThrow(
        'worker_contribution_rate:s2',
      );
    }
    const last = taxOf({ ...LAW, 'income_tax_rate:s3': 0.1 }, 300, 400);
    expect(paidByAll(last)).toBeCloseTo(last.total, 7);
  });

  it('comes to what is collected at the start, or to all that the law asks', () => {
    const little = taxOf(LAW, 100_000, 100_000);
    expect(little.total).toBeCloseTo(200_000, 4);
    expect(paidByAll(little)).toBeCloseTo(little.total, 4);
    // More than the law asks of pay comes from pensions, rents and shares.
    const much = taxOf(LAW, 1_500_000, 100_000);
    expect(much.collected?.income).toBe(1);
    expect(much.total).toBeLessThan(1_600_000);
    expect(paidByAll(much)).toBeCloseTo(much.total, 4);
  });

  it('keeps to tax_elasticity where nobody has read the steps', () => {
    const tax = taxOf({}, 100_000, 100_000);
    expect(tax.collected).toBeUndefined();
    expect(paidByAll(tax)).toBeCloseTo(200_000, 4);
    const [own] = INCOME;
    const half = tax.owed(0, own! / 2) / tax.owed(0, own!);
    expect(half).toBeCloseTo((0.5 ** 1.5 + 0.5) / 2, 9);
  });

  it('finds the pay that leaves a person just what they need', () => {
    const tax = taxOf(LAW, 1_500_000, 100_000);
    for (const pay of [5_000, 20_000, 60_000, 400_000]) {
      const taken = takenOf(tax, pay - tax.ofOne!(pay))!;
      expect(taken).toBeCloseTo(tax.ofOne!(pay) / pay, 9);
    }
    // Low pay is taxed less than pay on average, so who needs little needs less pay than the average tax says.
    expect(takenOf(tax, 5_000)!).toBeLessThan(
      tax.total / sumOf(INCOME.map((own, g) => own * JOBS[g]!)),
    );
    expect(takenOf(taxOf({}, 100_000, 100_000), 5_000)).toBeUndefined();
  });

  describe('a levy on the tax itself, as in India', () => {
    // Salaries over ₹1,000,000, before the 4% on top. Relief takes a whole rupee of each one above 1.275 until 1.345588.
    const RELIEF: readonly Step[] = [
      { from: 0, rate: 0 },
      { from: 1.275, rate: 1 },
      { from: 1.275 + 0.06 / 0.85, rate: 0.15 },
      { from: 1.675, rate: 0.2 },
    ];
    const NONE: readonly Step[] = [{ from: 0, rate: 0 }];
    const law = facts({
      income_tax: RELIEF,
      worker_contribution: NONE,
      company_contribution: NONE,
    });
    const indian = (spread: number, levyOnTax?: number) =>
      payTaxOf({
        country: exampleCountry('IND', {
          ...law,
          [factKey('pay_spread_within')]: spread,
          tax_average_pay: 1_000_000,
        }),
        taxonomy: TAXONOMY,
        jobs: JOBS,
        income: INCOME.map(one => one * 30),
        brings: { income: 1e12, social: 0 },
        onIncome: 1.5,
        ...(levyOnTax !== undefined && { levyOnTax }),
      });

    it('bills ₹10,400 at ₹1,285,000 and 1.04 for each rupee of the relief', () => {
      const { ofOne } = indian(0, 0.04);
      expect(ofOne!(1_275_000)).toBeCloseTo(0, 5);
      expect(ofOne!(1_285_000)).toBeCloseTo(10_400, 5);
      expect(ofOne!(1_345_000)).toBeCloseTo(72_800, 5);
      expect(ofOne!(1_346_000)).toBeCloseTo(73_476, 5);
      expect(ofOne!(1_375_000)).toBeCloseTo(78_000, 5);
    });

    it('asks of a group what its people owe one by one', () => {
      const spread = 0.4;
      const tax = indian(spread, 0.04);
      const people = drawn(200_000);
      for (const pay of [900_000, 1_300_000, 2_000_000]) {
        const each = people.map(z => tax.ofOne!(pay * Math.exp(spread * z - spread ** 2 / 2)));
        const group = 1.04 * 1_000_000 * bySteps(RELIEF, pay / 1_000_000, spread);
        expect(group / (sumOf(each) / each.length)).toBeCloseTo(1, 1.5);
      }
      const paid = sumOf(GROUP_IDS.map((_, g) => JOBS[g]! * tax.owed(g, 30 * INCOME[g]!)));
      expect(paid / tax.total).toBeCloseTo(1, 9);
      expect(tax.total / indian(spread).total).toBeCloseTo(1.04, 9);
    });

    it('changes nothing where there is none, and refuses one that makes no sense', () => {
      const [without, zero] = [indian(0.4), indian(0.4, 0)];
      expect(zero.total).toBe(without.total);
      for (const bad of [-0.01, 1.01, NaN, Infinity]) {
        expect(() => indian(0.4, bad)).toThrow('levy');
      }
    });

    it('finds the lowest of the pays that leave the same', () => {
      const tax = indian(0, 0.04);
      // ₹1,275,000 untaxed leaves as much as any pay in the relief, and more than all of them.
      for (const kept of [1_274_000, 1_272_500, 1_275_000]) {
        expect(takenOf(tax, kept)!).toBeCloseTo(0, 9);
      }
      const above = 1_400_000;
      const kept = above - tax.ofOne!(above);
      expect(kept).toBeGreaterThan(1_275_000);
      expect(takenOf(tax, kept)!).toBeCloseTo(tax.ofOne!(above) / above, 9);
    });
  });

  it('is nothing without pay', () => {
    for (const tax of [taxOf(LAW, 1e5, 1e5), taxOf({}, 1e5, 1e5)]) {
      expect(tax.owed(0, 0)).toBe(0);
    }
  });
});
