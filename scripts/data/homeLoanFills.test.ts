import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { IRISH_LOANS_TO_LET, IRISH_RELEASES, SLOVENIAN_RATIOS } from '../../model/loanReleases';
import { IN_THE_MODEL } from '../../model/loanRatios';
import { tablesOfModel } from '../../model/rows';
import { averageOf, DONORS_NEEDED } from '../../src/engine/model/loanEvidence';
import { donors, median } from './lib/fill.mjs';

const { facts } = tablesOfModel();
const rowsOf = (indicator: string) =>
  facts.filter(({ cells }) => cells.indicator === indicator).map(({ cells }) => cells);
const filledIn = (indicator: string) =>
  rowsOf(indicator).filter(({ method_id }) => method_id === 'm_home_lending_median');
const knownIn = (indicator: string) =>
  new Map(
    rowsOf(indicator)
      .filter(({ method_id }) => method_id !== 'm_home_lending_median')
      .map(({ iso3, value }) => [iso3!, Number(value)]),
  );
const countries = JSON.parse(
  readFileSync(join(import.meta.dirname, '../../public/data/countries.json'), 'utf8'),
) as readonly { iso3: string; region: string; incomeLevel: string }[];
const meta = new Map(
  countries.map(({ iso3, region, incomeLevel }) => [iso3, { region, income: incomeLevel }]),
);
/** As scripts/data/economy_home_lending.mjs fills gaps. */
const fill = (known: Map<string, number>, wanted: readonly string[]) =>
  known.size < DONORS_NEEDED
    ? []
    : wanted.map(iso3 => {
        const { d } = donors(iso3, known, meta) as { d: readonly { c: string; v: number }[] };
        return { iso3, from: d.map(({ c }) => c).sort(), value: median(d.map(({ v }) => v))! };
      });
const YEARS = 'home_loan_years';
const known = knownIn(YEARS);
const wanted = filledIn(YEARS).map(({ iso3 }) => iso3!);

describe('the years of a home loan where nobody publishes them', () => {
  it('are 24.16 for 19 places, from eight of the region, and 25 for four, from all ten', () => {
    const made = fill(known, wanted);
    const near = ['ESP', 'FIN', 'FRA', 'IRL', 'ITA', 'LVA', 'PRT', 'SVN'];
    const region = made.filter(({ from }) => from.length === 8);
    expect(region).toHaveLength(19);
    for (const { from, value } of region) {
      expect(from).toEqual(near);
      expect(value).toBeCloseTo((23 + 1 / 3 + 25) / 2, 2);
    }
    const others = made.filter(({ from }) => from.length === 10);
    expect(others.map(({ iso3, value }) => [iso3, value]).sort()).toEqual([
      ['AUS', 25],
      ['CAN', 25],
      ['KOR', 25],
      ['MEX', 25],
    ]);
    const stored = new Map(filledIn(YEARS).map(({ iso3, value }) => [iso3, Number(value)]));
    expect([...stored.values()].filter(value => value === 24.16)).toHaveLength(19);
    for (const { iso3, value } of made) {
      expect(Math.abs(value - stored.get(iso3)!), iso3).toBeLessThan(0.01);
    }
  });
  it('rest on nine published numbers and the estimate for Japan: without it all 23 stay empty', () => {
    expect(known.size).toBe(DONORS_NEEDED);
    const japan = rowsOf(YEARS).find(({ iso3 }) => iso3 === 'JPN')!;
    expect([japan.quality, japan.method_id]).toEqual(['estimated', 'm_home_loan_middle']);
    const published = new Map([...known].filter(([iso3]) => iso3 !== 'JPN'));
    expect(published.size).toBe(9);
    for (const iso3 of published.keys()) {
      expect(rowsOf(YEARS).find(one => one.iso3 === iso3)!.quality, iso3).toBe('measured');
    }
    expect(wanted).toHaveLength(23);
    expect(fill(published, wanted)).toEqual([]);
    for (const { iso3, note } of filledIn(YEARS)) {
      expect(note, iso3).toContain('nine published ones and an estimate of ours for Japan');
    }
  });
});

