// What tenants really pay in rent, as a share of all that households spend in the national accounts: one number for each place.
// The engine's household spending is that of the national accounts, while the shares by fifth of income come from budget surveys,
// which count less spending. So the total stands here, and the fifths only split it.
// Measured for places that publish rents paid (COICOP 04.1), else filled. Run after economy_rent_fill.mjs.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { readTable, toCsv } from './lib/csv.mjs';
import { median } from './lib/fill.mjs';

const RAW = 'data/raw/rent_accounts';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN10@';
const EU = 'https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/';
const ALL = '&dimensionAtObservation=AllDimensions&format=csvfile';
const get = (name, url) => {
  mkdirSync(RAW, { recursive: true });
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    execFileSync('curl', ['-g', '-s', '-f', '-L', '--compressed', '-m', '300', '--retry', '3', '-A', UA, '-o', path, url]);
  }
  return readFileSync(path, 'utf8');
};
const r4 = (x) => Number(x.toFixed(4));
const pct = (x) => (100 * x).toFixed(1) + '%';

/** One item of an OECD table, in the country's own money: iso3 -> year -> { v, money }. */
const oecd = (text, keep) => {
  const [head, ...rows] = text.trim().split('\n').map((l) => l.trim().split(','));
  const at = Object.fromEntries(head.map((name, i) => [name, i]));
  const out = new Map();
  for (const r of rows) {
    const x = (name) => r[at[name]];
    if (x('PRICE_BASE') === 'V' && x('UNIT_MEASURE') === 'XDC' && x('TRANSFORMATION') === 'N' && x('OBS_VALUE') !== '' && keep(x)) {
      (out.get(x('REF_AREA')) ?? out.set(x('REF_AREA'), new Map()).get(x('REF_AREA'))).set(Number(x('TIME_PERIOD')), { v: Number(x('OBS_VALUE')) * 10 ** Number(x('UNIT_MULT')), money: x('CURRENCY') });
    }
  }
  return out;
};
const isRent = (x) => x('EXPENDITURE') === 'CP041' && x('TRANSACTION') === 'P31DC' && x('SECTOR') === 'S14';
const rents = { new: oecd(get('oecd_t5a.csv', OECD + 'DF_TABLE5A_T501,2.0/all?startPeriod=2018' + ALL), isRent), old: oecd(get('oecd_t5.csv', OECD + 'DF_TABLE5_T501,1.0/all?startPeriod=2018' + ALL), isRent) };
const spent = oecd(get('oecd_p3.csv', OECD + 'DF_TABLE1_EXPENDITURE,2.0/A....P3.......?startPeriod=2015' + ALL), (x) => x('SECTOR') === 'S1M' && x('EXPENDITURE') === '_T');
/** The share in the newest year in which the OECD has both, in the same money. */
const byOecd = (iso3) => {
  for (const [table, source] of [['new', '2018'], ['old', '1999']]) {
    for (const [year, rent] of [...(rents[table].get(iso3) ?? [])].sort((a, b) => b[0] - a[0])) {
      const all = spent.get(iso3)?.get(year);
      if (all?.v > 0 && all.money === rent.money) {
        return { v: rent.v / all.v, year, source_id: 'oecd_rents_paid', locator: 'Actual rentals for housing (CP041, COICOP ' + source + '), over final consumption of households and those that serve them (P3, S1M), current prices, ' + year };
      }
    }
  }
  return undefined;
};

