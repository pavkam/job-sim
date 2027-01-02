import { describe, expect, it } from 'vitest';
import { parseCsv } from '../../src/engine/csv';
import { findProblems, oldIn, outlivedAt, uncheckedIn } from './check';
import { type Data, type Row } from './data';

const rows = (...cells: Record<string, string>[]): Row[] =>
  cells.map((one, k) => ({ at: `test, record ${k + 1}`, cells: one }));
const GROUPS = [
  'farming',
  'factory',
  'trades',
  'services',
  'care',
  'office',
  'knowledge',
  'executive',
];
const fact = {
  iso3: 'ABC',
  indicator: 'gdp',
  category: '',
  value: '5',
  unit: 'usd_per_year',
  year: '2025',
  source_id: 's',
  locator: 'table 1',
  quality: 'measured',
  method_id: '',
  note: '',
};
const source = {
  source_id: 's',
  title: 'T',
  publisher: 'P',
  url: 'https://example.org',
  accessed: '2026-12-28',
  licence: 'L',
};

function dataWith(tables: Partial<Data['tables']>): Data {
  return {
    tables: {
      facts: [],
      episodes: [],
      sources: rows(source),
      methods: [],
      formulas: [],
      checks: [],
      episode_checks: [],
      errors: [],
      effects: [],
      ties: [],
      ...tables,
    },
    groups: [],
    occupations: [],
    sectors: [],
    countries: [],
    codes: { group: new Set(GROUPS) },
    problems: [],
  };
}
const problemsOf = (changes: Record<string, string>): string[] =>
  findProblems(dataWith({ facts: rows({ ...fact, ...changes }) }));

