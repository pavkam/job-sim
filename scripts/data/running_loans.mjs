// Loans that people and companies already have: which part follows the rate of the central bank, and which part of the rest
// gets a new rate in a year. For the euro area, from what its banks report to the ECB. See docs/research/running_loans.md.
// Run: node scripts/data/running_loans.mjs. Writes data/{facts,checks,sources,methods}/economy_running_loans.csv.
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { readTable, save, writeTable } from './lib/tables.mjs';

const RAW = 'data/raw/running_loans';
const OUT = 'economy_running_loans.csv';
const today = new Date().toISOString().slice(0, 10);
const EURO = { AT: 'AUT', BE: 'BEL', BG: 'BGR', CY: 'CYP', DE: 'DEU', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', GR: 'GRC', HR: 'HRV', IE: 'IRL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', PT: 'PRT', SI: 'SVN', SK: 'SVK' };
const AREAS = Object.keys(EURO).join('+');
/** Where more than this part follows the bank, the rest is too small to tell how much of it is set anew. */
const MOST = 0.75;
/** A yearly part above this would mean that the usual fixed rate lasts less than two years. We leave such a figure open. */
const MANY = 0.5;
mkdirSync(RAW, { recursive: true });
const ecb = (name, path) => {
  curl(['-sSL', '--fail', '-m', '300', '-o', RAW + '/' + name, 'https://data-api.ecb.europa.eu/service/data/' + path + '&detail=dataonly&format=csvdata']);
  return readTable(RAW + '/' + name).filter(({ OBS_VALUE: v }) => v !== '' && v !== 'NaN').map((r) => ({ at: r.TIME_PERIOD, value: Number(r.OBS_VALUE), key: r.KEY.split('.') }));
};
const sum = (list) => list.reduce((a, b) => a + b, 0);
const mean = (list) => sum(list) / list.length;
const percent = (v) => (v * 100).toFixed(1) + '%';
const start = String(Number(today.slice(0, 4)) - 1);

// 1. What banks are owed, and what of it ends or gets a new rate within 12 and within 24 months, at the end of each quarter
const stocks = {};
const put = (area, sector, at, what, value) => {
  const quarter = ((stocks[area + sector] ??= {})[at] ??= {});
  quarter[what] = (quarter[what] ?? 0) + value;
};
for (const { key, at, value } of ecb('resets.csv', 'BSI/Q.' + AREAS + '.N.A.A20.KF+KKF+HL+HHL.1.U2.2240+2250.EUR.E?startPeriod=' + start + '-Q3')) {
  put(key[2], key[9], at, key[6].startsWith('K') ? 'in12' : 'in24', value);
}
const quarterOf = (month) => month.slice(0, 4) + '-Q' + Number(month.slice(5)) / 3;
const atQuarterEnd = ({ at }) => Number(at.slice(5)) % 3 === 0;
for (const { key, at, value } of ecb('companies.csv', 'BSI/M.' + AREAS + '.N.A.A20.A+F.1.U2.2240.Z01.E?startPeriod=' + start + '-09').filter(atQuarterEnd)) {
  put(key[2], key[9], quarterOf(at), key[6] === 'A' ? 'owed' : 'short', value);
}
for (const { key, at, value } of ecb('people.csv', 'BSI/M.' + AREAS + '.N.A.A20.A.1.U2.2250.EUR.E?startPeriod=' + start + '-09').filter(atQuarterEnd)) {
  put(key[2], key[9], quarterOf(at), 'owed', value);
}
for (const { key, at, value } of ecb('people-short.csv', 'BSI/M.' + AREAS + '.N.A.A21+A22+A23.F.1.U2.2250.EUR.E?startPeriod=' + start + '-09').filter(atQuarterEnd)) {
  put(key[2], key[9], quarterOf(at), 'short', value);
}
/** In f + (1 - f) s and f + (1 - f) 2 s the part f that follows the bank and the yearly part s of the rest are the two unknowns. */
const follows = ({ owed, short, in12, in24 }) => (2 * in12 - in24 + short) / owed;
/** The two counts can only be solved where the second is no smaller than the first and at most twice as large. */
const solvable = ({ in12, in24 }) => in12 <= in24 && in24 <= 2 * in12;
const following = new Map();
for (const [id, quarters] of Object.entries(stocks)) {
  const whole = Object.entries(quarters).filter(([, q]) => q.owed && q.in12 !== undefined && q.in24 !== undefined && q.short !== undefined).sort().slice(-4);
  if (whole.length === 4 && whole.every(([, q]) => solvable(q))) {
    const list = whole.map(([, q]) => follows(q));
    const most = mean(whole.map(([, q]) => (q.in12 + q.short) / q.owed));
    const due = mean(whole.map(([, q]) => (q.in24 - q.in12) / q.owed));
    following.set(id, { value: mean(list), most, due, low: Math.min(...list), high: Math.max(...list), from: whole[0][0], to: whole[3][0], owed: whole[3][1].owed });
  }
}

// 2. What people sign for in a year at a rate that stays for more than a year, over what they owe at such rates
const signed = {};
for (const { key, at, value } of ecb('signed.csv', 'MIR/M.' + AREAS + '.B.A2B+A2C+A2D.A.B.A.2250.EUR.N?startPeriod=' + start + '-09')) {
  ((signed[key[2]] ??= {})[key[4]] ??= []).push([at, value]);
}
/** By how much what people owe grew in twelve months, by month: the ECB's adjusted loans count those that banks have sold too. */
const growth = {};
for (const { key, at, value } of ecb('growth.csv', 'BSI/M.' + AREAS + '.N.A.A20T.A.I.U2.2250.Z01.A?startPeriod=' + start + '-09')) {
  (growth[key[2]] ??= new Map()).set(at, value / 100);
}
const lastMonth = (list) => list?.map(([at]) => at).sort().at(-1);
const moving = new Map(readTable('data/facts/economy_bank_currency.csv', (l) => l.includes('home_loans_moving_rate')).map((r) => [r.iso3, Number(r.value)]));
const yearOf = (list) => (list !== undefined && list.length >= 9 ? mean(list.sort().slice(-12).map(([, v]) => v)) * 12 : undefined);

const facts = [];
const checks = [];
const add = (iso3, indicator, value, year, source_id, locator, quality, method_id, note, check) => {
  facts.push({ iso3, indicator, category: '', value: value.toPrecision(3), unit: 'share', year, source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category: '', checked_by: 'researcher-1', checked_on: today, ...check });
};
for (const [area, iso3] of Object.entries(EURO)) {
  for (const [sector, indicator, who] of [['2250', 'household_loans_moving_rate', 'people'], ['2240', 'company_loans_moving_rate', 'companies']]) {
    const f = following.get(area + sector);
    if (f) {
      add(iso3, indicator, f.value, f.to.slice(0, 4), 'ecb_bsi_resets', 'BSI.Q.' + area + '.N.A.A20.KF, KKF, HL and HHL.1.U2.' + sector + '.EUR.E, with loans made for up to a year (F) and all loans (A), ' + f.from + ' to ' + f.to, 'estimated', 'm_loans_moving_rate', 'Loans of ' + who + ' from banks, mean of four quarters, from ' + percent(f.low) + ' to ' + percent(f.high), {
        check: 'range',
        result: 'no_second_source',
        note: 'It can’t be more than all that ends or gets a new rate within 12 months, ' + percent(f.most) + '. No other publisher has it for loans that are running',
      });
    }
  }
  const month = lastMonth(signed[area]?.A2C) ?? [...growth[area].keys()].sort().at(-1);
  const grew = growth[area].get(month);
  if (grew !== undefined) {
    add(iso3, 'household_loans_growth', grew, month.slice(0, 4), 'ecb_bsi_growth', 'BSI.M.' + area + '.N.A.A20T.A.I.U2.2250.Z01.A, ' + month, 'measured', '', 'Loans of people from banks in the twelve months to ' + month + ', with loans that banks have sold. What they wrote off doesn’t count as paid back', {
      check: 'range',
      result: 'no_second_source',
      note: 'The same twelve months as the loans signed in household_loans_set_anew. No other publisher read',
    });
  }
  const f = following.get(area + '2250');
  const [homes, use, other] = ['A2C', 'A2B', 'A2D'].map((item) => yearOf(signed[area]?.[item]));
  const m = moving.get(iso3);
  if (f && f.value <= MOST && homes !== undefined && m !== undefined && grew !== undefined) {
    const fixed = homes * (1 - m) + (use ?? 0) + (other ?? 0) * (1 - m);
    const all = fixed / (f.owed * (1 - f.value));
    /** Loans on top of the old ones. What people owe in all grew by this part of what they owe now. */
    const more = grew / (1 + grew);
    const value = all - more;
    const byContract = f.due / (1 - f.value);
    const gap = ((value - byContract) / byContract) * 100;
    const without = [use === undefined ? 'for consumption' : '', other === undefined ? 'for other ends' : ''].filter(Boolean);
    add(iso3, 'household_loans_set_anew', value, f.to.slice(0, 4), 'ecb_mir_signed', 'MIR.M.' + area + '.B.A2C, A2B and A2D.A.B.A.2250.EUR.N, the last twelve months, over the loans of ' + f.to + ' that do not follow the bank', 'estimated', 'm_loans_set_anew', 'Loans signed during a year over the loans owed that don’t follow the bank, ' + percent(all) + ', less ' + percent(more) + ' that only made what is owed larger. One month has a twelfth of the rest. Of those signed, ' + percent(homes * (1 - m) / fixed) + ' were for homes' + (without.length > 0 ? '. Loans ' + without.join(' and ') + ' are not published and left out' : ''), {
      check: 'second_source',
      second_source_id: 'ecb_bsi_resets',
      second_value: byContract.toPrecision(3),
      difference_pct: gap.toFixed(1),
      result: value > MANY || byContract > value ? 'differs_open' : 'differs_explained',
      note: 'The second value counts only loans that end or get a new rate by their old contract. It leaves out what is paid back in instalments or early and lent again, so it should be lower' + (byContract > value ? '. Here it is higher, so the true part is at least that' : value > MANY ? '. So large a part isn’t explained by that alone' : ''),
    });
  }
}
writeTable('data/facts/' + OUT, ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
const licence = 'ECB reuse: free with the source named';
writeTable('data/sources/' + OUT, ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'ecb_bsi_resets', title: 'Balance sheet items of banks: loans by the time they still run and by when their rate is set anew', publisher: 'European Central Bank', url: 'https://data.ecb.europa.eu/data/datasets/BSI', accessed: today, licence },
  { source_id: 'ecb_bsi_growth', title: 'Balance sheet items of banks: yearly growth of adjusted loans to households', publisher: 'European Central Bank', url: 'https://data.ecb.europa.eu/data/datasets/BSI', accessed: today, licence },
  { source_id: 'ecb_mir_signed', title: 'Interest rate statistics of banks: volume of new loans to households', publisher: 'European Central Bank', url: 'https://data.ecb.europa.eu/data/datasets/MIR', accessed: today, licence },
]);
writeTable('data/methods/' + OUT, ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_loans_moving_rate', title: 'Which part of running loans follows the bank’s rate', explanation: 'Banks in the euro area report which of their loans end or get a new rate within 12 months, and which within 24 months. A loan that follows the rate of the central bank is in both counts. A loan with a rate that was set for years comes in only when its time is up, so the second count has about twice as many of those as the first, if they come due evenly. Twice the first count less the second leaves the loans that follow. Where the second count is smaller than the first, or more than twice as large, this can’t be right and we give no figure.\n\nLoans that were made for a year or less are added: they end and are made again at the rate of the day. We take the mean of four quarters. Loans made for one to two years are in the first count but not in the second, so the true part can be somewhat lower, above all for companies. Loans of companies in other currencies are only in the total.', formula: 'follow = (2 x due in 12 months - due in 24 months) / all loans + loans made for up to a year / all loans', inputs: 'household_loans_moving_rate|company_loans_moving_rate' },
  { method_id: 'm_loans_set_anew', title: 'Which part of the other loans gets a new rate in a year', explanation: 'Loans whose rate stays for years get today’s rate when they are signed or agreed anew. We add up what people signed for in the last twelve months and divide it by what they owe at such rates.\n\nThe banks report which part of new home loans has a rate that can move within a year. We leave that part out, and the same part of loans for other ends. Loans for consumption all count as having a fixed rate, which is a guess of ours. Where more than three quarters of all loans follow the bank, the rest is too small for this sum and we give no figure. A rate that changes by the old contract, without a new agreement, isn’t counted, so the true part can be higher.\n\nSome of the new loans only make what people owe larger. We take that off, so that what is left are old loans that got a new rate. How much was added is known for all loans together, so we take the same growth for those with a rate that stays.', formula: 'set anew = (new home loans x (1 - m) + new consumer loans + other new loans x (1 - m)) / (all loans x (1 - follow)) - growth / (1 + growth); m = part of new home loans whose rate moves', inputs: 'household_loans_set_anew|household_loans_moving_rate|home_loans_moving_rate|household_loans_growth' },
]);
for (const iso3 of Object.values(EURO)) {
  console.log(iso3, facts.filter((x) => x.iso3 === iso3).map((x) => x.indicator.replace('_loans_', ' ') + ' ' + x.value).join(' | '));
}
await save();
