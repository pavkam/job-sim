/**
 * The long run of effects that were measured in a slump: what is left for good, what waits and comes back, and how fast.
 * Investment of businesses (all fixed assets less dwellings, Eurostat nama_10_an6) against GDP (nama_10_gdp), both in
 * chain-linked volumes, within each of the European countries, 1995-2024, also with bad loans beside GDP (World Bank
 * FB.AST.NPER.ZS). And, as a second reading for docs/research/buys.md, each kind of household spending against all of it
 * (nama_10_co3_p3), printed only.
 * Writes data/effects/labour_longrun.csv.
 * Run: node scripts/data/labour_longrun.mjs  (RESUME=1 reuses data/raw/longrun/)
 */
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/longrun';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const EU = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const years = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => '&time=' + (a + i)).join('');
const FILES = {
  'an6.json': EU + 'nama_10_an6?format=JSON&lang=EN&unit=CLV10_MNAC&asset10=N11G&asset10=N111G' + years(1995, 2024),
  'gdp.json': EU + 'nama_10_gdp?format=JSON&lang=EN&unit=CLV10_MNAC&na_item=B1GQ' + years(1995, 2024),
  'co3.json': EU + 'nama_10_co3_p3?format=JSON&lang=EN&unit=CLV10_MNAC' + years(1995, 2024),
  'npl.json': 'https://api.worldbank.org/v2/country/all/indicator/FB.AST.NPER.ZS?format=json&per_page=20000&date=1995:2024',
};
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '600', '-A', UA, '-o', RAW + '/' + name, url]);
  }
}
const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const r2 = (v) => Math.round(v * 100) / 100;
/** A JSON-stat value by codes; a dimension of one value may be left out. */
function reader(name) {
  const j = JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
  const at = (codes) => {
    let k = 0;
    for (let i = 0; i < j.id.length; i++) {
      const v = codes[j.id[i]] === undefined && j.size[i] === 1 ? 0 : j.dimension[j.id[i]].category.index[codes[j.id[i]]];
      if (v === undefined) {
        return undefined;
      }
      k = k * j.size[i] + v;
    }
    return j.value[String(k)];
  };
  return { at, geos: Object.keys(j.dimension.geo.category.index) };
}
const an6 = reader('an6.json');
const gdp = reader('gdp.json');

/** Log of what moves and of what moves it, by country and year. */
function seriesOf(value, driver) {
  const out = {};
  for (const g of an6.geos.filter((x) => !/^(EU|EA)/.test(x))) {
    const list = [];
    for (let y = 1995; y <= 2024; y++) {
      const [v, x] = [value(g, String(y)), driver(g, String(y))];
      if (Number.isFinite(v) && Number.isFinite(x) && v > 0 && x > 0) {
        list.push({ y, lv: Math.log(v), lx: Math.log(x) });
      }
    }
    if (list.length >= 12) {
      out[g] = list;
    }
  }
  return out;
}

function invert(a) {
  const n = a.length;
  const m = a.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(m[k][i]) > Math.abs(m[p][i])) {
        p = k;
      }
    }
    [m[i], m[p]] = [m[p], m[i]];
    const d = m[i][i];
    for (let j = 0; j < 2 * n; j++) {
      m[i][j] /= d;
    }
    for (let k = 0; k < n; k++) {
      if (k !== i) {
        const f = m[k][i];
        for (let j = 0; j < 2 * n; j++) {
          m[k][j] -= f * m[i][j];
        }
      }
    }
  }
  return m.map((r) => r.slice(n));
}

/**
 * log value = country mean + long x log driver + wait x (log driver - its slow average), where the average closes 1/years of
 * its gap each year. Country means out, errors clustered by country. The first three years only start the average.
 */
