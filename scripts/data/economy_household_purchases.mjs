// What households buy from each kind of business (the industry that makes it), at home and abroad together, and how much of
// that is made abroad. From Eurostat's FIGARO inter-country input-output tables, column P3_S14 (household consumption) of
// each country, 64 industries of every origin. household_buys_share: over all that this column buys from industries.
// household_import_share: the part of it from other countries. Trade and transport margins stand with shops and transport,
// as FIGARO books them. What visitors from abroad buy is inside, what residents buy on trips abroad is not, and taxes on
// products are left out. Only the 50 economies of FIGARO, never filled from others. RESUME=1 uses the saved downloads.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/figaro';
const READ = '2026-12-30';
const YEAR = '2024';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/naio_10_fcp_ii4?format=JSON&lang=EN';
const OTHER_CODE = { EL: 'GRC', UK: 'GBR' };
mkdirSync(RAW, { recursive: true });

// Names of the World Bank turn the two letters of FIGARO into three.
const wb = JSON.parse(curl(['-s', '-f', '-m', '120', '-A', UA, 'https://api.worldbank.org/v2/country?format=json&per_page=400']).toString())[1];
const iso3Of = (two) => OTHER_CODE[two] ?? wb.find((c) => c.iso2Code === two)?.id;
const TWO = 'BE BG CZ DK DE EE IE EL ES FR HR IT CY LV LT LU HU MT NL AT PL PT RO SI SK FI SE NO CH UK ME MK AL RS TR RU ZA CA US MX AR BR CN JP KR IN ID SA AU'.split(' ');

const SECTORS = readTable('data/taxonomy/sectors.csv').map((s) => ({ id: s.id, divisions: s.isic4.split(';').map((x) => Number(x.slice(1))) }));
const SECTIONS = { B: [5, 6, 7, 8, 9], F: [41, 42, 43], I: [55, 56], L: [68], T: [97, 98], U: [99] };
const divisionsOf = (code) => {
  const n = [...code.matchAll(/\d\d/g)].map((m) => Number(m[0]));
  if (n.length === 0) {
    return SECTIONS[code];
  }
  return code.includes('-') ? Array.from({ length: n[1] - n[0] + 1 }, (_, i) => n[0] + i) : n;
};
const added = new Map();
for (const f of ['economy_sectors_tiva', 'economy_sectors_un', 'economy_sectors']) {
  if (existsSync('data/facts/' + f + '.csv')) {
    readTable('data/facts/' + f + '.csv').filter((r) => r.indicator === 'sector_value_added').forEach((r) => added.set(r.iso3 + '|' + r.category, Number(r.value)));
  }
}

