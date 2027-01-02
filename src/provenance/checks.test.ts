import { expect, test } from 'vitest';
import type { CheckRecord, FactRecord, SourceRecord } from '../contract';
import { sourceGap } from '../contract/sourceGap';
import { checkLines, compare, mainCheck, rangeWords, sentence, yearOf } from './checks';

const source = (id: string, title = id): SourceRecord => ({
  id,
  title,
  publisher: title,
  url: 'https://example.org',
  accessed: '2026-12-28',
  licence: 'CC BY 4.0',
});
const check = (over: Partial<CheckRecord> = {}): CheckRecord => ({
  check: 'second_source',
  result: 'agrees',
  checkedBy: '',
  checkedOn: '2026-12-29',
  note: '',
  ...over,
});
const record = (checks: readonly CheckRecord[], over: Partial<FactRecord> = {}): FactRecord => ({
  iso3: 'USA',
  key: 'gdp',
  indicator: 'gdp',
  category: '',
  label: 'GDP',
  unit: 'usd_per_year',
  value: 30_769_700_000_000,
  year: 2025,
  quality: 'measured',
  locator: '',
  note: '',
  checks,
  ...over,
});
const imf = source('imf_weo', 'IMF');
const un = source('un_sna_main_aggregates', 'United Nations');
const UN_NOTE =
  'UN national accounts, GDP at current prices in national currency, 2024 (the last year the UN has) against the World Bank own series for 2024; our row is for 2025. Tolerance 2 percent.';

test('two people who found the same number at the same place are one line, with the notes of both', () => {
  const lines = checkLines(
    record([
      check({
        secondSource: imf,
        secondValue: 30.8613e12,
        differencePct: 0.3,
        note: 'agrees within 5%',
      }),
      check({
        secondSource: imf,
        secondValue: 30.8613e12,
        differencePct: -0.297,
        note: 'IMF WEO NGDPD, same year, relative difference in percent. tolerance 10.',
      }),
    ]),
  );
  expect(lines).toHaveLength(1);
  expect(lines[0]).toMatchObject({
    sign: 'agrees',
    text: 'Agrees: 0.3% higher than ours.',
    value: '$30.9 trillion',
    year: 2025,
    notes: [
      'This check allows a difference of up to 5%.',
      'IMF WEO NGDPD, same year, relative difference in percent. Tolerance 10.',
    ],
  });
});

test('the same source with another result stays a line of its own', () => {
  const first = check({ secondSource: imf, secondValue: 30.9e12, differencePct: 0.4 });
  const other = check({ ...first, result: 'differs_open' });
  expect(checkLines(record([first, other]))).toHaveLength(2);
});

test('a number of another year is compared with ours of that year', () => {
  const inYear = check({
    secondSource: un,
    secondValue: 29.298e12,
    differencePct: -0.0,
    note: UN_NOTE,
  });
  expect(checkLines(record([inYear]))[0]).toMatchObject({
    sign: 'agrees',
    text: 'Agrees: for 2024 both say $29.3 trillion.',
    value: '$29.3 trillion',
    year: 2024,
  });
});

test('the money of another country is never shown as dollars', () => {
  const florins = check({
    secondSource: un,
    secondValue: 7_503_648_897,
    differencePct: 1.762,
    note: UN_NOTE,
  });
  const [line] = checkLines(record([florins], { iso3: 'ABW', value: 4_358_268_325 }));
  expect(line?.value).toBeUndefined();
  expect(line?.text).toBe('Agrees: for 2024, in the money of the country, 1.8% apart.');
});

test('a percentage is no number of people', () => {
  const share = check({
    result: 'differs_open',
    secondSource: source('wdi', 'World Bank'),
    secondValue: 64.236,
    differencePct: 3.08,
    note: 'SL.EMP.TOTL.SP.ZS 2025. Employment-to-population ratio. Percentage points.',
  });
  const [line] = checkLines(record([share], { unit: 'people', value: 14_690_081 }));
  expect(line?.value).toBeUndefined();
  expect(line?.text).toBe(
    'Differs: counted in another way, 3.1 percentage points apart, and we don’t know why.',
  );
});

test('a second value is said in our unit, and the difference is worked out from both', () => {
  const share = { unit: 'share', value: 0.018731928 } as const;
  const growth = compare(share, check({ secondValue: 1.873154, differencePct: 0 }));
  expect(growth.like).toBe(true);
  expect(growth.theirs).toBeCloseTo(0.01873154);
  // Noted as a part of 1: three points, not 0.03%.
  const parts = check({
    secondValue: 0.06330568,
    differencePct: 0.03,
    note: 'share difference in absolute terms; agrees within 0.01',
    result: 'differs_open',
    secondSource: imf,
  });
  const [line] = checkLines(record([parts], { unit: 'share', value: 0.03372831 }));
  expect(line?.text).toBe('Differs: 3 percentage points higher than ours, and we don’t know why.');
  expect(line?.brief).toBe('Differs from a second source by 3 percentage points, reason not found');
});

