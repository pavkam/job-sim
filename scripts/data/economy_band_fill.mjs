// Estimated shares by tenth of households for the places where the OECD has no measured figure, so that no screen is empty:
// - tax_share_by_band: the place's own income share of each tenth (income_share_by_band) times the median of (tax share / income share) over the measured countries
//   of the same income level (all measured countries if fewer than 4), scaled to add up to 1 (m_tax_progressivity).
// - wealth_share_by_band: the median share of each tenth over the measured countries of the same region and income level (else income level, else all), scaled to 1 (m_fill_median).
// Run after economy_income.mjs, economy_wealth.mjs and economy_fill.mjs. Writes data/facts/economy_band_fill.csv and data/checks/economy_band_fill.csv.
import { donors, median } from './lib/fill.mjs';
import { readFileSync, save, writeFileSync } from './lib/tables.mjs';

const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const parse = (l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((m) => (m[1] ?? '').replace(/^"|"$/g, '').replace(/""/g, '"'));
const bands = Array.from({ length: 10 }, (_, i) => 'd' + (i + 1));
const meta = new Map(readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => {
  const c = parse(l);
  return [c[0], { region: c[2], income: c[3] }];
}));
const get = (file, ind) => {
  const m = new Map(); // iso -> band -> value
  for (const l of readFileSync('data/facts/' + file, 'utf8').split('\n').slice(1)) {
    const c = parse(l);
    if (c[1] === ind && (c[2] ?? '') !== '') {
      (m.get(c[0] ?? '') ?? m.set(c[0] ?? '', new Map()).get(c[0] ?? '')).set(c[2] ?? '', Number(c[3]));
    }
  }
  return m;
};
const tax = get('economy_income.csv', 'tax_share_by_band');
const wealth = get('economy_wealth.csv', 'wealth_share_by_band');
const income = new Map();
for (const f of ['economy_pip.csv', 'economy_filled.csv']) {
  for (const [k, v] of get(f, 'income_share_by_band')) {
    if (!income.has(k)) {
      income.set(k, v);
    }
  }
}
const med = (a) => median(a) ?? 0;
const facts = [];
const checks = [];
const chk = (iso, ind, cat, check, res, note, sv = '', diff = '') => checks.push([iso, ind, cat, check, '', sv, diff, res, 'researcher-2', today, note].map(q).join(','));
// the shared four steps (lib/fill.mjs) over countries with a measured figure; entries are [iso, figures of that country]
const pick = (entries, iso) => {
  const r = donors(iso, new Map(entries.map(([c]) => [c, 0])), meta);
  const ids = new Set(r.d.map((x) => x.c));
  return { d: entries.filter(([c]) => ids.has(c)), label: r.label };
};
let nTax = 0;
let nWealth = 0;
for (const [iso] of [...meta].sort()) {
  const inc = income.get(iso);
  if (!inc || bands.some((b) => inc.get(b) === undefined)) {
    continue;
  }
  if (!tax.has(iso)) {
    const ratios = [...tax].filter(([c]) => income.has(c) && meta.has(c)).map(([c, t]) => [c, bands.map((b) => (t.get(b) ?? 0) / (income.get(c)?.get(b) ?? 1))]);
    const { d: use, label } = pick(ratios, iso);
    const raw = bands.map((b, i) => (inc.get(b) ?? 0) * med(use.map(([, r]) => r[i] ?? 0)));
    const tot = raw.reduce((p, c) => p + c, 0);
    if (tot > 0) {
      bands.forEach((b, i) => {
        facts.push([iso, 'tax_share_by_band', b, +((raw[i] ?? 0) / tot).toPrecision(5), 'share', 2025, 'ours_fill', 'Income share of this tenth times the median of (income tax share / income share) over ' + use.length + ' measured countries, ' + label, 'estimated', 'm_tax_progressivity', 'Income and wealth taxes only. Estimated: the country has no measured figure'].map(q).join(','));
        chk(iso, 'tax_share_by_band', b, 'second_source', 'no_second_source', 'Estimated from other countries');
        chk(iso, 'tax_share_by_band', b, 'total', 'agrees', 'Scaled to add up to 1', '1', '0');
      });
      nTax++;
    }
  }
  if (!wealth.has(iso)) {
    const { d, label } = pick([...wealth], iso);
    const raw = bands.map((b) => med(d.map(([, w]) => w.get(b) ?? 0)));
    const tot = raw.reduce((p, c) => p + c, 0);
    if (tot > 0 && d.length > 0) {
      bands.forEach((b, i) => {
        facts.push([iso, 'wealth_share_by_band', b, +((raw[i] ?? 0) / tot).toPrecision(5), 'share', 2025, 'ours_fill', 'Median share of this tenth over ' + d.length + ' measured countries: ' + label, 'estimated', 'm_fill_median', 'Estimated: the country has no measured figure. Wealth is usually more concentrated than the median of the rich countries that publish it shows in poorer countries'].map(q).join(','));
        chk(iso, 'wealth_share_by_band', b, 'second_source', 'no_second_source', 'Estimated from other countries');
        chk(iso, 'wealth_share_by_band', b, 'total', 'agrees', 'Scaled to add up to 1', '1', '0');
      });
      nWealth++;
    }
  }
}
// income_source_by_band: median of each share (tenth|source) over the measured countries of the same income level, scaled so each tenth adds up to 1 (m_fill_median)
const SRC = ['wages', 'self_employment', 'capital', 'benefits'];
const src = new Map();
for (const l of readFileSync('data/facts/economy_income.csv', 'utf8').split('\n').slice(1)) {
  const c = parse(l);
  if (c[1] === 'income_source_by_band') {
    (src.get(c[0] ?? '') ?? src.set(c[0] ?? '', new Map()).get(c[0] ?? '')).set(c[2] ?? '', Number(c[3]));
  }
}
let nSrc = 0;
for (const [iso] of [...meta].sort()) {
  if (src.has(iso) || !income.has(iso)) {
    continue;
  }
  // a country whose own business is only known in one sum with rent (USA) can't say how large each of them is
  const { d: use, label } = pick([...src].filter(([, v]) => bands.every((b) => SRC.every((s) => v.has(b + '|' + s)))), iso);
  for (const b of bands) {
    const raw = SRC.map((s) => med(use.map(([, v]) => v.get(b + '|' + s) ?? 0)));
    const tot = raw.reduce((p, c) => p + c, 0);
    SRC.forEach((s, i) => {
      facts.push([iso, 'income_source_by_band', b + '|' + s, +((raw[i] ?? 0) / tot).toPrecision(5), 'share', 2025, 'ours_fill', 'Median over ' + use.length + ' measured countries: ' + label, 'estimated', 'm_fill_median', 'Estimated: the OECD has no figure for this country'].map(q).join(','));
      chk(iso, 'income_source_by_band', b + '|' + s, 'second_source', 'no_second_source', 'Estimated from other countries');
    });
  }
  nSrc++;
}
console.log('income source countries', nSrc);
writeFileSync('data/facts/economy_band_fill.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_band_fill.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('tax countries', nTax, 'wealth countries', nWealth);
await save();
