import { describe, expect, it } from 'vitest';
import {
  billOn,
  dueAfter,
  homeOf,
  type AssessmentRound,
  type DatedHome,
} from '../../src/engine/model/homeAssessment';
import { tablesOfModel } from '../rows';
import { ASSESSMENTS, assessmentOf } from './index';
import { US_A } from './usA';
import { US_B } from './usB';
import { northCarolinaDue, sharesOfStates } from './usRules';

const CODES =
  'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(
    ' ',
  );
const states = (list: typeof US_A) => list.filter(({ level }) => level === 'state');
const baseOn = (home: DatedHome, day: string): number => {
  const bill = billOn(home, day, () => undefined);
  if (bill.unknown) {
    throw new Error(bill.unknown.join());
  }
  return bill.base;
};
const prior = { base: 1000, rate: 0.01 };
const value = (id: string, firstBill: string, to: number, corrects?: string): AssessmentRound => ({
  id,
  status: 'in force',
  firstBill,
  sets: { by: 'value', value: to },
  ...(corrects !== undefined && { corrects }),
});

describe('assessments in the United States', () => {
  it('has 50 states and the District of Columbia, each once: 27 and 24', () => {
    expect([states(US_A).length, states(US_B).length]).toEqual([27, 24]);
    const ids = states([...US_A, ...US_B]).map(({ id }) => id);
    expect(ids).toEqual(CODES.map(code => `USA-${code}`));
  });
  it('gives the year of a town or county to nobody else', () => {
    const dated = states([...US_A, ...US_B]).filter(({ rounds }) => rounds.length > 0);
    // South Dakota has one calendar for all.
    expect(dated.map(({ id }) => id)).toEqual(['USA-SD']);
    for (const { id, level, only, unknown } of ASSESSMENTS.filter(one => one.iso3 === 'USA')) {
      if (level === 'state' && only !== undefined) {
        expect(only.trim(), id).not.toBe('');
      }
      expect(
        (unknown ?? []).every(text => text.trim() !== ''),
        id,
      ).toBe(true);
    }
    const towns = ASSESSMENTS.filter(one => one.iso3 === 'USA' && one.level === 'locality');
    for (const { id } of towns) {
      expect(
        ASSESSMENTS.some(one => id.startsWith(`${one.id}-`)),
        id,
      ).toBe(true);
    }
  });
  it('keeps visits apart from values: a visit sets no date and no bill', () => {
    const visited = ASSESSMENTS.filter(({ every }) => every?.visit !== undefined);
    expect(visited.length).toBeGreaterThan(8);
    expect(visited.every(({ rounds }) => rounds.length === 0)).toBe(true);
  });
  it('a yearly look in Juneau leaves the base as it was', () => {
    const { rounds } = assessmentOf('USA-AK-juneau');
    expect(rounds[0]).toMatchObject({ assessed: '2026-01-01', sets: { by: 'nothing' } });
    expect(billOn({ prior, rounds }, '2026-06', () => undefined).unknown).toBeDefined();
    const billed = rounds.map(round => ({ ...round, firstBill: '2026-07' }));
    expect(baseOn({ prior, rounds: billed }, '2026-08')).toBe(1000);
  });
  it('California lowers a value for a time and then goes back to the old path', () => {
    const lower = value('lower', '2027', 900);
    const back: AssessmentRound = {
      id: 'back',
      status: 'in force',
      firstBill: '2029',
      corrects: 'lower',
      sets: { by: 'index', factor: 1.02 ** 2 },
    };
    const home = { prior, rounds: [lower, back] };
    expect(['2026', '2027', '2028'].map(day => baseOn(home, day))).toEqual([1000, 900, 900]);
    expect(baseOn(home, '2029')).toBeCloseTo(1040.4, 9);
  });
  it('Connecticut has a date by town, and a schedule is no proof that it was kept', () => {
    const towns = ['bridgeport', 'hartford'].map(id => assessmentOf(`USA-CT-${id}`).rounds[0]!);
    expect(towns.map(({ assessed }) => assessed)).toEqual(['2025-10-01', '2026-10-01']);
    expect(towns.every(({ status, firstBill }) => status === 'planned' && !firstBill)).toBe(true);
  });
  it('Delaware counts five years from the certificate, and without one there is no day', () => {
    const years = assessmentOf('USA-DE').every!.revaluation!;
    expect(dueAfter('2025-02-14', years)).toBe('2030-02-14');
    expect(dueAfter(undefined, years)).toBeUndefined();
  });
  it('Maryland phases a rise in over three years and takes a fall at once', () => {
    const phases = [1 / 3, 2 / 3, 1];
    const rise = { prior, phases, rounds: [value('new', '2027-07', 1300)] };
    const days = ['2027-07', '2028-07', '2029-07'];
    expect(days.map(day => Math.round(baseOn(rise, day)))).toEqual([1100, 1200, 1300]);
    const fall = { prior, phases, rounds: [value('new', '2027-07', 700)] };
    expect(days.map(day => baseOn(fall, day))).toEqual([700, 700, 700]);
  });
  it('New Orleans bills prices of a year before the round', () => {
    const { rounds } = assessmentOf('USA-LA-orleans');
    expect(rounds.map(({ priceDay, firstBill }) => [priceDay, firstBill])).toEqual([
      ['2019-01-01', '2020'],
      ['2023-01-01', '2024'],
    ]);
    const home = homeOf({ rounds }, prior, { '2020': 1100, '2024': 1400 });
    expect(['2023', '2024'].map(day => baseOn(home, day))).toEqual([1100, 1400]);
  });
  it('North Carolina: 75,000 people count, and 0.85 and 1.15 are still inside', () => {
    const county = (people: number, ratio: number) =>
      northCarolinaDue({ people, last: '2022', told: { ratio, in: '2025' } });
    expect(county(75_000, 0.849)).toBe('2028-01-01');
    expect(county(75_000, 1.151)).toBe('2028-01-01');
    expect(county(74_999, 0.849)).toBe('2030-01-01');
    expect([0.85, 1, 1.15].map(ratio => county(75_000, ratio))).toEqual(
      Array.from({ length: 3 }, () => '2030-01-01'),
    );
    // Told late, the eighth year comes first.
    expect(
      northCarolinaDue({ people: 80_000, last: '2022', told: { ratio: 0.5, in: '2029' } }),
    ).toBe('2030-01-01');
    expect(northCarolinaDue({ people: 80_000, last: '2022' })).toBe('2030-01-01');
  });
  it('keeps approvals and delays out of the usual cycle', () => {
    const optional = ['NM', 'NC', 'SC', 'TN', 'VT'].map(code => assessmentOf(`USA-${code}`));
    expect(optional.every(({ options }) => options!.length > 0)).toBe(true);
    expect(assessmentOf('USA-TN-nashville').rounds.map(({ id }) => id)).toEqual(['2025']);
    expect(assessmentOf('USA-VA').every).toBeUndefined();
    const virginia = ['cities', 'counties', 'fairfax'].map(
      id => assessmentOf(`USA-VA-${id}`).every,
    );
    expect(virginia).toEqual([
      { revaluation: '2 years' },
      { revaluation: '4 years' },
      { value: '1 year' },
    ]);
    expect(assessmentOf('USA-VT').changes!.map(({ from }) => from)).toEqual(['2025-01', '2031']);
  });
  it('makes no average of the states, and the national receipts stay those of the BEA', () => {
    expect(() => sharesOfStates({ 'USA-CA': 1 }, 'A table')).toThrow('USA-AL');
    const equal = Object.fromEntries(CODES.map(code => [`USA-${code}`, 1 / 51]));
    expect(() => sharesOfStates(equal, 'A table')).toThrow('no evidence');
    const some = { ...equal, 'USA-CA': 2 / 51, 'USA-WY': 0 };
    expect(sharesOfStates(some, 'Made up for this test')).toHaveLength(51);
    expect(() => sharesOfStates(some, '')).toThrow();
    expect(() => sharesOfStates({ ...some, 'USA-CA': 1 }, 'A table')).toThrow('add up');
    const national = tablesOfModel().facts.filter(
      ({ cells }) => cells.iso3 === 'USA' && cells.indicator?.startsWith('home_tax_'),
    );
    expect(national.length).toBeGreaterThan(0);
    expect(national.every(({ cells }) => cells.source_id === 'bea_housing_sector')).toBe(true);
  });
});