describe('the data rules', () => {
  it('refuse a place that would be simulated without all numbers', () => {
    const workforce = { ...fact, indicator: 'workforce', unit: 'people' };
    const problems = findProblems(dataWith({ facts: rows(workforce) }));
    expect(problems).toContain('facts, ABC can be simulated, but has no gdp');
    expect(problems.join()).not.toContain('sector_inputs');
  });

  it('needs mining receipts for each producer and no second share on the world aggregate', () => {
    const workforce = { ...fact, indicator: 'workforce', unit: 'people' };
    const problems = findProblems(
      dataWith({ facts: rows(workforce, { ...workforce, iso3: 'WLD' }) }),
    );
    expect(problems).toContain('facts, ABC can be simulated, but has no mining_state_share');
    expect(problems).not.toContain('facts, WLD can be simulated, but has no mining_state_share');
    expect(problems).toContain('facts, WLD can be simulated, but has no gdp');
  });

  it('accept a complete record', () => {
    expect(problemsOf({})).toEqual([]);
  });

  it.each([
    ['no source', { source_id: '' }],
    ['no place in the source', { locator: '' }],
    ['an unknown quality', { quality: 'good' }],
    ['a guess without a method', { quality: 'estimated' }],
    ['another unit', { unit: 'usd' }],
    ['an unknown indicator', { indicator: 'gdpp' }],
    ['a category where none belongs', { category: 'farming' }],
    ['a percentage as a share', { indicator: 'unemployment_rate', unit: 'share', value: '5.1' }],
    ['no value', { value: '' }],
  ])('refuse a record with %s', (_, changes) => {
    expect(problemsOf(changes)).toHaveLength(1);
  });

  it('take pay in local money for a real episode, but not for a country of today', () => {
    const pay = { ...fact, indicator: 'average_pay', unit: 'lcu_per_year_nominal' };
    expect(findProblems(dataWith({ episodes: rows(pay) }))).toEqual([]);
    expect(findProblems(dataWith({ facts: rows(pay) }))).toHaveLength(1);
    expect(findProblems(dataWith({ episodes: rows({ ...pay, unit: 'usd' }) }))).toHaveLength(1);
  });

  it('tie the check of a real episode to its own year', () => {
    const check = {
      ...{ iso3: 'ABC', indicator: 'gdp', category: '', year: '2025', check: 'second_source' },
      ...{ second_source_id: 's', result: 'agrees', checked_by: 'someone' },
      checked_on: '2026-12-29',
    };
    const checked = (changes: Record<string, string>) =>
      dataWith({ episodes: rows(fact), episode_checks: rows({ ...check, ...changes }) });
    expect(findProblems(checked({}))).toEqual([]);
    expect(uncheckedIn(checked({})).episodes).toEqual([]);
    expect(findProblems(checked({ year: '2024' }))).toHaveLength(1);
    expect(uncheckedIn(checked({ year: '2024' })).episodes).toHaveLength(1);
    expect(findProblems(checked({ second_source_id: 'nobody' }))).toHaveLength(1);
    // The growth of one year beside the size itself: that can't agree.
    expect(findProblems(checked({ second_value: '0.00114' }))).toHaveLength(1);
    expect(findProblems(checked({ second_value: fact.value }))).toEqual([]);
    const second = { second_value: fact.value, second_year: '2024', compared_value: fact.value };
    expect(findProblems(checked(second))).toEqual([]);
    expect(findProblems(checked({ seen_year: '2023' }))).toHaveLength(1);
    expect(findProblems(checked({ seen_year: '2023', seen_value: '8' }))).toEqual([]);
    expect(findProblems(checked({ seen_year: 'now', seen_value: '8' }))).toHaveLength(1);
    expect(findProblems(checked({ ...second, second_year: 'last' }))).toHaveLength(1);
    expect(findProblems(checked({ ...second, compared_value: 'ours' }))).toHaveLength(1);
  });

  it('a check holds only for the value it was made with', () => {
    const look = { check: 'range', result: 'agrees', second_value: '', difference_pct: '' };
    const at = (cells: Record<string, string>, value: number) =>
      outlivedAt({ at: '', cells: { ...look, ...cells } }, value);
    expect(at({}, 5)).toBeUndefined();
    expect(at({ seen_value: '9' }, 7.5)).toBe(9);
    // Rounded, or back where it was.
    expect(at({ seen_value: '9' }, 9.004)).toBeUndefined();
    const earlier = { at: '', cells: { ...look, seen_value: '9', seen_year: '2025' } };
    expect(outlivedAt(earlier, 9, '2024')).toBe(9);
    expect(outlivedAt(earlier, 9.004, '2025')).toBeUndefined();
    // Worked out again and "0% apart", yet far off: that was said of another number.
    const again = { check: 'recalculated', second_value: '0.129', difference_pct: '0' };
    expect(at(again, 0.1176)).toBe(0.129);
    expect(at(again, 0.1291)).toBeUndefined();
    expect(at({ ...again, difference_pct: '9.7' }, 0.1176)).toBeUndefined();
    // The same of a number read again, also where the source gives it in percent.
    const reread = { ...again, check: 'source_reread' };
    expect(at(reread, 0.1176)).toBe(0.129);
    expect(at({ ...reread, second_value: '12.9' }, 0.129)).toBeUndefined();
    expect(at({ ...reread, second_value: '12.9' }, 0.1176)).toBeCloseTo(0.129, 12);
    // Nobody publishes a second number, whatever ours is.
    expect(at({ result: 'no_second_source', seen_value: '9' }, 7.5)).toBeUndefined();
  });

  it('list engine numbers older than 10 years, and stop at those older than 15 without a note', () => {
    const at = (year: string, note = ''): ReturnType<typeof oldIn> =>
      oldIn(dataWith({ facts: rows({ ...fact, year, note }) }), 2026);
    expect(at('2016')).toEqual({ old: [], problems: [] });
    expect(at('2015').old).toHaveLength(1);
    expect(at('2015').problems).toEqual([]);
    expect(at('2010').problems).toHaveLength(1);
    expect(at('2010', 'The newest survey').problems).toEqual([]);
    expect(
      oldIn(dataWith({ facts: rows({ ...fact, year: '1990', quality: 'estimated' }) }), 2026).old,
    ).toEqual([]);
  });

  it('find a fact that nobody checked', () => {
    expect(uncheckedIn(dataWith({ facts: rows(fact) })).facts).toHaveLength(1);
  });

  it('let two researchers cite one source, but not in two versions', () => {
    const cited = (changes: Record<string, string>): string[] =>
      findProblems(dataWith({ sources: rows(source, { ...source, ...changes }) }));
    expect(cited({ accessed: '2026-12-29' })).toEqual([]);
    expect(cited({ title: 'Another' })).toHaveLength(1);
  });

  it('hold a published error to its number, its interval and its source', () => {
    const error = {
      iso3: 'ABC',
      indicator: 'gdp',
      category: '',
      low: '4',
      high: '7',
      covers: '0.9',
      source_id: 's',
      locator: 'table 2',
    };
    const problemsWith = (changes: Record<string, string>, own: Record<string, string> = {}) =>
      findProblems(
        dataWith({
          facts: rows({ ...fact, ...own }),
          errors: rows({ ...error, ...changes }),
          methods: rows({
            method_id: 'm',
            title: 'Ours',
            explanation: 'So',
            formula: 'a',
            inputs: '',
          }),
        }),
      ).join();
    expect(problemsWith({})).toBe('');
    expect(problemsWith({ low: '6' })).toContain('low and high must stand around the number');
    expect(problemsWith({ high: '' })).toContain('low and high must stand around the number');
    expect(problemsWith({ covers: '0.8' })).toContain('covers must be one of 0.9, 0.95, 0.99');
    expect(problemsWith({ locator: '' })).toContain('needs its source and its place');
    expect(problemsWith({ source_id: 'x' })).toContain('needs its source and its place');
    expect(problemsWith({ iso3: 'DEF' })).toContain("isn't in model/");
    // What a publisher states never stands beside an estimate, nor ours beside a published number.
    const guess = { quality: 'estimated', method_id: 'm' };
    const ours = { covers: '', source_id: '', locator: 'where it went furthest wrong' };
    expect(problemsWith({}, guess)).toContain('has no covers and no source');
    expect(problemsWith(ours)).toContain('covers must be one of');
    expect(problemsWith(ours, guess)).toBe('');
    expect(problemsWith({ ...ours, low: '6' }, guess)).toContain('must stand around the number');
    expect(problemsWith({ ...ours, locator: '' }, guess)).toContain('where its two ends come from');
    const twice = findProblems(dataWith({ facts: rows(fact), errors: rows(error, error) }));
    expect(twice.join()).toContain('the error of ABC/gdp/ is there twice');
  });

  it('refuse two formulas for one method', () => {
    const formula = { method_id: 'm', formula_tex: 'a = b', where: '' };
    const problemsWith = (...formulas: Record<string, string>[]) =>
      findProblems(dataWith({ formulas: rows(...formulas) }));
    expect(problemsWith(formula)).toEqual([]);
    expect(problemsWith(formula, { ...formula, formula_tex: 'a = c' })).toHaveLength(1);
  });

  it('refuse the same record twice, and parts that miss the whole', () => {
    expect(findProblems(dataWith({ facts: rows(fact, fact) }))).toHaveLength(1);
    const share = { indicator: 'employment_by_group', unit: 'share', value: '0.4' };
    expect(problemsOf({ ...share, category: 'farming' })).toEqual([
      'facts, ABC: employment_by_group adds up to 0.4000, not 1',
    ]);
  });
});

describe('CSV', () => {
  it('reads quotes, commas and line ends inside a field', () => {
    expect(parseCsv('a,b\n"x, ""y""\nz",\n1,2')).toEqual([
      { a: 'x, "y"\nz', b: '' },
      { a: '1', b: '2' },
    ]);
  });

  it('reads the line ends of Windows, passes over empty lines and leaves missing cells empty', () => {
    expect(parseCsv('a,b\r\n1,2\r\n\r\n3\r\n,\r\n')).toEqual([
      { a: '1', b: '2' },
      { a: '3', b: '' },
      { a: '', b: '' },
    ]);
  });

  it('keeps a quote inside a field, and reads to the end when one is never closed', () => {
    expect(parseCsv('a,b\n"""",x"y, z"')).toEqual([{ a: '"', b: 'xy, z' }]);
    expect(parseCsv('a\n"open, to the end\n')).toEqual([{ a: 'open, to the end\n' }]);
  });
});
