// Explains open differences of our own population checks with the UN World Population Prospects 2024 figures the review read (data/checks/economy_review_wpp.csv)
// as a third source: where the UN agrees with the World Bank value within 3 percent, the IMF figure is the odd one out.
// Writes data/checks/economy_explained.csv. Run: node scripts/data/economy_explain.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const parse = (l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((m) => (m[1] ?? '').replace(/^"|"$/g, '').replace(/""/g, '"'));
const rows = (f) => readFileSync(f, 'utf8').split('\n').slice(1).filter(Boolean).map(parse);
const wpp = new Map(rows('data/checks/economy_review_wpp.csv').filter((c) => c[1] === 'population').map((c) => [c[0], c]));
const out = [];
for (const c of rows('data/checks/economy.csv')) {
  if (c[1] !== 'population' || c[7] !== 'differs_open') {
    continue;
  }
  const w = wpp.get(c[0] ?? '');
  if (!w) {
    continue;
  }
  const imfDiff = c[6];
  if (w[7] === 'agrees') {
    out.push([c[0], 'population', '', 'second_source', 'un_wpp_2024', w[5], w[6], 'differs_explained', 'job-shock-research-2', today, 'The IMF figure differs by ' + imfDiff + '%, but the UN World Population Prospects 2024 (a third source) is within 3% of the World Bank value we use (' + w[6] + '%): the IMF figure is the odd one out'].map(q).join(','));
  } else {
    out.push([c[0], 'population', '', 'second_source', 'un_wpp_2024', w[5], w[6], 'differs_open', 'job-shock-research-2', today, 'The IMF figure differs by ' + imfDiff + '% and the UN World Population Prospects 2024 by ' + w[6] + '%: both other sources differ from the World Bank value, not resolved'].map(q).join(','));
  }
}
// GDP: the UN national accounts in national currency (2024) against the World Bank series, read by the review (data/checks/economy_review_gdp_un.csv)
const gun = new Map(rows('data/checks/economy_review_gdp_un.csv').filter((c) => c[1] === 'gdp').map((c) => [c[0], c]));
for (const c of rows('data/checks/economy.csv')) {
  const u = gun.get(c[0] ?? '');
  if (c[1] !== 'gdp' || c[7] !== 'differs_open' || !u) {
    continue;
  }
  if (u[7] === 'agrees') {
    out.push([c[0], 'gdp', '', 'second_source', 'un_sna_main_aggregates', u[5], u[6], 'differs_explained', 'job-shock-research-2', today, 'The IMF figure differs by ' + c[6] + '%, but the UN national accounts (a third source, in national currency, 2024) are within 2% of the World Bank series (' + u[6] + '%): the IMF figure is the odd one out'].map(q).join(','));
  } else {
    out.push([c[0], 'gdp', '', 'second_source', 'un_sna_main_aggregates', u[5], u[6], 'differs_open', 'job-shock-research-2', today, 'Three publishers give three values: the IMF differs from the World Bank by ' + c[6] + '% and the UN (national currency, 2024) by ' + u[6] + '% from the World Bank series. They differ in vintage, revisions or exchange rate used, and none is preferred'].map(q).join(','));
  }
}
// Sector value added: the review compared the sum of the 28 kinds of business with the UN total value added over GDP (data/checks/economy_review_totals.csv).
// For countries whose sectors are all medians of other countries (source ours_fill) the sum is the median total, 0.90 of GDP, while the UN total runs from 0.78 to 1.04 of GDP between countries.
// value added that the OECD supply-and-use table (DF_USEVA_T1600) does not assign to any activity (code _X), as a share of its total (_T), latest year
const unalloc = (iso) => {
  const t = new Map();
  for (const l of readFileSync('data/raw/economy/usev_b1g.csv', 'utf8').split('\n').slice(1)) {
    const x = l.split(',');
    if (x[2] === iso && (x[4] === '_T' || x[4] === '_X') && x[11] !== '') {
      t.set(x[10] + '|' + x[4], Number(x[11]));
    }
  }
  const years = [...t.keys()].filter((k) => k.endsWith('|_X')).map((k) => k.split('|')[0] ?? '').sort();
  const y = years[years.length - 1];
  return y === undefined ? undefined : (t.get(y + '|_X') ?? 0) / (t.get(y + '|_T') ?? 1);
};
const allFill = new Map();
for (const c of rows('data/facts/economy_sectors.csv')) {
  if (c[1] === 'sector_value_added') {
    allFill.set(c[0], (allFill.get(c[0]) ?? true) && c[6] === 'ours_fill');
  }
}
for (const c of rows('data/checks/economy_review_totals.csv')) {
  if (c[1] !== 'sector_value_added' || c[7] !== 'differs_open') {
    continue;
  }
  const xr = unalloc(c[0] ?? '');
  if (allFill.get(c[0] ?? '') !== true && xr !== undefined && Math.abs((xr * Number(c[5])) + Number(c[6])) < 0.01) {
    out.push([c[0], c[1], c[2], 'total', c[4], c[5], c[6], 'differs_explained', 'job-shock-research-2', today, 'The OECD supply-and-use table lists value added of ' + (xr * Number(c[5]) * 100).toFixed(1) + '% of GDP under "_X", not assigned to any kind of business: that is the gap between our sectors and the UN total'].map(q).join(','));
  }
  if (allFill.get(c[0] ?? '') === true) {
    out.push([c[0], c[1], c[2], 'total', c[4], c[5], c[6], 'differs_explained', 'job-shock-research-2', today, 'All 28 kinds of business of this country are medians of other countries, scaled to add up to 0.90 of GDP (the median of the countries with their own figures). The UN total value added is ' + c[5] + ' of GDP here: value added at basic prices leaves out taxes less subsidies on products, so the total runs from 0.78 to 1.04 of GDP between countries and a median cannot know where this country lies'].map(q).join(','));
  }
}
writeFileSync('data/checks/economy_explained.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + out.join('\n') + '\n');
console.log('rows', out.length, 'explained', out.filter((r) => r.includes('differs_explained')).length);
