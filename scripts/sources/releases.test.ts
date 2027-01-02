import { createHash } from 'node:crypto';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { expect, test } from 'vitest';
import { blsSeries, localFile, releaseStatus, verifyRelease } from '../data/lib/releases.mjs';
import { verdict } from '../data/lib/download.mjs';
import { amount, compareUs, reconcile } from './us-investment.mjs';
import { housingShares, nationalAccounts, comparisons } from './housing.mjs';
import { capitalAmount, surveyAmount } from './farms.mjs';
import releases from './releases.json';

test('a missing, unreviewed or swapped original cannot refresh a release', () => {
  const dir = mkdtempSync(join(tmpdir(), 'release-'));
  try {
    const fixture = {
      ...releases.pwt11,
      sha256: createHash('sha256').update('permitted').digest('hex'),
    };
    const file = join(dir, fixture.file);
    expect(() => verifyRelease(fixture, dir)).toThrow(/unavailable/);
    writeFileSync(file, 'permitted');
    expect(verifyRelease(fixture, dir)).toBe(file);
    expect(() => verifyRelease({ ...fixture, read: null }, dir)).toThrow(/unavailable/);
    expect(() => verifyRelease({ ...fixture, terms: '' }, dir)).toThrow(/unavailable/);
    writeFileSync(file, 'another version');
    expect(() => verifyRelease(fixture, dir)).toThrow(/mismatch/);
    for (const name of [
      'pwt10',
      'pwt11',
      'wiod',
      'deciles',
      'quintiles',
      'oews',
      'cs',
      'rlis',
      'nipa',
      'income',
      'outward',
      'inward',
    ]) {
      expect(releaseStatus(name, dir)).toMatchObject({ state: 'unavailable' });
      expect(releaseStatus(name, dir)).not.toHaveProperty('read');
    }
    writeFileSync(join(dir, releases.wiod.file), 'wrong');
    expect(() => localFile('wiod', dir)).toThrow(/mismatch/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('each raw supplier is held before network access, even if a policy temporarily disappears', () => {
  for (const route of [
    'dataverse.nl/api/access/datafile/354098',
    'dataverse.nl/api/access/datafile/554105',
    'dataverse.nl/api/access/datafile/199099',
    'api.bls.gov/publicAPI/v1/timeseries/data/',
    'www.bls.gov/cex/',
    'download.bls.gov/pub/time.series/cx/',
    'bulks-faostat.fao.org/production/',
    'apps.bea.gov/international/xls/a.xlsx',
    'apps.bea.gov/national/Release/TXT/NipaDataA.txt',
  ]) {
    expect(verdict('https://' + route, { status: 404, text: '' })).toMatch(/verified local file/);
  }
});

test('BLS batches have exact series, periods and units with fifths separate from tenths', () => {
  expect(releases.deciles.edition).toContain('1110');
  expect(releases.quintiles.edition).toContain('1101');
  const seriesID = 'CXURNTDWELLLB0102M';
  const row = { year: '2023', period: 'A01', value: '40' };
  const batch = (data: unknown[]) => ({
    status: 'REQUEST_SUCCEEDED',
    Results: { series: [{ seriesID, data }] },
  });
  expect(blsSeries(batch([row]), [seriesID], /^A01$/)[0]?.data).toEqual([row]);
  expect(() => blsSeries(batch([row]), ['CUUR0000SA0'], /^A01$/)).toThrow(/Missing BLS/);
  expect(() => blsSeries(batch([row]), [seriesID], /^M/)).toThrow(/period/);
  expect(() => blsSeries(batch([row, row]), [seriesID], /^A01$/)).toThrow(/observation/);
  expect(() => blsSeries(batch([{ ...row, value: 'D' }]), [seriesID], /^A01$/)).toThrow(
    /observation/,
  );
});

test('match the year, area, current million USD and thousand people and retain both flags', () => {
  const place = { Year: '2023', 'Area Code (M49)': "'004" };
  const stock = {
    ...place,
    Item: 'Net Capital Stocks (Agriculture, Forestry and Fishing)',
    Element: 'Value US$',
    Unit: 'million USD',
    Value: '10',
    Flag: 'F',
  };
  const work = {
    ...place,
    Sex: 'Total',
    Indicator: 'Employment in agriculture - ILO modelled estimates',
    Unit: '1000 No',
    Value: '2',
    Flag: 'X',
  };
  expect(capitalAmount(stock, work)).toEqual({
    year: '2023',
    value: 5000,
    stockFlag: 'F',
    workerFlag: 'X',
  });
  for (const bad of [
    { Year: '2022' },
    { Unit: 'No' },
    { Value: '0' },
    { Flag: '' },
    { 'Area Code (M49)': "'008" },
  ]) {
    expect(() => capitalAmount(stock, { ...work, ...bad })).toThrow();
  }
  expect(() => capitalAmount({ ...stock, Element: 'Value US$, 2015 prices' }, work)).toThrow();
});

test('a national survey average across households cannot be replaced with a share of the harvest', () => {
  const crop = {
    Survey: 'Example - 2020',
    Qualifier: 'National',
    Element: 'Value',
    Source: 'Household level',
    'Indicator Code': '24254',
    Indicator:
      'Value of crop used for own consumption, share of total value of crop production (%)',
    Unit: '%',
    Value: '34',
    Flag: 'E',
  };
  expect(surveyAmount(crop)).toEqual({ survey: crop.Survey, value: 0.34, flag: 'E' });
  for (const bad of [
    { Qualifier: 'Rural' },
    { Element: 'Standard Deviation' },
    { Source: 'National accounts' },
    { Value: '130' },
    { Unit: 'ratio' },
  ]) {
    expect(() => surveyAmount({ ...crop, ...bad })).toThrow();
  }
});

test('one housing numerator and all three dated measures agree with the US source review', () => {
  const input = {
    tax: 374025,
    purchases: 401865,
    gdp: 30861292,
    dwellings: 36067410,
    household: 35014454,
    land: 28051141,
  };
  const home = housingShares(input);
  expect(Math.round(home.value)).toBe(64962106);
  expect(
    [home.home_tax_share, home.home_upkeep_share, home.home_tax_gdp].map(n =>
      Number(n.toPrecision(4)),
    ),
  ).toEqual([0.005758, 0.006186, 0.01212]);
  expect(home.home_tax_share * home.value).toBeCloseTo(home.home_tax_gdp * input.gdp);
  expect(() => housingShares({ ...input, purchases: NaN })).toThrow(/Incomplete/);
  expect(() => housingShares({ ...input, land: 0 })).toThrow(/Incomplete/);
  const at = nationalAccounts('B1031C,2025,"374,025"\r\nB1027C,2024,400');
  expect(at('B1031C', 2025)).toBe(374025);
  expect(() => at('B1027C', 2025)).toThrow(/Missing/);
  expect(() => nationalAccounts('B1031C,2025,1\nB1031C,2025,2')).toThrow(/Duplicate/);
  expect(comparisons(() => 1).map(r => r.year)).toEqual([
    2021, 2022, 2007, 2007, 2007, 2007, 2009, 2009, 2009, 2009,
  ]);
});

const cell = (country: string, value: string | number, kind = 'inward') => ({
  kind,
  year: 2025,
  country,
  unit: 'million USD',
  industry: 'all',
  value,
});
test('income remains a flow with losses, disclosure gaps and a single all-industries margin', () => {
  const income = (code: string, v: string | number) => cell(code, v, 'income');
  const rows = [
    income('world', 125),
    income('GBR', 130),
    income('CAN', -10),
    income('JPN', '(D)'),
    { ...income('GBR', 90), industry: 'manufacturing' },
  ];
  const result = reconcile('income', 2025, rows);
  expect(result).toMatchObject({
    suppressed: ['JPN'],
    gap: 5,
    losses: ['CAN'],
    reconciled: false,
    values: { GBR: 130, CAN: -10 },
  });
  expect(amount('1,024')).toBe(1024);
  expect(amount('0')).toBe(0);
  expect(() => amount('')).toThrow();
  expect(() => compareUs(result, [])).toThrow(/Only the inward position/);
  expect(() => reconcile('outward', 2025, rows)).toThrow(/Mixed/);
  expect(() => reconcile('income', 2024, rows)).toThrow(/Mixed/);
  expect(() => reconcile('income', 2025, rows.slice(0, 3))).toThrow(/margin/);
  expect(() => reconcile('income', 2025, [...rows, income('GBR', 130)])).toThrow(/duplicate/);
});
test('only an aligned ultimate-owner position is compared with the US row of the validation set', () => {
  const pos = reconcile('inward', 2025, [
    cell('world', 110),
    cell('USA', 10),
    cell('GBR', 75),
    cell('CAN', 25),
    cell('JPN', -5),
    cell('unallocated', 5),
  ]);
  const rows = [
    { iso3: 'USA', year: 2025, category: 'GBR', value: 0.7 },
    { iso3: 'USA', year: 2025, category: 'other', value: 0.3 },
  ];
  const result = compareUs(pos, rows);
  expect(result.roundTripping).toBe(10);
  expect(result.unallocated).toBe(5);
  expect(result.shares.GBR).toBeCloseTo(75 / 105);
  expect(result.shares).not.toHaveProperty('USA');
  expect(result.shares).not.toHaveProperty('JPN');
  expect(result.totalVariation).toBeCloseTo(0.3 - 5 / 105);
  expect(() =>
    compareUs(
      pos,
      rows.map(r => ({ ...r, year: 2024 })),
    ),
  ).toThrow(/matching US/);
});
