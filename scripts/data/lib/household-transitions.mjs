import assert from 'node:assert/strict';
import { readXlsx } from './office.mjs';
import { table } from './households/sole_tables.mjs';
import { total } from './review-edition.mjs';

const ISO3 = {
  BE: 'BEL',
  BG: 'BGR',
  CZ: 'CZE',
  DK: 'DNK',
  DE: 'DEU',
  EE: 'EST',
  IE: 'IRL',
  EL: 'GRC',
  ES: 'ESP',
  FR: 'FRA',
  HR: 'HRV',
  IT: 'ITA',
  CY: 'CYP',
  LV: 'LVA',
  LT: 'LTU',
  LU: 'LUX',
  HU: 'HUN',
  MT: 'MLT',
  NL: 'NLD',
  AT: 'AUT',
  PL: 'POL',
  PT: 'PRT',
  RO: 'ROU',
  SI: 'SVN',
  SK: 'SVK',
  FI: 'FIN',
  SE: 'SWE',
};

export function annualIn(both) {
  assert(
    both.length === 2 &&
      both.every(pair => pair.length === 2 && pair.every(w => Number.isFinite(w) && w >= 0)),
  );
  const [[stay, into], [out, remain]] = both;
  const entry = into / (stay + into),
    exit = out / (out + remain);
  assert(entry >= 0 && exit >= 0 && entry + exit <= 1);
  // Two steps of a time-homogeneous two-state process. Rationalised for zero flows.
  return entry / (1 + Math.sqrt(1 - entry - exit));
}

export function riskReview(r) {
  const read = table('data/raw/worry/worry.json');
  const months = Array.from({ length: 12 }, (_, i) =>
    new Date(Date.UTC(2025, 11 + i)).toISOString().slice(0, 7),
  );
  for (const [geo, iso] of Object.entries(ISO3)) {
    const row = r.known(iso, 'unemployment_worry');
    assert(row.locator.endsWith('2025-12 to 2026-11'));
    const balance = months.map(
      time => read({ geo, time, indic: 'BS-UE-NY', s_adj: 'SA', unit: 'BAL' }).value,
    );
    const rounded = Math.round((total(balance) / 12) * 10) / 1000;
    r.add(
      row,
      rounded,
      'BS-UE-NY. All 12 seasonally adjusted monthly balances from December 2025 through November 2026. A point is one hundredth of the share.',
    );
  }
}
export function panelReview(r) {
  const [names, ...rows] = readXlsx('data/raw/becomes_short/SCFP2009panel.xlsx');
  const sums = [
    [0, 0],
    [0, 0],
  ];
  const keys = ['LIQ', 'CDS', 'SAVBND', 'STOCKS', 'BOND', 'NMMF'];
  const families = new Map();
  for (const row of rows) {
    const val = key => {
      const v = row[names.indexOf(key)];
      assert(v && Number.isFinite(+v), key);
      return +v;
    };
    const state = year => Number(12 * total(keys.map(k => val(k + year))) < val('INCOME' + year));
    const key = val('YY1');
    families.set(key, (families.get(key) ?? 0) + 1);
    sums[state('07')][state('09')] += val('WGT09');
  }
  assert(families.size > 3000 && [...families.values()].every(n => n === 5));
  const result = annualIn(sums);
  for (const iso of ['USA', 'WLD']) {
    r.add(
      r.known(iso, 'becomes_short_of_money'),
      +result.toPrecision(3),
      'SCF 2007–09. Six liquid asset classes, one month of income, all five records per family and the 2009 weight. Inverted the two-year transition, including exits.' +
        (iso === 'WLD' ? ' US proxy.' : ''),
    );
  }
}
