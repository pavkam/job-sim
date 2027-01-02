// BEA national accounts and OECD table 9B, all in millions of current US dollars.
// Hold the whole US group if any of the three figures cannot be reproduced.
import { readFileSync } from 'node:fs';
import { parseLine } from '../data/lib/csv.mjs';
import { localFile } from '../data/lib/releases.mjs';

export function nationalAccounts(text) {
  const needed = new Set([
    'A191RC',
    'B1027C',
    'B1031C',
    'DCHCRC',
    'DNSCRC',
    'A191RX',
    'DPCERC',
    'W054RC',
    'W782RC',
    'A007RC',
    'A782RC',
  ]);
  const series = new Map();
  for (const line of text.split(/\r?\n/)) {
    if (!needed.has(line.split(',', 1)[0])) {
      continue;
    }
    const [id, year, raw] = parseLine(line);
    const v = Number(raw?.replaceAll(',', ''));
    if (!/^\d{4}$/.test(year) || !raw?.trim() || !Number.isFinite(v)) {
      continue;
    }
    const key = id + '|' + year;
    if (series.has(key)) {
      throw new Error('Duplicate NIPA observation ' + key);
    }
    series.set(key, v);
  }
  return (id, year) => {
    const value = series.get(id + '|' + year);
    if (value === undefined) {
      throw new Error('Missing NIPA series ' + id + ' in ' + year);
    }
    return value;
  };
}
export function homeValues(text, year) {
  const [head, ...lines] = text.trim().split(/\r?\n/);
  const fields = parseLine(head).map(x => x.split(':')[0]);
  const amounts = new Map();
  for (const line of lines) {
    if (!line.includes('USA') || !line.includes(String(year))) {
      continue;
    }
    const row = parseLine(line);
    const at = name => row[fields.indexOf(name)]?.split(':')[0];
    if (at('REF_AREA') !== 'USA' || at('TIME_PERIOD') !== String(year)) {
      continue;
    }
    const key = at('SECTOR') + '|' + at('INSTR_ASSET');
    if (!['S1|N111N', 'S1M|N111N', 'S1M|N211N'].includes(key)) {
      continue;
    }
    if (
      at('FREQ') !== 'A' ||
      at('PRICE_BASE') !== 'V' ||
      at('UNIT_MULT') !== '6' ||
      at('CURRENCY') !== 'USD' ||
      at('UNIT_MEASURE') !== 'XDC' ||
      at('ACCOUNTING_ENTRY') !== 'A' ||
      !row[1].includes('@DF_TABLE9B') ||
      amounts.has(key)
    ) {
      throw new Error('Unexpected units, basis or duplication for table 9B ' + key);
    }
    amounts.set(key, Number(at('OBS_VALUE')));
  }
  return {
    dwellings: amounts.get('S1|N111N'),
    household: amounts.get('S1M|N111N'),
    land: amounts.get('S1M|N211N'),
  };
}
export function housingShares({ tax, purchases, gdp, dwellings, household, land }) {
  if (![tax, purchases, gdp, dwellings, household, land].every(v => Number.isFinite(v) && v > 0)) {
    throw new Error('Incomplete US housing group');
  }
  const value = dwellings * (1 + land / household);
  return {
    value,
    home_tax_share: tax / value,
    home_upkeep_share: purchases / value,
    home_tax_gdp: tax / gdp,
  };
}
export function housingRelease() {
  const year = 2025;
  const at = nationalAccounts(readFileSync(localFile('nipa'), 'utf8'));
  const table = readFileSync(localFile('table9b'), 'utf8');
  const input = {
    tax: at('B1031C', year),
    purchases: at('B1027C', year),
    gdp: at('A191RC', year),
    ...homeValues(table, year),
  };
  return { year, table, input, ...housingShares(input) };
}
export function comparisons(at) {
  const rows = [];
  for (const [year, indicator] of [
    [2021, 'child_care_paid_by_state'],
    [2022, 'child_care_part_of_care_sales'],
  ]) {
    rows.push({
      year,
      indicator,
      value: Number(((at('DCHCRC', year) + at('DNSCRC', year)) / 1000).toFixed(1)),
    });
  }
  for (const year of [2007, 2009]) {
    const gdp = at('A191RC', year);
    for (const [indicator, n] of Object.entries({
      tax_revenue: (at('W054RC', year) + at('W782RC', year)) / gdp,
      household_consumption: at('DPCERC', year) / gdp,
      investment: (at('A007RC', year) + at('A782RC', year)) / gdp,
      gdp: ((at('A191RX', year) * at('A191RC', 2015)) / at('A191RX', 2015)) * 1e6,
    })) {
      rows.push({ year, indicator, value: Number(n.toPrecision(7)) });
    }
  }
  return rows;
}