function fit(series, years, extra, skipYears = []) {
  const obs = [];
  for (const [g, list] of Object.entries(series)) {
    let average = list[0].lx;
    const own = [];
    list.forEach((r, k) => {
      average += (r.lx - average) / years;
      const more = extra ? extra(g, r.y) : 0;
      if (k >= 3 && Number.isFinite(more) && !skipYears.includes(r.y)) {
        own.push({ g, v: r.lv, x: extra ? [r.lx, r.lx - average, more] : [r.lx, r.lx - average] });
      }
    });
    if (own.length < 2) {
      continue;
    }
    const mv = own.reduce((s, r) => s + r.v, 0) / own.length;
    const mx = own[0].x.map((_, i) => own.reduce((s, r) => s + r.x[i], 0) / own.length);
    obs.push(...own.map((r) => ({ g, v: r.v - mv, x: r.x.map((v, i) => v - mx[i]) })));
  }
  const p = obs[0].x.length;
  const P = Array.from({ length: p }, (_, i) => i);
  const xx = P.map((i) => P.map((j) => obs.reduce((s, r) => s + r.x[i] * r.x[j], 0)));
  const xy = P.map((i) => obs.reduce((s, r) => s + r.x[i] * r.v, 0));
  const inv = invert(xx);
  const b = inv.map((r) => r.reduce((s, v, j) => s + v * xy[j], 0));
  let sse = 0;
  const score = {};
  for (const r of obs) {
    const e = r.v - r.x.reduce((s, v, i) => s + v * b[i], 0);
    sse += e * e;
    const s = (score[r.g] ??= Array(p).fill(0));
    r.x.forEach((v, i) => (s[i] += v * e));
  }
  const meat = P.map((i) => P.map((j) => Object.values(score).reduce((t, s) => t + s[i] * s[j], 0)));
  const groups = Object.keys(score).length;
  const c = (groups / (groups - 1)) * ((obs.length - 1) / (obs.length - p));
  const se = P.map((i) => Math.sqrt(c * P.reduce((s, k) => s + inv[i][k] * P.reduce((t, l) => t + meat[k][l] * inv[l][i], 0), 0)));
  return { years, long: b[0], wait: b[1], extra: b[2], seLong: se[0], seWait: se[1], seExtra: se[2], sse, n: obs.length, groups };
}
/** The speed that fits best among 2 to 15 years, and the speeds within 1% of it. */
function bestOf(series, extra, skipYears) {
  const all = [2, 3, 4, 5, 6, 7, 8, 10, 12, 15].map((y) => fit(series, y, extra, skipYears));
  const best = all.reduce((a, s) => (s.sse < a.sse ? s : a));
  const close = all.filter((s) => s.sse <= best.sse * 1.01).map((s) => s.years);
  return { ...best, low: Math.min(...close), high: Math.max(...close) };
}

const businessSeries = seriesOf(
  (g, t) => an6.at({ geo: g, time: t, asset10: 'N11G' }) - an6.at({ geo: g, time: t, asset10: 'N111G' }),
  (g, t) => gdp.at({ geo: g, time: t }),
);
const invest = bestOf(businessSeries);
console.log('investment', JSON.stringify(invest));
// The same with bad loans beside GDP, at the speed found above, so that what banks hold back is not counted twice
const [, npl] = JSON.parse(readFileSync(RAW + '/npl.json', 'utf8'));
const badLoans = {};
for (const r of npl) {
  if (r.value !== null) {
    (badLoans[r.country.id] ??= {})[r.date] = r.value / 100;
  }
}
const ISO2 = { EL: 'GR', UK: 'GB' };
const loansOf = (g, y) => badLoans[ISO2[g] ?? g]?.[String(y)];
const withLoans = fit(businessSeries, invest.years, loansOf);
const withoutLoans = fit(businessSeries, invest.years, (g, y) => (Number.isFinite(loansOf(g, y)) ? 0 : NaN));
console.log('investment with bad loans', JSON.stringify({ withLoans, sameYearsWithout: { long: withoutLoans.long, wait: withoutLoans.wait } }));