test('a difference is never hidden', () => {
  const cost = check({
    secondSource: source('team_labour_groups'),
    secondValue: 12_560,
    differencePct: 25.6,
  });
  const [line] = checkLines(
    record([cost], { indicator: 'average_pay', key: 'average_pay', value: 10_000 }),
  );
  expect(line?.sign).toBe('explained');
  expect(line?.brief).toMatch(
    /^Differs from a second source by 26%\. The second source counts the full cost/,
  );

  const agrees = check({ secondSource: imf, secondValue: 30.8e12, differencePct: 0.1 });
  const open = check({
    secondSource: un,
    secondValue: 40e12,
    differencePct: 30,
    result: 'differs_open',
  });
  const lines = checkLines(record([agrees, open]));
  expect(lines[0]?.sign).toBe('open');
  expect(mainCheck(lines).brief).toBe('One source agrees, another differs, reason not found');
});

test('at first sight stands the check that says most', () => {
  const none = check({ result: 'no_second_source' });
  const range = check({ check: 'range', note: 'Between 0 and 400% of GDP' });
  const again = check({ check: 'recalculated' });
  const brief = (...checks: CheckRecord[]) => mainCheck(checkLines(record(checks))).brief;
  expect(brief()).toBe('Not checked a second time yet');
  expect(brief(range, none)).toBe('No second source found');
  expect(brief(range, again)).toBe('Worked out again by someone else: the same');
  expect(brief(check({ check: 'source_reread', own: true }))).toBe(
    'Read again at the source: the same',
  );
  expect(brief(check({ check: 'range', result: 'differs_open' }))).toBe(
    'Looks unusual, reason not found',
  );
  expect(
    brief(range, check({ check: 'recalculated', result: 'differs_open', differencePct: 7 })),
  ).toBe('Worked out again by someone else: differs by 7%, reason not found');
});

test('limits are said in the unit of the number, and a check without limits gets no tick', () => {
  const gdp = record([]);
  const share = record([], { unit: 'share' });
  expect(rangeWords(gdp, 'Plausible range 10000000 to 200000000000000')).toBe(
    'Between $10 million and $200 trillion.',
  );
  expect(rangeWords(share, 'Between 0 and 1 (share of income).')).toBe(
    'Between 0 and 100% of income.',
  );
  expect(rangeWords(share, 'Between 0 and 60 percent.')).toBe('Between 0 and 60 percent.');
  const empty = check({ check: 'range', note: 'Plausible range -Infinity to Infinity' });
  expect(checkLines(record([empty]))[0]).toMatchObject({
    sign: 'none',
    text: 'No limits were set, so this check says nothing yet.',
  });
});

test('the year of the other number is only said where the note says it', () => {
  expect(yearOf('Second source year 2021, first 2022.', 2022)).toBe(2021);
  expect(yearOf('WIOD 2014 against FIGARO 2024: within 5 points', 2024)).toBe(2014);
  expect(yearOf('IMF WEO LP, same year, relative difference', 2025)).toBe(2025);
  expect(yearOf('agrees within 5%', 2025)).toBeUndefined();
});

test('a note is a sentence', () => {
  expect(sentence('between 0 and 1; take-up measured only for France')).toBe(
    'Between 0 and 1; take-up measured only for France.',
  );
  expect(sentence('')).toBe('');
});

test('a difference that somebody explained later is one line with the reason', () => {
  const wdi = source('worldbank_wdi_via_data360', 'World Bank');
  const open = check({
    result: 'differs_open',
    secondSource: wdi,
    secondValue: 14.108,
    differencePct: -3.72,
    note: 'SL.UEM.TOTL.ZS 2025. Percentage points difference.',
  });
  const why = check({
    ...open,
    result: 'differs_explained',
    note: 'The World Bank copy is of January. Difference -3.72 percentage points.',
  });
  const lines = checkLines(
    record([open, why], { unit: 'share', value: 0.10391, indicator: 'unemployment_rate' }),
  );
  expect(lines).toHaveLength(1);
  expect(lines[0]?.text).toBe(
    'Differs: 3.7 percentage points higher than ours. It is an earlier edition of the same estimates.',
  );
  expect(lines[0]?.notes).toHaveLength(2);
});

test('a number about a whole table is not held against one part of it', () => {
  const top = check({
    result: 'differs_explained',
    secondSource: source('wid'),
    secondValue: 0.4852,
    differencePct: -36.5,
    note: 'Top tenth of income: ours 0.308, WID pre-tax national income 0.485. The typical gap is 36%.',
  });
  const [line] = checkLines(record([top], { unit: 'share', value: 0.1 }));
  expect(line?.value).toBeUndefined();
});

