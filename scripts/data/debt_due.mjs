/** Reproduce the comparisons of 30 December and keep the opening balance schedule separately.
 * Usage: node scripts/data/debt_due.mjs [--verify]. Requires the archived GFS and six QPSD files in data/raw/second.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseLine } from './lib/csv.mjs';
import { keepEach, records } from '../world/records.mjs';
const date = '2027-01-02';
const mean = 'debt_maturity';
const opening = 'state_debt_due_year';
const RAW = 'data/raw/second/';
const ecb = 'ecb_gfs_debt_due';
const wb = 'wb_qpsd_due';
const codes = {
  AT: 'AUT',
  BE: 'BEL',
  BG: 'BGR',
  CY: 'CYP',
  CZ: 'CZE',
  DE: 'DEU',
  DK: 'DNK',
  EE: 'EST',
  ES: 'ESP',
  FI: 'FIN',
  FR: 'FRA',
  GR: 'GRC',
  HR: 'HRV',
  HU: 'HUN',
  IE: 'IRL',
  IT: 'ITA',
  LT: 'LTU',
  LU: 'LUX',
  LV: 'LVA',
  MT: 'MLT',
  NL: 'NLD',
  PL: 'POL',
  PT: 'PRT',
  RO: 'ROU',
  SE: 'SWE',
  SI: 'SVN',
  SK: 'SVK',
};
const status = { A: 'normal', P: 'provisional', E: 'estimated' };
const percent = x => Number((100 * x).toFixed(6)) + '%';
const original = await records('facts');
const our = indicator =>
  new Map(
    original
      .filter(r => r.indicator === indicator && r.iso3 !== 'WLD' && !r.category)
      .map(row => [row.iso3, row]),
  );
const terms = our(mean);
const debts = our('public_debt');
const [header, ...lines] = readFileSync(RAW + 'gfs_state.csv', 'utf8')
  .trim()
  .split(/\r?\n/);
const cols = parseLine(header);
const allDebt = new Map();
for (const line of lines) {
  const fields = parseLine(line);
  const field = k => fields[cols.indexOf(k)];
  const place = field('REF_AREA');
  const iso3 = codes[place];
  if (
    !iso3 ||
    field('TIME_PERIOD') !== '2025' ||
    field('MATURITY') !== 'TS' ||
    !field('OBS_VALUE')?.trim()
  ) {
    continue;
  }
  assert.equal(
    field('KEY'),
    'GFS.A.N.' + place + '.W0.S13.S1.C.L.LE.GD.TS._Z.XDC_R_GD._T.F.V.N._T',
  );
  const share = Number(field('OBS_VALUE')) / 100;
  const flag = field('OBS_STATUS');
  assert.ok(
    status[flag] && !field('PRE_BREAK_VALUE') && share > 0 && share <= 1 && !allDebt.has(iso3),
    iso3,
  );
  assert.equal(debts.get(iso3)?.year, '2025', 'Check the opening year for ' + iso3);
  assert.ok(
    ['imf_weo', 'eurostat_edp'].includes(debts.get(iso3).source_id),
    'Check definition of general government for ' + iso3,
  );
  allDebt.set(iso3, {
    share,
    year: 2025,
    flag,
    scope:
      '2025 Q4, ECB GD.TS, ' +
      status[flag] +
      ' (' +
      flag +
      '). Consolidated general government debt at face value, all original terms.',
  });
}

// Six series in the same quarter. Short-term debt is already in the two totals.
const components = [
  'DSDS.CR.GG',
  'DSLO.CR.GG',
  'DLDS.CR.L1.GG',
  'DLLO.CR.L1.GG',
  'DLDS.CR.GG',
  'DLLO.CR.GG',
];
const values = new Map();
for (const part of components) {
  const code = 'DP.DOD.' + part + '.Z1';
  const [info, rows] = JSON.parse(readFileSync(RAW + code + '.json', 'utf8'));
  assert.equal(info.sourceid, '20');
  assert.equal(info.lastupdated, '2026-11-13');
  assert.equal(info.pages, 1);
  for (const { countryiso3code: iso3, indicator, date: period, value, obs_status: flag } of rows) {
    assert.equal(indicator.id, code);
    if (value === null) {
      continue;
    }
    assert.ok(Number.isFinite(value) && /^\d{4}Q[1-4]$/.test(period));
    if (!values.has(iso3)) {
      values.set(iso3, new Map());
    }
    const place = values.get(iso3);
    if (!place.has(period)) {
      place.set(period, new Map());
    }
    assert.ok(!place.get(period).has(part), 'Duplicate ' + iso3 + ' ' + period + ' ' + part);
    place.get(period).set(part, { value, flag });
  }
}
function instrumentsAt(iso3, period, screener) {
  const row = values.get(iso3)?.get(period);
  const debt = debts.get(iso3);
  if (row?.size !== components.length || !debt || period < '2024Q1') {
    return;
  }
  const amounts = components.map(c => row.get(c).value);
  const [shortNotes, shortLoans, lastNotes, lastLoans, notes, loans] = amounts;
  const whole = notes + loans;
  const soon = shortNotes + shortLoans + lastNotes + lastLoans;
  const coverage = whole / 100 / Number(debt.value);
  assert.ok(soon <= whole * 1.001, iso3);
  if (whole <= 0 || (screener && (!(coverage >= 0.6) || lastNotes <= 0))) {
    return;
  }
  const flags =
    [...new Set([...row.values()].map(item => item.flag).filter(Boolean))].join(', ') || 'no flag';
  const scope =
    period +
    ', QPSD (13 November 2026, ' +
    flags +
    '). General government securities and loans only. These amount to ' +
    percent(coverage) +
    ' of reported ' +
    debt.year +
    ' public debt' +
    (screener ? ' against a 60% minimum.' : '.');
  return { share: soon / whole, year: Number(period.slice(0, 4)), scope };
}
const partial = new Map();
for (const [iso3, dates] of values) {
  const latest = [...dates.keys()]
    .filter(q => dates.get(q).size === components.length)
    .sort()
    .at(-1);
  if (!latest) {
    continue;
  }
  const observed = instrumentsAt(iso3, latest, true);
  if (observed && terms.has(iso3)) {
    partial.set(iso3, observed);
  }
}
const checks = [];
for (const [source, table] of [
  [ecb, allDebt],
  [wb, partial],
]) {
  for (const [iso3, { share, scope, year }] of table) {
    const years = 1 / share;
    const current = Number(terms.get(iso3).value);
    const off = years / current - 1;
    // Keep the original reviewer and date of d564f9b30. Only the precision and description have changed.
    checks.push({
      iso3,
      indicator: mean,
      category: '',
      check: 'second_source',
      second_source_id: source,
      second_year: year,
      second_value: years,
      difference_pct: 100 * off,
      result: Math.abs(off) <= 0.25 ? 'agrees' : 'differs_open',
      checked_by: 'researcher-1',
      checked_on: '2026-12-30',
      note:
        scope +
        ' ' +
        percent(share) +
        ' falls due within one year. Its reciprocal assumes constant renewals. It is an indirect comparison with the mean term of securities. The screen allows a 25% difference. Reproduced on 2 January 2027.',
    });
  }
}
assert.equal(allDebt.size, 22);
assert.equal(partial.size, 22);
const overlap = [...allDebt.keys()].filter(k => partial.has(k));
assert.deepEqual(overlap.sort(), ['BGR', 'DEU', 'ITA', 'LTU', 'MLT', 'ROU', 'SVK', 'SWE']);
assert.equal(new Set(checks.map(r => r.iso3)).size, 36);
assert.equal(checks.filter(c => c.result === 'agrees').length, 18);

const facts = [];
const shareChecks = [];
for (const [iso3, { share, scope, flag, year }] of allDebt) {
  facts.push({
    iso3,
    indicator: opening,
    category: '',
    value: share,
    unit: 'share',
    year,
    source_id: ecb,
    locator: scope + ' Original and longer debt with at most a year left, as a share of the total.',
    quality: flag === 'E' ? 'modelled' : 'measured',
    note: 'We spread this opening principal evenly over twelve months. The size of each monthly repayment is an estimate.',
  });
  const common = overlap.includes(iso3) ? instrumentsAt(iso3, '2025Q4', false) : undefined;
  const base = { iso3, indicator: opening, category: '', checked_by: 'lead', checked_on: date };
  if (common) {
    const off = common.share / share - 1;
    shareChecks.push({
      ...base,
      check: 'second_source',
      second_source_id: wb,
      second_value: common.share,
      second_year: year,
      difference_pct: 100 * off,
      result: Math.abs(off) <= 0.25 ? 'agrees' : 'differs_open',
      note:
        common.scope +
        ' ' +
        percent(common.share) +
        ' falls due in a year. A partial comparison for the same quarter with a 25% tolerance. Coverage differs.',
    });
  } else {
    shareChecks.push({
      ...base,
      check: 'range',
      result: 'no_second_source',
      note: 'Between zero and one. No matching second series in the two screened sets for this quarter.',
    });
  }
}
assert.equal(shareChecks.filter(r => r.check === 'second_source').length, 8);
const match = row => row.indicator === opening;
if (process.argv.includes('--verify')) {
  const stored = await records('checks');
  const same = (actual, expected) => {
    assert.equal(actual.length, expected.length);
    for (const row of expected) {
      const found = actual.find(
        r =>
          r.iso3 === row.iso3 &&
          (!row.check ||
            (r.check === row.check && r.second_source_id === (row.second_source_id ?? ''))),
      );
      assert.ok(found, row.iso3);
      for (const [key, val] of Object.entries(row)) {
        if (typeof val === 'number') {
          assert.ok(
            Math.abs(Number(found[key]) - val) < 1e-8,
            row.iso3 + ' ' + key + ' ' + found[key] + ' vs ' + val,
          );
        } else {
          assert.equal(found[key], val, row.iso3 + ' ' + key);
        }
      }
    }
  };
  same(original.filter(match), facts);
  same(
    stored.filter(r => match(r) && r.checked_by === 'lead'),
    shareChecks,
  );
  same(
    stored.filter(r => r.indicator === mean && [ecb, wb].includes(r.second_source_id)),
    checks,
  );
} else {
  await keepEach([
    { by: 'researcher-1', mine: r => r.indicator === mean, checks },
    { by: 'lead', mine: match, facts, checks: shareChecks },
  ]);
}
console.log(
  '44 comparisons in 36 countries, 8 overlaps, 18 inside and 26 outside. 22 opening schedules, 8 partial same-quarter comparisons.',
);
