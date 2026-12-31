// Spending by function (data/facts/economy_cofog.csv): reread of IMF GFS_COFOG, and Eurostat gov_10a_exp as a second publisher for European countries.
// Usage: node tests/evidence/cofog_checks.mjs   Writes data/checks/economy_review_cofog.csv
import { readCsv, save, writeCsv, getText } from './lib.mjs';
const today = new Date().toISOString().slice(0, 10);
const facts = readCsv('data/facts/economy_cofog.csv');
const imfCode = f => /(GF\d+_T)/.exec(f.locator)?.[1];
const euCode = { GF0310_T: 'GF0301', GF0340_T: 'GF0304', GF1050_T: 'GF1005', GF10_T: 'GF10' };
const iso2 = {
  AUT: 'AT',
  BEL: 'BE',
  BGR: 'BG',
  HRV: 'HR',
  CYP: 'CY',
  CZE: 'CZ',
  DNK: 'DK',
  EST: 'EE',
  FIN: 'FI',
  FRA: 'FR',
  DEU: 'DE',
  GRC: 'EL',
  HUN: 'HU',
  IRL: 'IE',
  ITA: 'IT',
  LVA: 'LV',
  LTU: 'LT',
  LUX: 'LU',
  MLT: 'MT',
  NLD: 'NL',
  POL: 'PL',
  PRT: 'PT',
  ROU: 'RO',
  SVK: 'SK',
  SVN: 'SI',
  ESP: 'ES',
  SWE: 'SE',
  ISL: 'IS',
  NOR: 'NO',
  CHE: 'CH',
};
const imf = {};
for (const c of [...new Set(facts.map(imfCode))]) {
  const xml = await getText(
    'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,GFS_COFOG/*.S13.*.' +
      c +
      '.POGDP_PT.A?startPeriod=2010&endPeriod=2025&format=sdmx-json',
  );
  for (const m of (xml ?? '').matchAll(
    /<Series COUNTRY="([A-Z]{3})"[^>]*INDICATOR="([^"]+)"[^>]*TYPE_OF_TRANSFORMATION="POGDP_PT"[^>]*>(.*?)<\/Series>/g,
  )) {
    for (const o of m[3].matchAll(/<Obs TIME_PERIOD="(\d{4})"[^>]*?OBS_VALUE="([^"]+)"/g)) {
      imf[m[2] + '|' + m[1] + '|' + o[1]] = Number(o[2]);
    }
  }
}
const eu = {};
for (const c of Object.values(euCode)) {
  const j = JSON.parse(
    (await getText(
      'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_exp?format=JSON&lang=EN&unit=PC_GDP&sector=S13&na_item=TE&cofog99=' +
        c +
        '&time=2019&time=2020&time=2021&time=2022&time=2023&time=2024&time=2025',
    )) ?? '{}',
  );
  const geos = Object.keys(j.dimension?.geo?.category?.index ?? {});
  const times = Object.keys(j.dimension?.time?.category?.index ?? {});
  for (const g of geos) {
    for (const t of times) {
      const v =
        j.value?.[
          j.dimension.geo.category.index[g] * times.length + j.dimension.time.category.index[t]
        ];
      if (v !== undefined && v !== null) {
        eu[c + '|' + g + '|' + t] = v;
      }
    }
  }
}
const rows = [];
const tally = {};
const push = (f, check, sid, theirs, result, diff, note) => {
  tally[f.indicator + ' ' + check + ' ' + result] =
    (tally[f.indicator + ' ' + check + ' ' + result] || 0) + 1;
  rows.push({
    iso3: f.iso3,
    indicator: f.indicator,
    category: f.category,
    check,
    second_source_id: sid,
    second_value: theirs ?? '',
    difference_pct: diff ?? '',
    result,
    checked_by: 'reviewer-1',
    checked_on: today,
    note,
  });
};
for (const f of facts) {
  const c = imfCode(f);
  const mine = +f.value * 100;
  const w = imf[c + '|' + f.iso3 + '|' + f.year];
  if (w === undefined) {
    push(
      f,
      'source_reread',
      'imf_gfs_cofog',
      null,
      'differs_open',
      '',
      'No value for this country and year in a fresh read of IMF GFS_COFOG ' +
        c +
        ' (percent of GDP).',
    );
  } else {
    push(
      f,
      'source_reread',
      'imf_gfs_cofog',
      w,
      Math.abs(mine - w) < 0.001 ? 'agrees' : 'differs_open',
      (mine - w).toFixed(4),
      'Fresh read of IMF GFS_COFOG ' +
        c +
        ', POGDP_PT, same year; difference in percentage points of GDP.',
    );
  }
  push(
    f,
    'range',
    '',
    '',
    mine >= 0 && mine <= 40 ? 'agrees' : 'differs_open',
    '',
    'Percent of GDP between 0 and 40.',
  );
  const g = iso2[f.iso3];
  if (g) {
    const e = eu[euCode[c] + '|' + g + '|' + f.year];
    if (e === undefined) {
      push(
        f,
        'second_source',
        'eurostat_cofog',
        null,
        'no_second_source',
        '',
        'Eurostat gov_10a_exp ' + euCode[c] + ' has no value for this country and year.',
      );
    } else {
      push(
        f,
        'second_source',
        'eurostat_cofog',
        e,
        Math.abs(mine - e) <= 0.2 ? 'agrees' : 'differs_open',
        (mine - e).toFixed(3),
        'Eurostat gov_10a_exp ' +
          euCode[c] +
          ' (COFOG 1999 two-digit code), general government, percent of GDP, same year; Eurostat rounds to 0.1; difference in percentage points.',
      );
    }
  }
}
writeCsv(
  'data/checks/economy_review_cofog.csv',
  [
    'iso3',
    'indicator',
    'category',
    'check',
    'second_source_id',
    'second_value',
    'difference_pct',
    'result',
    'checked_by',
    'checked_on',
    'note',
  ],
  rows,
);
console.warn(tally);
console.warn(
  rows
    .filter(r => r.result === 'differs_open')
    .slice(0, 30)
    .map(r => [r.iso3, r.indicator, r.check, r.second_value, r.difference_pct].join(' '))
    .join('\n'),
);
await save();
