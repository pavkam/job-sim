/** Worked examples for the dated records. All amounts are made up, apart from those that say where they stand. */
import { describe, expect, it } from 'vitest';
import {
  billOn,
  firstDay,
  homeOf,
  type Bill,
  type DatedHome,
  type PriceOn,
} from '../../src/engine/model/homeAssessment';
import { ASSESSMENTS, assessmentOf } from './index';
import { FEDERAL, OWN_METHOD } from './germany';

const still: PriceOn = () => 100;
/** Homes fall by a tenth in 2027, land stands still. */
const fall: PriceOn = (day, of) => (of === 'home' && day >= '2027' ? 90 : 100);
const on = (home: DatedHome, day: string, prices: PriceOn = still): Bill => {
  const bill = billOn(home, day, prices);
  if (bill.unknown) {
    throw new Error(bill.unknown.join());
  }
  return bill;
};
const years = (from: number, to: number): string[] =>
  Array.from({ length: to - from + 1 }, (_, k) => String(from + k));
const old = { base: 800, rate: 0.01 };

describe('every dated record', () => {
  it('has a name of its own, a source with a place in it, and dates of the calendar', () => {
    expect(new Set(ASSESSMENTS.map(({ id }) => id)).size).toBe(ASSESSMENTS.length);
    for (const { id, sources, rounds, population, base, next } of ASSESSMENTS) {
      expect(sources.length, id).toBeGreaterThan(0);
      for (const { url, at, read } of sources) {
        expect(url, id).toMatch(/^https:\/\//);
        expect(at.trim(), id).not.toBe('');
        expect(firstDay(read), id).toBe(read);
      }
      expect(
        [population, base].every(text => text !== ''),
        id,
      ).toBe(true);
      const days = rounds.flatMap(r => [
        r.assessed,
        r.notified,
        r.firstBill,
        r.priceDay,
        r.expected,
      ]);
      for (const day of [...days, next?.may, next?.must]) {
        expect(day === undefined || firstDay(day) >= '1980', id).toBe(true);
      }
    }
  });
  it('calls nothing certain that was still to come when it was read', () => {
    for (const { id, rounds, sources } of ASSESSMENTS) {
      for (const { status, firstBill } of rounds) {
        if (status === 'in force') {
          expect(firstDay(firstBill!) <= sources[0]!.read, id).toBe(true);
        }
      }
    }
  });
});

describe('Germany', () => {
  const german = (id: string) => homeOf(assessmentOf(id), old, { '2022': 1000 });
  it('has all 16 states: eleven by the federal valuation, five by their own', () => {
    expect([FEDERAL.length, OWN_METHOD.length]).toEqual([11, 5]);
    expect(FEDERAL.every(({ every }) => every?.revaluation === '7 years')).toBe(true);
    const own = FEDERAL.filter(({ rate }) => rate!.startsWith('Multiplier of the state'));
    expect(own.map(({ id }) => id.slice(4)).sort()).toEqual(['BE', 'HB', 'SL', 'SN', 'TH']);
    expect(new Set(FEDERAL.map(({ rounds }) => JSON.stringify(rounds))).size).toBe(1);
  });
  it('first bills the values of 2022 in 2025', () => {
    for (const { id } of [...FEDERAL, ...OWN_METHOD]) {
      expect(on(german(id), '2024-12-31').amount, id).toBe(8);
      expect(on(german(id), '2025').amount, id).toBe(10);
    }
  });
  it('a fall of home prices changes no bill, and only dated rounds are waited for', () => {
    const waits = Object.fromEntries(
      [...FEDERAL, ...OWN_METHOD].map(({ id }) => {
        for (const year of years(2025, 2040)) {
          expect(on(german(id), year, fall).amount, `${id} ${year}`).toBe(10);
        }
        return [id, on(german(id), '2040', fall).planned];
      }),
    );
    expect(waits).toMatchObject({ 'DEU-BW': ['2029'], 'DEU-HE': ['2036'] });
    expect([waits['DEU-BY'], waits['DEU-HH'], waits['DEU-NI']]).toEqual([[], [], []]);
    expect(FEDERAL.every(({ id }) => waits[id]!.join() === '2029')).toBe(true);
    expect(on(german('DEU-HE'), '2035').planned).toEqual([]);
  });
  it('nobody knows the first bill after 2029: the three years of the start are no rule', () => {
    const home: DatedHome = { ...german('DEU-BE'), withPlanned: true };
    expect(on(home, '2028').amount).toBe(10);
    expect(billOn(home, '2032', still).unknown).toEqual(['first bill of 2029']);
  });
  it('in Baden-Württemberg only the land counts, if the next bill came in 2031', () => {
    const { rounds, ...rest } = german('DEU-BW');
    const dated = rounds.map(r => (r.id === '2029' ? { ...r, firstBill: '2031' } : r));
    const home: DatedHome = { ...rest, rounds: dated, withPlanned: true };
    expect(on(home, '2031', fall).amount).toBe(10);
    const landFalls: PriceOn = (day, of) => (of === 'land' && day >= '2027' ? 80 : 100);
    expect(on(home, '2031', landFalls).amount).toBeCloseTo(8, 12);
  });
  it('a new factor in Lower Saxony, or a new rate of a town, is a change of its own', () => {
    const { rounds, ...rest } = german('DEU-NI');
    const factor = {
      id: 'factor',
      status: 'planned',
      firstBill: '2030',
      sets: { by: 'index', factor: 1.02 },
    } as const;
    const home: DatedHome = { ...rest, rounds: [...rounds, factor], withPlanned: true };
    expect(on(home, '2029').amount).toBe(10);
    expect(on(home, '2030', fall).amount).toBeCloseTo(10.2, 12);
    const rate = { ...factor, id: 'rate', sets: { by: 'nothing' }, rate: 0.012 } as const;
    const dearer = on({ ...home, rounds: [...rounds, rate] }, '2030', fall);
    expect([dearer.base, dearer.amount]).toEqual([1000, 12]);
  });
});

describe('Denmark, Estonia, Ireland and Sweden', () => {
  it('Denmark bills an index of 2022, and a final value replaces the one on the bill', () => {
    const danish = homeOf(assessmentOf('DNK'), old, { '2022': 1000, '2024': 1.04, '2026': 1.03 });
    const bases = ['2023', '2024', '2025', '2026', '2027'].map(year => on(danish, year, fall).base);
    [800, 1000, 1040, 1040, 1071.2].forEach((base, k) => expect(bases[k]).toBeCloseTo(base, 9));
    expect(on(danish, '2027').provisional).toBe(true);
    const final = {
      id: 'final',
      status: 'in force',
      corrects: '2026',
      firstBill: '2027-09',
      sets: { by: 'value', value: 1060 },
    } as const;
    const settled = { ...danish, rounds: [...danish.rounds, final] };
    expect(on(settled, '2027-08').provisional).toBe(true);
    expect(on(settled, '2027-09')).toMatchObject({ base: 1060, round: 'final' });
    expect(on(settled, '2027-09').provisional).toBeUndefined();
  });
  it('Estonia first billed the land of 2022 in 2024, and that of 2026 comes in 2028', () => {
    const land = homeOf(assessmentOf('EST'), old, { '2022': 1000, '2026': 1500 });
    const bases = ['2023', '2024', '2026-11', '2027-12', '2028'].map(day => on(land, day).base);
    expect(bases).toEqual([800, 1000, 1000, 1000, 1500]);
    expect(assessmentOf('EST').rounds[1]).toMatchObject({
      status: 'decided',
      notified: '2026-10-30',
    });
  });
  it('Ireland keeps the value of November 2025 until 2030, through a fall in 2027', () => {
    const irish = homeOf(assessmentOf('IRL'), { ...old, priceDay: '2013' });
    for (const year of years(2026, 2030)) {
      expect(on(irish, year, fall), year).toMatchObject({ base: 800, round: '2025', planned: [] });
    }
    expect(on(irish, '2031', fall).planned).toEqual(['2030']);
    expect(on({ ...irish, withPlanned: true }, '2031', fall).base).toBeCloseTo(720, 9);
  });
  it('Sweden sets 2027 by prices of 2025, and a large house stays at the ceiling', () => {
    // 0.75% and 10,824 kronor for 2027 stand on the page of the tax authority. The prices of the houses are made up.
    const house = (price: number): DatedHome => ({
      ...homeOf(
        assessmentOf('SWE'),
        { base: 0, rate: 0.0075 },
        { '2024': 900_000, '2027': 0.75 * price },
      ),
      withPlanned: true,
      ceiling: 10_824,
    });
    expect(on(house(1_600_000), '2026').amount).toBeCloseTo(6750, 6);
    expect(on(house(1_600_000), '2027', fall).amount).toBeCloseTo(9000, 6);
    expect([3_000_000, 2_700_000].map(price => on(house(price), '2027').amount)).toEqual([
      10_824, 10_824,
    ]);
    const { prior, rounds } = house(1_600_000);
    const asOfNow: DatedHome = { prior, rounds };
    expect(on(asOfNow, '2027').planned).toEqual(['2027']);
    expect(assessmentOf('SWE').rounds[1]).toMatchObject({ priceDay: '2025', assessed: '2027' });
  });
  it('says in which year a bill first changes', () => {
    const firsts = (id: string) => assessmentOf(id).rounds.map(r => r.firstBill?.slice(0, 4));
    expect(firsts('DNK')).toEqual(['2024', '2025', '2027']);
    expect(firsts('EST')).toEqual(['2024', '2028']);
    expect(firsts('IRL')).toEqual(['2022', '2026', '2031']);
    expect(firsts('SWE')).toEqual(['2024', '2027', '2030']);
  });
});

describe('Greece, Spain and Italy: a lower market price leaves the bill as it is', () => {
  it('Greece bills the zone prices of 2022, and a plan for 2027 is no new price', () => {
    const greek = homeOf(assessmentOf('GRC'), old, { '2022': 1000 });
    expect(on(greek, '2026', fall)).toMatchObject({ amount: 10, planned: [] });
    expect(on(greek, '2028', fall)).toMatchObject({ amount: 10, planned: ['automatic'] });
    expect(billOn({ ...greek, withPlanned: true }, '2028', fall).unknown).toEqual([
      'first bill of automatic',
    ]);
  });
  it('Barcelona bills its schedule from 2018, and a rise that qualifies counts little by little', () => {
    const record = assessmentOf('ESP-barcelona');
    expect(record.rounds[0]).toMatchObject({ notified: '2017-07', firstBill: '2018-01-01' });
    expect(record.next).toEqual({ may: '2023-01-01', must: '2028-01-01' });
    const home = homeOf(record, old, { '2018': 1800 });
    expect(on(home, '2017-12-31').base).toBe(800);
    expect(on(home, '2018').base).toBe(1800);
    const phases = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
    const reduced = years(2018, 2028).map(year => on({ ...home, phases }, year, fall).base);
    [900, 1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1800].forEach((base, k) =>
      expect(reduced[k]).toBeCloseTo(base, 9),
    );
    // Neither mark is a new valuation.
    for (const year of ['2023', '2028']) {
      expect(on(home, year, fall)).toMatchObject({ round: '2018', planned: [] });
    }
  });
  it('Italy keeps its tariffs of 1992 on prices of 1988 and 1989, and works can change one home', () => {
    const record = assessmentOf('ITA');
    expect(record.rounds[0]).toMatchObject({ priceDay: '1988', firstBill: '1992-01-01' });
    // 5% on top and 160 stand in the guide of Bologna for 2026. The income of 1,000 and the rate of 1% are made up.
    const home = homeOf(record, { base: 0, rate: 1.05 * 160 * 0.01 }, { tariffs: 1000 });
    expect(on(home, '2026', fall).amount).toBeCloseTo(1680, 9);
    expect(on(home, '2040', fall).amount).toBeCloseTo(1680, 9);
    const works = {
      id: 'works',
      status: 'in force',
      firstBill: '2027-05',
      sets: { by: 'value', value: 1200 },
    } as const;
    const changed = { ...home, rounds: [...home.rounds, works] };
    expect(on(changed, '2027-04').amount).toBeCloseTo(1680, 9);
    expect(on(changed, '2027-05').amount).toBeCloseTo(2016, 9);
  });
});
