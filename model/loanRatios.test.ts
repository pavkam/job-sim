import { describe, expect, it } from 'vitest';
import { buyersPay } from '../src/engine/model/homeMoney';
import { DONORS_NEEDED, donorsOf, type LoanRatioSeen } from '../src/engine/model/loanEvidence';
import { IN_THE_MODEL, ONLY_COMPARED, type LoanRatioRecord } from './loanRatios';
import { tablesOfModel } from './rows';

const plain = (one: LoanRatioRecord): LoanRatioSeen => ({ ...one, value: one.value.value });
const inModel = IN_THE_MODEL.map(one => plain(one));
const others = ONLY_COMPARED.map(one => plain(one));
const all = [...inModel, ...others];
const of = (id: string) => all.find(one => one.id === id)!;
const facts = tablesOfModel().facts.filter(({ cells }) => cells.indicator === 'home_loan_to_price');
const worths = [
  'price',
  'appraisal',
  'lower of price and appraisal',
  'value, not said which',
] as const;

describe('published loans against the worth of homes', () => {
  it('describes each number that the model has, and adds none', () => {
    const stored = new Map(facts.map(({ cells }) => [cells.iso3, Number(cells.value)]));
    expect(inModel.map(({ iso3 }) => iso3).sort()).toEqual([...stored.keys()].sort());
    for (const { iso3, value } of inModel) {
      expect(value, iso3).toBeCloseTo(stored.get(iso3)!, 9);
    }
    expect(others.filter(({ iso3 }) => stored.has(iso3))).toEqual([]);
  });
  it('keeps Spain’s price and appraisal apart: the deposit is 19.6% of one and 30.3% of the other', () => {
    const [price, appraisal] = [of('ESP-price'), of('ESP-appraisal')];
    expect([price.against, appraisal.against]).toEqual(['price', 'appraisal']);
    expect([1 - price.value, 1 - appraisal.value]).toEqual([
      expect.closeTo(0.196, 9),
      expect.closeTo(0.303, 9),
    ]);
    // With dearer interest, buyers who borrow less can go on paying more. So the wrong base would change what an experiment finds.
    const pay = ({ value }: LoanRatioSeen) =>
      buyersPay(
        { cash: 0.2, deposit: 1 - value, rate: 0.03, years: 25 },
        { atWork: 1, pay: 1, savings: 1, rate: 0.05, forced: 0 },
      );
    expect(pay(appraisal) - pay(price)).toBeGreaterThan(0.01);
  });
  it('keeps the 66% of Norway and that of Hungary apart, and the British medians from the averages', () => {
    const [norway, hungary] = [of('NOR-2026'), of('HUN-2026Q2')];
    expect(norway.value).toBe(hungary.value);
    expect(norway.against).not.toBe(hungary.against);
    expect(norway.counts).not.toBe(hungary.counts);
    expect(
      others.filter(({ tells }) => tells === 'median').map(({ id, value }) => [id, value]),
    ).toEqual([
      ['GBR-all', 0.803],
      ['GBR-first', 0.856],
    ]);
  });
});

describe('ten countries to fill from', () => {
  it('would be reached by counting whatever is called an average, and isn’t with numbers of one kind', () => {
    const averages = new Set(
      all.filter(({ tells }) => tells === 'average').map(({ iso3 }) => iso3),
    );
    expect(averages.size).toBe(DONORS_NEEDED);
    expect(donorsOf(all, { against: ['price'] })).toEqual([]);
    for (const worth of worths) {
      expect(donorsOf(all, { against: [worth] }).length, worth).toBeLessThan(DONORS_NEEDED);
    }
  });
  it('isn’t reached by German bands, Greek caps, medians or more groups of the same country', () => {
    const wide = { against: worths };
    const before = donorsOf(inModel, wide);
    const more = (extra: readonly LoanRatioSeen[]) => donorsOf([...inModel, ...extra], wide);
    const odd = others.filter(({ tells }) => tells !== 'average');
    expect(new Set(odd.map(({ iso3 }) => iso3))).toEqual(new Set(['DEU', 'GBR', 'GRC']));
    expect(more(odd)).toEqual(before);
    const groups = ['2023', '2024', '2025Q1'].flatMap(when =>
      (['own homes', 'first buyers', 'next buyers'] as const).map(buyers => ({
        ...of('IRL-2025'),
        buyers,
        when,
      })),
    );
    expect(more(groups)).toEqual(before);
    expect(facts.length).toBeLessThan(DONORS_NEEDED);
    expect(facts.every(({ cells }) => cells.quality === 'measured')).toBe(true);
  });
});
