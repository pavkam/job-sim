// What banks pay on the money that people and companies have there, and how far that follows the rate of the central bank.
// Euro area: rates and sums of each kind of account from the ECB. Elsewhere: the World Bank's yearly deposit rate.
// The rates of central banks are from the BIS. See docs/research/bank_savings.md.
// Run: node scripts/data/bank_savings.mjs. Writes data/{facts,checks,sources,methods}/economy_bank_savings.csv.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { readFileSync, readTable, save, writeTable } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/bank_savings';
const OUT = 'economy_bank_savings.csv';
const today = new Date().toISOString().slice(0, 10);
mkdirSync(RAW, { recursive: true });
const load = (name, url) => {
  curl(['-sSL', '--fail', '-m', '600', '-o', RAW + '/' + name, url]);
  return RAW + '/' + name;
};
const percent = (v) => v.toFixed(2) + '%';
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;

// The rates of central banks by month, percent
const cells = (line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, ''));
const [head, ...lines] = execFileSync('unzip', ['-p', load('cbpol_col.zip', 'https://data.bis.org/static/bulk/WS_CBPOL_csv_col.zip')], { encoding: 'utf8', maxBuffer: 2e9 }).split('\n');
const months = cells(head).map((name, i) => [name, i]).filter(([name]) => /^\d{4}-\d{2}$/.test(name));
const places = JSON.parse(readFileSync(load('countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400'), 'utf8'))[1];
const isoOf = new Map(places.filter(({ region }) => region.id !== 'NA').map(({ iso2Code, id }) => [iso2Code, id]));
const bank = new Map();
for (const line of lines.filter((l) => l.startsWith('M,'))) {
  const c = cells(line);
  const place = c[2] === 'XM' ? 'EUR' : isoOf.get(c[2]);
  if (place) {
    bank.set(place, new Map(months.filter(([, i]) => c[i] && c[i] !== 'NaN').map(([m, i]) => [m, Number(c[i])])));
  }
}

/** Points that a rate moved for each point that the central bank moved over the same twelve months. */
const follow = (pairs) => {
  const xx = pairs.reduce((s, [x]) => s + x * x, 0);
  const yy = pairs.reduce((s, [, y]) => s + y * y, 0);
  const xy = pairs.reduce((s, [x, y]) => s + x * y, 0);
  return { slope: xy / xx, fit: xy / Math.sqrt(xx * yy), n: pairs.length };
};
const facts = [];
const checks = [];
const add = (iso3, indicator, value, unit, year, source_id, locator, quality, method_id, note, check) => {
  facts.push({ iso3, indicator, category: '', value: String(Number(value.toPrecision(3))), unit, year, source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category: '', check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, ...check });
};

// 1. The World Bank's deposit rate, a year at a time
const world = new Map();
for (const r of JSON.parse(readFileSync(load('deposit_rate.json', 'https://api.worldbank.org/v2/country/all/indicator/FR.INR.DPST?format=json&per_page=20000&date=2000:2026'), 'utf8'))[1]) {
  if (r.value !== null && r.countryiso3code) {
    world.set(r.countryiso3code, (world.get(r.countryiso3code) ?? new Map()).set(Number(r.date), r.value));
  }
}