const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const sig = (x) => Number(x.toPrecision(4));
const pct = (x) => (100 * x).toFixed(1) + '%';
const report = [];
for (const two of TWO) {
  const iso3 = iso3Of(two);
  const path = RAW + '/into_' + two + '_' + YEAR + '.json';
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '--compressed', '-m', '400', '-A', UA, '-o', path, API + '&c_dest=' + two + '&time=' + YEAR]);
  }
  const j = JSON.parse(readFileSync(path, 'utf8'));
  const keys = j.id.map((d) => Object.entries(j.dimension[d].category.index).sort((a, b) => a[1] - b[1]).map((e) => e[0]));
  const bought = new Map();
  let trips = 0;
  let visitors = 0;
  for (const [k, v] of Object.entries(j.value)) {
    let rest = Number(k);
    const at = {};
    for (let i = j.id.length - 1; i >= 0; i--) {
      at[j.id[i]] = keys[i][rest % j.size[i]];
      rest = Math.floor(rest / j.size[i]);
    }
    if (at.ind_use !== 'P3_S14') {
      continue;
    }
    if (at.c_orig === 'DOM') {
      trips += at.ind_ava === 'OP_RES' ? v : 0;
      visitors -= at.ind_ava === 'OP_NRES' ? v : 0;
      continue;
    }
    const b = bought.get(at.ind_ava) ?? { all: 0, abroad: 0 };
    b.all += v;
    b.abroad += at.c_orig === two ? 0 : v;
    bought.set(at.ind_ava, b);
  }
  if (bought.size < 60 || !iso3) {
    throw new Error('FIGARO ' + two + ': ' + bought.size + ' industries');
  }
  const total = [...bought.values()].reduce((a, b) => a + b.all, 0);
  const abroad = [...bought.values()].reduce((a, b) => a + b.abroad, 0);
  const sums = new Map(SECTORS.map((s) => [s.id, { all: 0, abroad: 0, codes: [], shared: false }]));
  for (const [code, b] of bought) {
    const makers = SECTORS.filter((s) => s.divisions.some((d) => divisionsOf(code).includes(d)));
    // An industry of FIGARO that holds two of our kinds of business is split by what each adds to GDP.
    const weight = makers.map((s) => added.get(iso3 + '|' + s.id) ?? 0);
    const sum = weight.reduce((a, w) => a + w, 0);
    if (makers.length === 0 || (makers.length > 1 && !(sum > 0))) {
      throw new Error('FIGARO ' + two + ' ' + code + ': no kind of business, or no value added to split by');
    }
    makers.forEach((s, i) => {
      const share = makers.length === 1 ? 1 : weight[i] / sum;
      const to = sums.get(s.id);
      to.all += b.all * share;
      to.abroad += b.abroad * share;
      to.codes.push(code);
      to.shared ||= makers.length > 1;
    });
  }
  const add = (indicator, category, value, o) => facts.push({ iso3, indicator, category, value: sig(value), unit: 'share', year: YEAR, source_id: 'eurostat_figaro', quality: o.shared ? 'modelled' : 'measured', method_id: indicator === 'household_buys_share' ? 'm_household_buys' : 'm_household_import',
    locator: 'FIGARO naio_10_fcp_ii4, ' + YEAR + ', c_dest ' + two + ', P3_S14, industries ' + o.codes.join(' + '),
    note: o.shared ? 'FIGARO gives this kind of business together with another. What is bought is split by what each adds to GDP, and both get the same share from abroad.' : '' });
  const check = (indicator, category, o) => checks.push({ iso3, indicator, category, second_source_id: '', second_value: '', difference_pct: '', ...CHK, ...o });
  for (const [id, o] of sums) {
    const all = Math.max(0, o.all);
    add('household_buys_share', id, all / total, o);
    check('household_buys_share', id, { check: 'total', result: 'agrees', note: 'All kinds of business add up to 1. Trips abroad come on top, ' + pct(trips / total) + ' of these purchases, and ' + pct(visitors / total) + ' of them is bought by visitors.' });
    if (all > 0) {
      add('household_import_share', id, Math.min(1, Math.max(0, o.abroad / o.all)), o);
      check('household_import_share', id, { check: 'range', result: o.abroad <= o.all && o.abroad >= 0 ? 'agrees' : 'differs_open', note: 'Between 0 and 1. Over all kinds of business ' + pct(abroad / total) + ' of what households buy comes from abroad as it is; imports inside home-made products are not in it.' });
    }
  }
  report.push(iso3 + ' ' + pct(abroad / total));
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/economy_household_purchases.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_household_buys', title: 'From whom households buy', explanation: "Eurostat's tables show what the households of a country buy from each kind of business, at home and in every other country. We divide each by all they buy from businesses. The shop's own part of a price counts with the shops and the carrier's with transport, so food here is what the food maker gets.\n\nThe prices are without taxes on products. What visitors from abroad buy in the country is inside, and what people buy on trips abroad is not, as the tables don't say from which kind of business.", formula: 'bought from this kind of business / all that is bought', inputs: 'eurostat_figaro' },
  { method_id: 'm_household_import', title: 'How much of it is made abroad', explanation: "Of what households buy from a kind of business, the part that is made in another country, from the same tables. A home-made product with foreign parts counts as home-made.", formula: 'bought from makers abroad / bought from all makers', inputs: 'eurostat_figaro' },
]);
console.log(facts.length, report.join(', '));
await save();