// Second reading for docs/research/buys.md: each kind of household spending against all of it, without 2020 and 2021
const co3 = reader('co3.json');
const KINDS = {
  food_home: ['CP011', 'CP012'],
  eat_out: ['CP111'],
  travel: ['CP096', 'CP112', 'CP073'],
  leisure: ['CP094'],
  care: ['CP124'],
  rent: ['CP041', 'CP042'],
  energy: ['CP045'],
  home_repair: ['CP043'],
  goods_everyday: ['CP021', 'CP031', 'CP032', 'CP054', 'CP055', 'CP061', 'CP093', 'CP095'],
  goods_durable: ['CP051', 'CP052', 'CP053', 'CP071', 'CP082', 'CP091', 'CP092', 'CP123'],
};
for (const [kind, codes] of Object.entries(KINDS)) {
  const s = bestOf(
    seriesOf(
      (g, t) => codes.reduce((sum, c) => sum + (co3.at({ geo: g, time: t, coicop: c }) ?? NaN), 0),
      (g, t) => co3.at({ geo: g, time: t, coicop: 'TOTAL' }),
    ),
    undefined,
    [2020, 2021],
  );
  console.log('spending ' + kind + ': for good ' + r2(s.long) + ' (' + r2(s.seLong) + '), waits ' + r2(s.wait) + ' (' + r2(s.seWait) + '), ' + s.years + ' years (' + s.low + '-' + s.high + '), ' + s.groups + ' countries');
}
const SOURCES = 'eurostat_nama_an6|eurostat_nama';
const effects = [
  ['investment_response_long', 'gdp', 'investment', 'elasticity', r2(invest.long), r2(invest.long - 2 * invest.seLong), r2(invest.long + 2 * invest.seLong), q('% less investment of businesses per 1% less GDP, for good'), invest.years * 12, 'WLD', SOURCES, q('Our calculation (scripts/data/labour_longrun.mjs): investment of businesses (all fixed assets less dwellings, nama_10_an6 N11G less N111G, chain-linked volumes) on GDP (nama_10_gdp B1GQ, chain-linked volumes) and on how far GDP stands from its own slow average, within each of ' + invest.groups + ' European countries, ' + invest.n + ' country years 1998-2024: ' + r2(invest.long) + ' for good (standard error ' + r2(invest.seLong) + ') and ' + r2(invest.wait) + ' more while GDP stands below its slow average (standard error ' + r2(invest.seWait) + '). The average that fits best closes its gap over ' + invest.years + ' years (' + invest.low + ' to ' + invest.high + ' fit within 1% as well). Low and high: two standard errors'), 'medium', q('What is left for good when GDP stays lower: firms need fewer machines and buildings, about in step with what they make. The slump value investment_response fades to it over lag_months; at first both parts together are about ' + r2(invest.long + invest.wait) + ', above the 1.5 that the model takes. Investment here includes the state’s own (roads, schools); dwellings are construction_cut_homes_*.')],
  ['investment_response_wait', 'gdp', 'investment', 'elasticity', r2(withLoans.wait), r2(withLoans.wait - 2 * withLoans.seWait), r2(withLoans.wait + 2 * withLoans.seWait), q('% less investment of businesses per 1% that GDP stands below its own slow average, over and above investment_response_long'), invest.years * 12, 'WLD', SOURCES + '|wb_npl_gdp', q('Our calculation, as investment_response_long, with bad loans of banks (World Bank FB.AST.NPER.ZS) beside GDP, ' + withLoans.groups + ' countries, ' + withLoans.n + ' country years 2000-2024: ' + r2(withLoans.wait) + ' (standard error ' + r2(withLoans.seWait) + '); without bad loans in the same years ' + r2(withoutLoans.wait) + '. Bad loans themselves ' + r2(withLoans.extra) + ' per 1 of their share (standard error ' + r2(withLoans.seExtra) + '). Low and high: two standard errors, as for a 95% confidence interval'), 'low', q('The part of investment that waits: firms put off machines and buildings while sales are below what they had come to expect, and buy them later. Fades over lag_months. Measured with bad loans held apart, so that the model’s own credit_tightening is not counted twice.')],
];
writeFileSync('data/effects/labour_longrun.csv', 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note\n' + effects.map((e) => e.join(',')).join('\n') + '\n');
console.log(effects.map((e) => e.slice(0, 9).join(' ')).join('\n'));
await save();