describe('homes sold in a year', () => {
  it('is 2.558% in 20 places, the middle of 14, of 2025 sales over the homes of 2021', () => {
    const SOLD = 'homes_sold_share';
    const sold = knownIn(SOLD);
    expect(sold.size).toBe(14);
    const gaps = filledIn(SOLD);
    expect(gaps).toHaveLength(20);
    for (const { value, note, iso3 } of gaps) {
      expect(Number(value), iso3).toBe(0.02558);
      expect(note, iso3).toContain('Homes sold in 2025, over homes counted in 2021');
    }
    expect(median([...sold.values()])).toBeCloseTo(0.02558, 4);
    for (const { locator, iso3 } of rowsOf(SOLD).filter(one => sold.has(one.iso3!))) {
      expect(locator, iso3).toMatch(/number, 2025 \(\d+\), over .* 2021 \(\d+\)/);
    }
  });
});

describe('two Irish releases of the same year', () => {
  const meanOf = (id: string, which: 'loanToValue' | 'years'): number => {
    const { first, again } = IRISH_RELEASES.find(one => one.id === id)!;
    return averageOf(
      [first, again].map(group => ({ loans: group.loans.value, value: group[which].value })),
    );
  };
  it('give 75.58058% and 28.20323 years, or 75.61084% and 28.12924', () => {
    expect(meanOf('tables', 'loanToValue')).toBeCloseTo(0.7558058, 7);
    expect(meanOf('tables', 'years')).toBeCloseTo(28.20323, 5);
    expect(meanOf('workbook', 'loanToValue')).toBeCloseTo(0.7561084, 7);
    expect(meanOf('workbook', 'years')).toBeCloseTo(28.12924, 5);
  });
  it('count the same loans, without the 871 to let', () => {
    for (const { first, again } of IRISH_RELEASES) {
      expect([first.loans.value, again.loans.value]).toEqual([30472, 13026]);
      expect(first.loans.value + again.loans.value + IRISH_LOANS_TO_LET.value).toBe(44369);
    }
  });
  it('the model takes both means from one of them, the open tables', () => {
    expect(IRISH_RELEASES.filter(({ inTheModel }) => inTheModel).map(({ id }) => id)).toEqual(['tables']);
    expect(knownIn(YEARS).get('IRL')).toBeCloseTo(meanOf('tables', 'years'), 2);
    expect(knownIn('home_loan_to_price').get('IRL')).toBeCloseTo(meanOf('tables', 'loanToValue'), 4);
  });
  it('fill the same years in others, and would move the middle of the seven ratios by 0.03 points', () => {
    const other = new Map(known).set('IRL', meanOf('workbook', 'years'));
    expect(fill(other, wanted)).toEqual(fill(known, wanted));
    const ratios = IN_THE_MODEL.map(({ iso3, value }) => ({ iso3, value: value.value }));
    expect(median(ratios.map(({ value }) => value))).toBe(0.7558);
    const switched = ratios.map(({ iso3, value }) =>
      iso3 === 'IRL' ? meanOf('workbook', 'loanToValue') : value,
    );
    expect(median(switched)).toBeCloseTo(0.7561084, 7);
  });
});

describe('Slovenia by quarter', () => {
  it('goes 67%, 65%, 63% for homes to live in, and the model has the last quarter as it is', () => {
    expect(SLOVENIAN_RATIOS.map(({ quarter, toLiveIn }) => [quarter, toLiveIn.value])).toEqual([
      ['2024Q4', 0.67],
      ['2025Q2', 0.65],
      ['2026Q2', 0.63],
    ]);
    const stored = rowsOf('home_loan_to_price').find(({ iso3 }) => iso3 === 'SVN')!;
    expect([Number(stored.value), stored.year]).toEqual([0.63, '2026']);
    expect(stored.note).toContain('April to June 2026 alone');
    // Neither an average over the quarters nor a mix with second homes.
    const last = SLOVENIAN_RATIOS.at(-1)!;
    expect(Number(stored.value)).toBe(last.toLiveIn.value);
    expect(last.secondHomes.value).toBe(0.54);
  });
  it('keeps the years of a loan at the older date, for all housing loans', () => {
    const years = rowsOf(YEARS).find(({ iso3 }) => iso3 === 'SVN')!;
    expect([Number(years.value), years.year]).toEqual([18, '2024']);
    expect(years.note).toContain('for all housing loans');
  });
  it('Portugal’s ratio is of the year and its years of a loan of December', () => {
    const note = (indicator: string) => rowsOf(indicator).find(({ iso3 }) => iso3 === 'PRT')!.note;
    expect(note('home_loan_to_price')).toContain('All of 2024, homes to live in');
    expect(note(YEARS)).toContain('December 2024');
  });
});
