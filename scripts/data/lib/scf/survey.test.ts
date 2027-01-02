import { describe, expect, it } from 'vitest';
import {
  employees,
  familiesIn,
  type Family,
  OF_CLASS,
  ownersByTenth,
  ownersOfAll,
  roughly,
} from './survey.ts';
import file from './us.json' with { type: 'json' };
import { usa } from '../../../../model/countries/usa.ts';

const family = (
  id: number,
  usualIncome: number,
  shares: boolean,
  rest: Partial<Family> = {},
): Family => ({
  id,
  weight: 1,
  age: 40,
  work: 1,
  kind: 1,
  usualIncome,
  wages: 1200,
  liquid: 100,
  shares,
  homeLoan: false,
  ...rest,
});
const mean = (list: readonly number[]): number =>
  list.reduce((sum, one) => sum + one, 0) / list.length;
const { 2022: before, 2025: now } = file.years;

describe('the US survey of family finances', () => {
  it('reads one family a row and refuses a file without a column', () => {
    const csv =
      'YY1,WGT,AGE,OCCAT1,OCCAT2,NORMINC,WAGEINC,LIQ,HEQUITY,HNH_MORT\n7,2.5,30,1,3,900,1200,50,1,0\n';
    expect(familiesIn(csv)).toEqual([
      family(7, 900, true, { weight: 2.5, age: 30, kind: 3, liquid: 50 }),
    ]);
    expect(() => familiesIn(csv.replace('NORMINC', 'INCOME'))).toThrow('NORMINC');
  });

  it('shares out families of one income at a cut, whatever their order', () => {
    const tied = Array.from({ length: 10 }, (_, k) => family(k, 500, k < 4));
    expect(ownersByTenth(tied).map(one => Number(one.toFixed(9)))).toEqual(new Array(10).fill(0.4));
    expect(ownersByTenth(tied.toReversed())).toEqual(ownersByTenth(tied));
    expect(ownersByTenth(tied, 'by middle')).toEqual([1, 1, 1, 1, 0, 0, 0, 0, 0, 0]);
  });

  it('counts only employees of 25 to 64 in a class, and only wages above nothing in months', () => {
    const all = [
      family(1, 1, true),
      family(2, 1, false, { age: 65 }),
      family(3, 1, false, { work: 2 }),
      family(4, 1, false, { wages: 0 }),
    ];
    expect(employees(all, 1).map(({ id }) => id)).toEqual([1, 4]);
    expect(OF_CLASS.liquid_savings_months(employees(all, 1))).toBe(1);
    expect(OF_CLASS.equity_holding_share(employees(all, 1))).toBe(0.5);
  });

  it('draws whole families and gives the same rough range each time', () => {
    const all = Array.from({ length: 50 }, (_, k) => family(k, k, k % 2 === 0));
    const draw = () => roughly(all, one => [ownersOfAll(one)]);
    const [ends] = draw();
    expect(ends!.low).toBeGreaterThan(0.3);
    expect(ends!.high).toBeLessThan(0.7);
    expect(draw()).toEqual([ends]);
  });

  it('has every figure of 2022 as it stood in the model, with the old rule', () => {
    expect([before.families, before.rows]).toEqual([4595, 22_975]);
    expect(before.tenths['by middle']).toEqual([
      0.10237, 0.2323, 0.33853, 0.48921, 0.54316, 0.65891, 0.73902, 0.83769, 0.9084, 0.94919,
    ]);
    expect(before.classes.map(one => Object.values(one))).toEqual([
      [1.731, 0.815, 0.616],
      [0.895, 0.598, 0.434],
      [0.617, 0.523, 0.45],
    ]);
  });

  it('agrees with what the Federal Reserve published for 2025', () => {
    const tenths = now.tenths['ties shared'];
    expect([now.families, now.rows]).toEqual([4360, 21_800]);
    expect(now.owners).toBeCloseTo(0.5618, 4);
    expect(
      [mean(tenths.slice(0, 5)), mean(tenths.slice(5, 9)), tenths[9]!].map(one =>
        Math.round(100 * one),
      ),
    ).toEqual([31, 77, 97]);
  });

  it('moves no tenth by more than 1.1 points through the order of the file, and the new rule by none', () => {
    const [one, other] = [now.tenths['by middle'], now.tenths['by middle, file turned round']];
    const apart = Math.max(...one.map((share, k) => Math.abs(share - other[k]!)));
    expect(100 * apart).toBeCloseTo(1.08, 2);
    expect(100 * (now.tenths['ties shared'][2]! - one[2]!)).toBeCloseTo(-0.53, 2);
  });
});

describe('the US records', () => {
  const text = JSON.stringify(usa);
  it('no longer mix two surveys in shares, savings and home loans', () => {
    expect(text).not.toContain('SCFP2022.csv');
    expect(text).toContain('SCFP2025.csv');
  });
});