test('where the data names the year and our number of that year, both are said', () => {
  const named = { secondSource: un, secondYear: 2024, comparedValue: 28.9e12 };
  const near = check({ ...named, secondValue: 29.298e12, differencePct: 1.38 });
  expect(checkLines(record([near]))[0]).toMatchObject({
    text: 'Agrees: for 2024, 1.4% higher than our $28.9 trillion.',
    value: '$29.3 trillion',
    year: 2024,
  });
  const same = check({ ...named, secondValue: 28.9e12, differencePct: 0 });
  expect(checkLines(record([same]))[0]?.text).toBe('Agrees: for 2024 both say $28.9 trillion.');
});

test('two shares are compared in percentage points, also where ours is nothing', () => {
  const share = (ours: number, theirs: number, differencePct?: number) =>
    checkLines(
      record(
        [
          check({
            secondSource: un,
            secondValue: theirs,
            secondYear: 2014,
            ...(differencePct !== undefined && { differencePct }),
          }),
        ],
        { indicator: 'sector_household_share', unit: 'share', value: ours, year: 2024 },
      ),
    )[0]!;
  expect(share(0.012, 0.019, -36.8)).toMatchObject({
    sign: 'agrees',
    text: 'Agrees: 0.7 percentage points higher than ours.',
    year: 2014,
  });
  expect(share(0, 0.065).text).toBe(
    'Differs: 6.5 percentage points higher than ours, which this check allows.',
  );
  expect(share(0, 0.065, -100).text).not.toContain('∞');
});

test('a check of a number that was changed since says so and hides behind nothing', () => {
  const none = check({ result: 'no_second_source' });
  const old = check({ check: 'recalculated', secondValue: 9, seenValue: 9 });
  const range = check({ check: 'range', seenValue: 9, note: 'Between 0 and 60' });
  const months = { key: 'benefit_months', unit: 'months', value: 6 } as const;
  const lines = checkLines(record([none, old, range], months));
  expect(lines.filter(({ outlived }) => outlived)).toHaveLength(1);
  expect(mainCheck(lines)).toMatchObject({
    sign: 'none',
    brief: 'Not checked again since it was changed',
  });
  expect(lines.find(({ outlived }) => outlived)!.text).toContain('9 months');
  const older = check({ ...old, seenYear: 2025 });
  expect(checkLines(record([older], months))[0]?.text).toContain('9 months for 2025');
  // Somebody else has looked at the number that stands here now.
  const now = check({ check: 'source_reread' });
  expect(mainCheck(checkLines(record([none, old, now], months))).sign).toBe('agrees');
});

test('takes the largest comparable difference, independent of check order and excludes repetitions of one survey', () => {
  const basis = { value: 100, source: un };
  const largest = check({ secondValue: 109, secondSource: imf, result: 'differs_open' });
  const small = check({ secondValue: 99, secondSource: source('other') });
  const comparisons = [
    small,
    largest,
    check({ secondValue: 150, secondSource: imf, secondYear: 2024 }),
    check({ secondValue: 150, secondSource: imf, note: 'Second source year 2024' }),
    check({ secondValue: 150, secondSource: source('un_other', 'United Nations') }),
    check({ secondValue: 150, secondSource: imf, note: 'A reprint of the same survey.' }),
    check({ secondValue: 150, secondSource: imf, note: 'Different definition of income' }),
    check({ secondValue: 150, secondSource: imf, comparedValue: 110 }),
    check({ secondValue: 150, secondSource: imf, result: 'differs_explained' }),
    check({ secondValue: 150, secondSource: source('team', 'If AI Works') }),
  ];
  const found = sourceGap(record(comparisons, basis));
  expect(found).toMatchObject({ source: imf, other: 109, difference: 9, size: { in: '%' } });
  expect(sourceGap(record([...comparisons].reverse(), basis))).toEqual(found);
  expect(sourceGap(record([largest], { ...basis, quality: 'estimated' }))).toBeUndefined();
  expect(
    sourceGap(
      record([largest], {
        ...basis,
        error: { low: 95, high: 105, covers: 0.9, locator: 'Survey' },
      }),
    ),
  ).toBeUndefined();
  expect(sourceGap(record([largest], { ...basis, indicator: 'tax_revenue' }))).toBeUndefined();
  expect(
    sourceGap(record([check({ secondValue: 100, secondSource: imf })], basis)),
  ).toBeUndefined();
});

test('scales percentages to shares for comparison and never substitutes an unscaled percentage', () => {
  const basis = { value: 0.25, source: un, unit: 'share', indicator: 'unemployment_rate' } as const;
  const other = check({
    secondSource: imf,
    secondValue: 27,
    differencePct: 2,
    note: 'Percentage points',
  });
  const found = sourceGap(record([other], basis));
  expect(found?.other).toBe(0.27);
  expect(found?.size.in).toBe('points');
  expect(found?.size.amount).toBeCloseTo(2);
  expect(sourceGap(record([check({ secondSource: imf, secondValue: 27 })], basis))).toBeUndefined();
  expect(
    sourceGap(record([check({ secondSource: imf, secondValue: 27, differencePct: 2675 })], basis)),
  ).toBeUndefined();
});
