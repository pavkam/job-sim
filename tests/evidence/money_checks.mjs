// Money facts (World Bank WDI): reread by our own fetch through Data360, and four indicators against IMF WEO as a second publisher.
// Usage: node tests/evidence/money_checks.mjs   Writes data/checks/economy_review.csv
import { readCsv, save, writeCsv, wdi, pool, getText } from './lib.mjs';
const facts = readCsv('data/facts/economy.csv').filter(f => f.source_id === 'wb_wdi_2');
const today = new Date().toISOString().slice(0, 10);
const codes = [...new Set(facts.map(f => f.locator))];
const wb = {};
const jobs = [];
for (const f of facts) {
  jobs.push(f);
}
await pool(jobs, 10, async f => {
  const key = f.locator + '|' + f.iso3;
  if (!(key in wb)) {
    wb[key] = null;
    wb[key] = await wdi(f.locator, f.iso3);
  }
});
const near = (mine, theirs) => {
  for (const k of [1, 100, 0.01]) {
    if (Math.abs(mine * k - theirs) <= Math.max(1e-6, Math.abs(theirs) * 1e-6)) {
      return k;
    }
  }
  return 0;
};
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
  const s = wb[f.locator + '|' + f.iso3];
  const v = s?.[f.year];
  if (v === undefined) {
    push(
      f,
      'source_reread',
      'wb_wdi_2',
      null,
      'differs_open',
      '',
      'No value for this country and year in a fresh read of ' + f.locator + ' through Data360.',
    );
  } else {
    const k = near(+f.value, v);
    push(
      f,
      'source_reread',
      'wb_wdi_2',
      v,
      k ? 'agrees' : 'differs_open',
      k ? '0' : (((+f.value - v) / v) * 100).toFixed(4),
      'Fresh read of ' +
        f.locator +
        ' through Data360 (separate fetch path), same year' +
        (k > 1 || k < 1 ? '; unit converted by a factor of ' + k : '') +
        '.',
    );
  }
}
// Second publisher: IMF WEO
const weo = {};
for (const ind of ['NGDPD', 'NGDP_RPCH', 'PCPIPCH', 'LP', 'GGX_NGDP', 'GGR_NGDP']) {
  const xml = await getText(
    'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.' +
      ind +
      '.A?startPeriod=2010&endPeriod=2025&format=sdmx-json',
  );
  weo[ind] = {};
  for (const m of xml.matchAll(/<Series COUNTRY="([A-Z]{3})"[^>]*>(.*?)<\/Series>/g)) {
    for (const o of m[2].matchAll(/<Obs TIME_PERIOD="(\d{4})" OBS_VALUE="([^"]+)"/g)) {
      weo[ind][m[1] + '|' + o[1]] = Number(o[2]);
    }
  }
}
const map = {
  gdp: ['NGDPD', 1, 10],
  gdp_growth: ['NGDP_RPCH', 0.01, 1],
  inflation: ['PCPIPCH', 0.01, 2],
  population: ['LP', 1, 5],
  government_spending: ['GGX_NGDP', 0.01, 3],
  tax_revenue: ['GGR_NGDP', 0.01, 3],
};
for (const f of facts) {
  const m = map[f.indicator];
  if (!m) {
    continue;
  }
  let w = weo[m[0]][f.iso3 + '|' + f.year];
  if (w === undefined) {
    push(
      f,
      'second_source',
      'imf_weo',
      null,
      'no_second_source',
      '',
      'IMF WEO ' + m[0] + ' has no value for this country and year.',
    );
    continue;
  }
  if (f.indicator === 'population') {
    const cand = [w, w * 1e6, w * 1e3];
    w = cand.reduce((b, c) => (Math.abs(c - +f.value) < Math.abs(b - +f.value) ? c : b));
  }
  const mine = +f.value / m[1];
  const pp =
    f.indicator === 'gdp' || f.indicator === 'population' ? ((mine - w) / w) * 100 : mine - w;
  const unit =
    f.indicator === 'gdp' || f.indicator === 'population'
      ? 'relative difference in percent'
      : 'difference in percentage points';
  push(
    f,
    'second_source',
    'imf_weo',
    w,
    Math.abs(pp) <= m[2] ? 'agrees' : 'differs_open',
    pp.toFixed(3),
    'IMF WEO ' +
      m[0] +
      ', same year, ' +
      unit +
      '. WEO is an estimate or projection for the latest year; tolerance ' +
      m[2] +
      '.',
  );
}
writeCsv(
  'data/checks/economy_review.csv',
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
console.warn(codes.length + ' indicator codes');
const bad = rows
  .filter(r => r.result === 'differs_open')
  .sort((a, b) => Math.abs(b.difference_pct) - Math.abs(a.difference_pct));
console.warn(
  bad
    .slice(0, 25)
    .map(r => [r.iso3, r.indicator, r.check, r.second_value, r.difference_pct].join(' '))
    .join('\n'),
);
await save();