// 2. The euro area: overnight money (L21), money for a fixed time (L22) and savings accounts (the rest of L20)
const EURO = { AT: 'AUT', BE: 'BEL', CY: 'CYP', DE: 'DEU', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', GR: 'GRC', HR: 'HRV', IE: 'IRL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', PT: 'PRT', SI: 'SVN', SK: 'SVK' };
const areas = Object.keys(EURO).join('+');
const ecb = (name, path) => readTable(load(name, 'https://data-api.ecb.europa.eu/service/data/' + path + '&detail=dataonly&format=csvdata')).filter(({ OBS_VALUE: v }) => v !== '' && v !== 'NaN').map((r) => ({ month: r.TIME_PERIOD, value: Number(r.OBS_VALUE), key: r.KEY.split('.') }));
const euro = {};
const at = (area, who, month) => (((euro[area] ??= {})[month] ??= {})[who] ??= {});
for (const { key, month, value } of ecb('sums.csv', 'BSI/M.' + areas + '.N.A.L20+L21+L22.A.1.U2.2240+2250.Z01.E?startPeriod=2013-01')) {
  at(key[2], key[9], month)[key[5]] = value;
}
for (const { key, month, value } of [...ecb('rates_new.csv', 'MIR/M.' + areas + '.B.L21+L23.A.R.A.2240+2250.EUR.N?startPeriod=2013-01'), ...ecb('rates_all.csv', 'MIR/M.' + areas + '.B.L22.A.R.A.2240+2250.EUR.O?startPeriod=2013-01')]) {
  at(key[2], key[8], month)['rate' + key[4]] = value;
}
/** What is paid on all money of people or of companies, percent, and which part of it has a rate that we know. */
const paidTo = (x) => {
  if (!x?.L20 || x.L21 === undefined || x.rateL21 === undefined) {
    return undefined;
  }
  const rest = Math.max(0, x.L20 - x.L21 - (x.L22 ?? 0));
  const known = [[x.L21, x.rateL21], [x.L22 ?? 0, x.rateL22], [rest, x.rateL23]].filter(([, rate]) => rate !== undefined);
  const sum = known.reduce((s, [v]) => s + v, 0);
  return { sum: x.L20, time: x.L22 ?? 0, timeRate: x.rateL22, known: sum / x.L20, rate: known.reduce((s, [v, rate]) => s + v * rate, 0) / sum };
};

/** Pairs of moves over twelve months: of the central bank, and of what banks pay. */
const moves = (list, before) => list.flatMap(([when, own, paid]) => {
  const old = list.find(([w]) => w === before(when));
  return old ? [[own - old[1], paid - old[2]]] : [];
});
/** A relation that is looser than this says too little. */
const LOOSE = 0.6;
const LEAST_YEARS = 10;
const addFollow = (iso3, indicator, list, before, half, year, source_id, locator, method_id, about) => {
  const f = follow(moves(list, before));
  const late = follow(moves(list.filter(([w]) => w >= half), before));
  if (!(f.fit >= LOOSE)) {
    return undefined;
  }
  const steady = Math.abs(late.slope - f.slope) <= 0.2;
  add(iso3, indicator, Math.max(0, f.slope), 'ratio', year, source_id, locator, 'estimated', method_id, about + ', ' + f.n + ' pairs, correlation ' + f.fit.toFixed(2), {
    result: Number.isFinite(late.slope) ? (steady ? 'agrees' : 'differs_explained') : 'no_second_source',
    note: 'Calculated again from ' + half + ' on it is ' + late.slope.toFixed(2) + (steady ? '' : ': it is not steady over time'),
  });
  return f.slope;
};

/** For the countries where both are known: what all money gets, and what it would get if only money put away for a time got anything. */
const tested = [];
const yearBefore = (month) => Number(month.slice(0, 4)) - 1 + month.slice(4);
const own = bank.get('EUR');
for (const [area, iso3] of Object.entries(EURO)) {
  const list = Object.entries(euro[area] ?? {}).sort().flatMap(([month, x]) => {
    const [people, companies] = [paidTo(x['2250']), paidTo(x['2240'])];
    if (!people || !companies || people.known < 0.8 || !own.has(month)) {
      return [];
    }
    return [[month, own.get(month), (people.rate * people.sum + companies.rate * companies.sum) / (people.sum + companies.sum), people, companies]];
  });
  const last = list.at(-1);
  if (!last || last[0] < '2026') {
    console.log(iso3, 'has no whole month in 2026');
    continue;
  }
  const locator = 'MIR.M.' + area + '.B.L21 and L23.A.R.A.2240 and 2250.EUR.N and L22 the same with .O, weighted by BSI.M.' + area + '.N.A.L20, L21 and L22.A.1.U2, ';
  add(iso3, 'bank_savings_rate', last[2] / 100, 'share', '2026', 'ecb_mir_savings', locator + last[0], 'estimated', 'm_bank_savings_euro', 'People get ' + percent(last[3].rate) + ' and companies ' + percent(last[4].rate) + (last[3].known < 0.995 ? '. The rate is known for ' + Math.round(last[3].known * 100) + '% of what people have' : ''), {
    note: 'Between nothing and the rate of the central bank, ' + percent(last[1]) + ', it has to lie. No second publisher has it for all accounts together',
    result: last[2] >= 0 && last[2] <= last[1] + 1 ? 'no_second_source' : 'differs_open',
  });
  if (Number(last[0].slice(0, 4)) - Number(list[0][0].slice(0, 4)) >= LEAST_YEARS) {
    const span = list[0][0] + ' to ' + last[0] + ', against the main rate of the ECB (BIS WS_CBPOL, XM)';
    const all = addFollow(iso3, 'bank_savings_rate_follows', list, yearBefore, '2022-01', '2026', 'ecb_mir_savings', locator + span, 'm_bank_savings_follow', 'Changes over twelve months');
    const time = list.flatMap(([m, b, , p, c]) => (p.timeRate === undefined || c.timeRate === undefined || p.time + c.time === 0 ? [] : [[m, b, (p.timeRate * p.time + c.timeRate * c.time) / (p.time + c.time)]]));
    const now = time.at(-1);
    if (now?.[0] === last[0]) {
      const where = 'MIR.M.' + area + '.B.L22.A.R.A.2240 and 2250.EUR.O, weighted by BSI.M.' + area + '.N.A.L22.A.1.U2, ';
      add(iso3, 'time_savings_rate', now[2] / 100, 'share', '2026', 'ecb_mir_savings', where + now[0], 'measured', 'm_bank_savings_euro', 'The mean of all that people and companies have put away for a fixed time, also in older contracts', { note: 'No second publisher read yet' });
      const slow = addFollow(iso3, 'time_savings_rate_follows', time, yearBefore, '2022-01', '2026', 'ecb_mir_savings', where + span, 'm_bank_savings_follow', 'Changes over twelve months');
      const part = (last[3].time + last[4].time) / (last[3].sum + last[4].sum);
      tested.push([iso3, last[2], part * now[2], all, slow === undefined ? undefined : part * slow]);
    }
  }
}
// 3. Elsewhere the part of bank money that is put away for a time comes from the balance sheets of people and companies (OECD)
const kept = new Map();
for (const r of readTable(load('kept.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASEC20@DF_T720R_A,/A....S11+S1M.....F22+F29........?startPeriod=2022&dimensionAtObservation=AllDimensions&format=csvfile'))) {
  if (r.ACCOUNTING_ENTRY === 'A' && r.TRANSACTION === 'LE' && r.OBS_VALUE !== '') {
    const years = kept.get(r.REF_AREA) ?? new Map();
    const year = years.get(r.TIME_PERIOD) ?? {};
    year[r.SECTOR + r.INSTR_ASSET] = Number(r.OBS_VALUE);
    kept.set(r.REF_AREA, years.set(r.TIME_PERIOD, year));
  }
}
const NEEDED = ['S11F22', 'S11F29', 'S1MF22', 'S1MF29'];
const percentOf = (part, rest) => Math.round((100 * part) / (part + rest)) + '%';
const timePart = (iso3) => {
  const [year, x] = [...(kept.get(iso3) ?? [])].filter(([, v]) => NEEDED.every((k) => v[k] !== undefined)).sort().at(-1) ?? [];
  return x && { year, x, part: (x.S11F29 + x.S1MF29) / NEEDED.reduce((s, k) => s + x[k], 0) };
};
const members = new Set([...Object.values(EURO), 'BGR']);
for (const [iso3, paid] of [...world].sort()) {
  const last = [...paid.keys()].sort((a, b) => a - b).at(-1);
  // The World Bank also lists regions; a country of the euro has its rate from the ECB.
  if (last < 2023 || members.has(iso3) || ![...isoOf.values()].includes(iso3)) {
    continue;
  }
  const ofBank = bank.get(iso3);
  const yearMean = (year) => {
    const list = [...(ofBank ?? [])].filter(([m]) => m.startsWith(year + '-')).map(([, v]) => v);
    return list.length === 12 ? mean(list) : undefined;
  };
  const near = yearMean(last);
  add(iso3, 'time_savings_rate', paid.get(last) / 100, 'share', String(last), 'wb_deposit_rate', 'World Bank WDI FR.INR.DPST, ' + iso3 + ', ' + last, 'measured', '', 'Money for a fixed time in most countries. Money in current accounts often gets less or nothing, so the mean of all accounts is lower', {
    note: (near === undefined ? '' : 'The rate of the central bank was ' + percent(near) + ' on average that year. ') + 'No second publisher read yet',
  });
  const list = [...paid].filter(([y]) => y >= 2005).sort(([a], [b]) => a - b).flatMap(([y, v]) => (yearMean(y) === undefined ? [] : [[y, yearMean(y), v]]));
  if (list.length > LEAST_YEARS) {
    addFollow(iso3, 'time_savings_rate_follows', list, (y) => y - 1, 2015, String(last), 'wb_deposit_rate', 'World Bank WDI FR.INR.DPST against BIS WS_CBPOL, means of the years ' + list[0][0] + ' to ' + last, 'm_bank_savings_follow', 'Changes from year to year');
  }
}
const isoSet = new Set(isoOf.values());
for (const iso3 of [...kept.keys()].filter((c) => isoSet.has(c)).sort()) {
  const time = timePart(iso3);
  if (time) {
    add(iso3, 'bank_money_kept_for_time', time.part, 'share', time.year, 'oecd_money_kept', 'OECD DSD_NASEC20@DF_T720R_A, ' + iso3 + ', S11 and S1M, assets, F29 over F22 and F29, ' + time.year, 'measured', 'm_bank_money_kept', 'Of companies’ money ' + percentOf(time.x.S11F29, time.x.S11F22) + ', of people’s ' + percentOf(time.x.S1MF29, time.x.S1MF22), { note: 'Countries draw the line in their own way: some count savings accounts without notice as money that can be spent. No second publisher read yet' });
  }
}

const F = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
writeTable('data/facts/' + OUT, F, facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
writeTable('data/sources/' + OUT, ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'ecb_mir_savings', title: 'Interest rate statistics of banks: what they pay on accounts, with the sums from their balance sheets', publisher: 'European Central Bank', url: 'https://data.ecb.europa.eu/data/datasets/MIR', accessed: today, licence: 'ECB reuse: free with the source named' },
  { source_id: 'oecd_money_kept', title: 'Financial balance sheets, not consolidated: money of people and companies in current accounts and in other accounts', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: today, licence: 'OECD terms: free to use with the source named' },
  { source_id: 'wb_deposit_rate', title: 'Deposit interest rate, from the International Financial Statistics of the IMF', publisher: 'World Bank', url: 'https://data.worldbank.org/indicator/FR.INR.DPST', accessed: today, licence: 'CC BY 4.0, as the licence field of this indicator says' },
]);
writeTable('data/methods/' + OUT, ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_bank_savings_euro', title: 'What banks pay on all money that they keep', explanation: 'Banks in the euro area report what they pay on three kinds of money: money that can be spent at any time, money put away for a fixed time, and savings accounts with notice. They also report how much people and companies have in each. We take the mean of the rates, weighted by these sums.\n\nFor money at any time and for savings accounts the rate is that of the newest month. For money put away for a fixed time it is the mean of all that is there, also of older contracts.', formula: 'rate = sum(money x rate) / sum(money), over the three kinds, people and companies', inputs: 'bank_savings_rate|time_savings_rate' },
  { method_id: 'm_bank_money_kept', title: 'Which part of bank money is put away for a time', explanation: 'The balance sheets of people and companies list their money in accounts that they can pay from at once, and in all other accounts. We divide the second by both together. Notes and coins aren’t in it.\n\nWith the rate on money put away for a time it gives the least that all money together can earn, if current accounts got nothing. In the euro area, where the true mean is known, that least is mostly about half of it.', formula: 'part = other accounts / (current accounts + other accounts)', inputs: 'bank_money_kept_for_time' },
  { method_id: 'm_bank_savings_follow', title: 'How far savers’ rates follow the central bank', explanation: 'We compare how far the central bank moved its rate over a year with how far the rate for savers moved over the same year. The number says how many points savers get for each point of the central bank. At 1 they get all of it, at 0.2 a fifth.\n\nIt sums up what banks in this country did, not what a law makes them do. Where the two moved together only loosely, with a correlation below 0.6, we give no number.', formula: 'follow = sum(change of the rate for savers x change of the bank’s rate) / sum(change of the bank’s rate squared)', inputs: 'bank_savings_rate_follows|time_savings_rate_follows' },
]);
const show = (v) => (v === undefined ? '-' : v.toFixed(2));
console.log('euro area: all money, and the same from the part put away for a time; then how far each follows');
for (const [iso3, ...values] of tested) {
  console.log(iso3, ...values.map(show));
}
await save();