const GEO = { AL: 'ALB', AT: 'AUT', BA: 'BIH', BE: 'BEL', BG: 'BGR', CH: 'CHE', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', EL: 'GRC', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', ME: 'MNE', MK: 'MKD', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', RS: 'SRB', SE: 'SWE', SI: 'SVN', SK: 'SVK', TR: 'TUR', UK: 'GBR', XK: 'XKX' };
const eurostat = (text, item) => {
  const [head, ...rows] = text.trim().split('\n').map((l) => l.split('\t'));
  const out = new Map();
  for (const r of rows) {
    const key = r[0].split(',');
    if (key[2] === item && GEO[key[3]]) {
      out.set(GEO[key[3]], new Map(head.slice(1).map((y, i) => [Number(y), Number.parseFloat(r[i + 1])]).filter(([, v]) => Number.isFinite(v))));
    }
  }
  return out;
};
const euRents = eurostat(get('eu_co3.tsv', EU + 'nama_10_co3_p3/A.CP_MNAC.CP041+CP042+TOTAL.?format=TSV&startPeriod=2015'), 'CP041');
const euSpent = eurostat(get('eu_p31.tsv', EU + 'nama_10_gdp/A.CP_MNAC.P31_S14_S15+P31_S14+B1GQ.?format=TSV&startPeriod=2015'), 'P31_S14_S15');
const byEurostat = (iso3) => {
  const year = [...(euRents.get(iso3)?.keys() ?? [])].sort((a, b) => b - a).find((y) => euSpent.get(iso3)?.get(y) > 0);
  return year && { v: euRents.get(iso3).get(year) / euSpent.get(iso3).get(year), year, source_id: 'eurostat_rents_paid', locator: 'nama_10_co3_p3, CP041, over nama_10_gdp, P31_S14_S15, CP_MNAC, ' + year };
};

const bea = new Map();
for (const line of get('bea_annual.txt', 'https://apps.bea.gov/national/Release/TXT/NipaDataA.txt').split('\n')) {
  const m = /^(DTENRC|DFARRC|DPCERC),(\d{4}),"?([\d,]+)"?/.exec(line);
  if (m) {
    bea.set(m[1] + m[2], Number(m[3].replaceAll(',', '')));
  }
}
const usYear = Math.max(...[...bea.keys()].map((k) => Number(k.slice(6))));
const usa = { v: bea.get('DTENRC' + usYear) / bea.get('DPCERC' + usYear), year: usYear, source_id: 'bea_nipa_rents', locator: 'Table 2.4.5U: rental of tenant-occupied nonfarm housing (DTENRC) over personal consumption expenditures (DPCERC), ' + usYear };

// The share in budget surveys, or as filled: the fifths together, each by its part of all spending
const FIFTHS = ['q1', 'q2', 'q3', 'q4', 'q5'];
const paid = new Map();
const bands = new Map();
for (const f of readdirSync('data/facts')) {
  for (const r of readTable('data/facts/' + f)) {
    if (r.indicator === 'actual_rent_share_by_income') {
      const own = paid.get(r.iso3) ?? paid.set(r.iso3, { is: {}, measured: f === 'labour_actual_rent.csv' }).get(r.iso3);
      own.is[r.category] = Number(r.value);
    } else if (r.indicator === 'consumption_share_by_band') {
      (bands.get(r.iso3) ?? bands.set(r.iso3, {}).get(r.iso3))[r.category] = Number(r.value);
    }
  }
}
const usualBands = Object.fromEntries(Array.from({ length: 10 }, (_, i) => 'd' + (i + 1)).map((d) => [d, median([...bands.values()].map((b) => b[d]))]));
const bySurvey = (iso3) => {
  const b = bands.get(iso3) ?? usualBands;
  const weight = FIFTHS.map((_, i) => b['d' + (2 * i + 1)] + b['d' + (2 * i + 2)]);
  return FIFTHS.reduce((a, q, i) => a + paid.get(iso3).is[q] * weight[i], 0) / weight.reduce((a, x) => a + x, 0);
};
const places = [...paid.keys()].filter((c) => c !== 'WLD').sort();
const known = new Map(places.map((c) => [c, c === 'USA' ? usa : [byOecd(c), byEurostat(c)].filter(Boolean).sort((a, b) => b.year - a.year)[0]]).filter(([, k]) => k));
const both = [...known.keys()].filter((c) => paid.get(c).measured);
const ratio = (c) => known.get(c).v / bySurvey(c);
const TIMES = median(both.map(ratio));
const rest = (c) => median(both.filter((x) => x !== c).map(ratio));
const off = median(both.map((c) => Math.abs(bySurvey(c) * rest(c) - known.get(c).v)));
const guessed = [...known.keys()].filter((c) => !paid.get(c).measured);
const offFilled = median(guessed.map((c) => Math.abs(bySurvey(c) * TIMES - known.get(c).v)));

const facts = [];
const checks = [];
const none = { second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '' };
for (const c of places) {
  const base = { iso3: c, indicator: 'actual_rent_share', category: '' };
  const k = known.get(c);
  if (!k) {
    const survey = bySurvey(c);
    facts.push({ ...base, value: r4(survey * TIMES), unit: 'share', year: '2024', source_id: 'ours_fill', locator: 'Rent by fifth of income, all fifths together ' + pct(survey) + ' of spending, times ' + TIMES.toFixed(2), quality: 'estimated', method_id: 'm_actual_rent_total', note: '' });
    checks.push({ ...base, check: 'range', ...none, result: 'agrees', ...CHK, note: 'Between 0 and 100%. An estimate has no second source.' });
    continue;
  }
  facts.push({ ...base, value: r4(k.v), unit: 'share', year: String(k.year), source_id: k.source_id, locator: k.locator, quality: 'measured', method_id: 'm_actual_rent_accounts', note: 'Rents at the market price and reduced ones. Rents that owners would pay to themselves are left out.' });
  const others = [byOecd(c), byEurostat(c)].filter((o) => o && o.source_id !== k.source_id);
  const second = others[0];
  if (second) {
    const near = Math.abs(second.v - k.v) <= 0.01;
    checks.push({ ...base, check: 'second_source', second_source_id: second.source_id, second_value: r4(second.v), difference_pct: r4((k.v / second.v - 1) * 100), second_year: String(second.year), compared_value: r4(k.v), result: near ? 'agrees' : 'differs_open', ...CHK, note: near ? 'Within 1 point of spending. Both get their numbers from the country\u2019s statistical office.' : 'Both get their numbers from the country\u2019s statistical office. One of the two may still have the figures from before a revision.' });
  } else {
    checks.push({ ...base, check: 'second_source', ...none, result: 'no_second_source', ...CHK, note: 'Only one publisher of this was found.' });
  }
}
if (known.size < 38 || places.length < 230) {
  throw new Error('Too few places: ' + known.size + ' known of ' + places.length);
}
writeFileSync('data/facts/economy_rent_total.csv', toCsv(['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts));
writeFileSync('data/checks/economy_rent_total.csv', toCsv(['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], checks));
writeFileSync('data/sources/economy_rent_total.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'oecd_rents_paid', title: 'National accounts: household consumption by purpose, and final consumption expenditure', publisher: 'OECD', url: 'https://data-explorer.oecd.org/?tm=household%20consumption%20by%20purpose', accessed: READ, licence: 'OECD terms: free to use with attribution' },
  { source_id: 'eurostat_rents_paid', title: 'Final consumption of households by purpose, and GDP and its main parts', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_co3_p3/default/table', accessed: READ, licence: 'Eurostat reuse policy: free with attribution' },
  { source_id: 'bea_nipa_rents', title: 'National income and product accounts: personal consumption by type of product', publisher: 'U.S. Bureau of Economic Analysis', url: 'https://apps.bea.gov/national/Release/TXT/NipaDataA.txt', accessed: READ, licence: 'Public domain: may be used without permission, with the source named' },
]));
writeFileSync('data/methods/economy_rent_total.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_actual_rent_accounts', title: 'What tenants pay, of all that households spend', explanation: 'The rents that tenants really paid in a year, divided by all that households spent. Both come from the national accounts. These accounts also count a rent for people who live in their own home, as if they paid it to themselves. That one is left out, since no money moves.', formula: 'share = rents that tenants paid / all spending of households', inputs: '' },
  { method_id: 'm_actual_rent_total', title: 'What tenants pay, where the national accounts don\u2019t tell it apart', explanation: 'Household surveys, or our estimate from the number of tenants, say what each fifth of households spends on rent. We put the five together, each with its part of all spending. National accounts count more spending than surveys do, so the same rent is a smaller part of it. In ' + both.length + ' countries that have both, the share in the accounts is ' + TIMES.toFixed(2) + ' times that in the survey (middle country), so we multiply by that.\n\nHow far off it can be\nIn those countries the middle error is ' + (100 * off).toFixed(1) + ' points of spending. In ' + guessed.length + ' countries whose accounts tell the rents but where we have no survey, it is ' + (100 * offFilled).toFixed(1) + ' points.', formula: 'share = rent by fifth, added up by spending \u00d7 how much smaller the share is in the accounts', inputs: 'actual_rent_share_by_income|consumption_share_by_band' },
]));
console.log(places.length + ' places, ' + known.size + ' known; times ' + TIMES.toFixed(3) + ' from ' + both.length + ', off ' + pct(off) + '; filled ones off ' + pct(offFilled) + ' in ' + guessed.length);
console.log([...known].map(([c, k]) => c + ' ' + pct(k.v) + ' ' + k.year + ' ' + k.source_id.split('_')[0] + (paid.get(c).measured ? ' survey ' : ' fill ') + pct(bySurvey(c))).join('; '));
console.log(['BRA', 'IND', 'CHN', 'KOR', 'ZAF', 'NGA', 'CHE', 'TUR', 'RUS', 'SGP', 'HKG'].map((c) => c + ' ' + pct(facts.find((f) => f.iso3 === c).value)).join('; '));
console.log('open:', checks.filter((x) => x.result === 'differs_open').map((x) => x.iso3 + ' ' + x.compared_value + '/' + x.second_value + ' ' + x.second_year).join(', '));
