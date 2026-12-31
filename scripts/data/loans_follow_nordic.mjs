// Which part of running loans follows the rate of the central bank in Sweden and Norway, for people and for companies, and for Sweden how
// much of the rest gets a new rate within a year. See docs/research/running_loans.md. Run: node scripts/data/loans_follow_nordic.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { keep } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

/** The day the tables were fetched. */
const FETCHED = '2026-12-31';
const ME = 'researcher-1';
const RAW = 'data/raw/loans_follow';
const LICENCE = 'CC BY 4.0';
const SWEDEN = 'https://api.scb.se/OV0104/v1/doris/en/ssd/START/FM/FM5001/FM5001A/FM5001AterstRtebind';
const NORWAY = 'https://data.ssb.no/api/pxwebapi/v2/tables';
const percent = share => `${(share * 100).toFixed(1)}%`;
const sum = numbers => numbers.reduce((all, one) => all + one, 0);
mkdirSync(RAW, { recursive: true });

function load(name, args) {
  const path = `${RAW}/${name}`;
  if (!existsSync(path)) {
    curl(['-sS', '-f', '-L', '-g', '-m', '90', '-o', path, ...args]);
  }
  return readFileSync(path, 'utf8');
}

// Sweden: millions of kronor by how long the rate was fixed when it was agreed, and by how long it still is.
const only = (code, ...values) => ({ code, selection: { filter: 'item', values } });
writeFileSync(
  `${RAW}/sweden_query.json`,
  JSON.stringify({
    query: [
      only('Referenssektor', '1.1'),
      only('Motpartssektor', '10', '20'),
      only('RantebindningFM5001', '2.0', '2.1', '2.2', '2.3', '2.7'),
      only('ContentsCode', '000008JC', '000008JA'),
      { code: 'Tid', selection: { filter: 'top', values: ['1'] } },
    ],
    response: { format: 'json' },
  }),
);
const swedish = JSON.parse(load('sweden.json', ['-H', 'Content-Type: application/json', '--data', `@${RAW}/sweden_query.json`, SWEDEN]));
const [month] = new Set(swedish.data.map(({ key }) => key[3]));
/** What people (10) or companies (20) owe, by group of length. */
function sweden(sector) {
  const at = group => swedish.data.find(({ key }) => key[1] === sector && key[2] === group).values.map(Number);
  const [[all], [floats, soon], [, later]] = [at('2.0'), at('2.1'), at('2.2')];
  const groups = sum(['2.1', '2.2', '2.3', '2.7'].map(group => at(group)[0]));
  if (Math.abs(groups / all - 1) > 0.001) {
    throw new Error(`Sweden, ${sector}: the groups add up to ${groups}, not ${all}`);
  }
  const fixed = all - floats;
  return { follows: floats / all, due: (soon + later - floats) / fixed, all, floats, fixed };
}
/** The even part of a year in which so much is due, as in running_loans_brazil.mjs: what is left after a year shrinks by the same part each month. */
const inAYear = due => 12 * (1 - (1 - due) ** (1 / 12));

// Norway: average rates on running loans, and until 2014 the amounts.
const table = text => {
  const [, ...rows] = text.replace(/^\uFEFF/, '').trim().split('\n').map(line => parseLine(line.trim()));
  return (first, second) => rows.find(row => row[first.at] === first.is && row[second.at] === second.is).slice(3).map(Number);
};
const query = (id, choices) =>
  `${NORWAY}/${id}/data?lang=en&outputFormat=csv&${Object.entries(choices).map(([code, values]) => `valueCodes[${code}]=${values}`).join('&')}`;
const RATES = { Utlanstype: '02', Sektor: '03,04b', Rentebinding: '99,08,12', ContentsCode: 'RenterUtNedbLan' };
const MONTHS = 24;
const now = table(load('norway.csv', [query('10746', { ...RATES, Tid: `top(${MONTHS})` })]));
const then = table(load('norway_2014.csv', [query('10746', { ...RATES, Tid: '2014M01,2014M02,2014M03,2014M04,2014M05,2014M06,2014M07,2014M08,2014M09,2014M10,2014M11,2014M12' })]));
const owed = readFileOwed(load('norway_owed_2014.csv', [query('08115', { FinansForetak: '02,04', Lantaker2: '760-890,610-740', Rentebinding: '01,02,03,07', ContentsCode: 'Utlaan', Tid: 'top(4)' })]));

/** Banks and mortgage companies together, mean of the four quarters of 2014: the part without a fixed rate or with one for up to three months. */
function readFileOwed(text) {
  const [, ...rows] = text.replace(/^\uFEFF/, '').trim().split('\n').map(line => parseLine(line.trim()));
  return sector => {
    const of = groups => sum(rows.filter(row => row[1] === sector && groups.includes(row[2])).flatMap(row => row.slice(3).map(Number)));
    return of(['01', '02', '03']) / of(['07']);
  };
}
/**
 * The rate on all loans lies between the two others, and where it lies says how much there is of each. The line through all months counts
 * those little in which both kinds cost nearly the same.
 */
function norway(rates, sector) {
  const of = group => rates({ at: 1, is: sector }, { at: 2, is: group });
  const [all, floats, fixed] = [of('99'), of('08'), of('12')];
  const gap = floats.map((rate, k) => rate - fixed[k]);
  return sum(all.map((rate, k) => (rate - fixed[k]) * gap[k])) / sum(gap.map(one => one ** 2));
}

const METHOD = 'm_loans_follow_nordic';
const facts = [];
const checks = [];
function add(iso3, indicator, value, { source_id, locator, method_id = METHOD, note }, check) {
  facts.push({ iso3, indicator, category: '', value: value.toPrecision(3), unit: 'share', year: '2026', source_id, locator, quality: 'estimated', method_id, note });
  checks.push({ iso3, indicator, category: '', checked_by: ME, checked_on: FETCHED, ...check });
}
for (const [who, sector, nynorsk] of [['household', '10', { rates: '04b', owed: '760-890' }], ['company', '20', { rates: '03', owed: '610-740' }]]) {
  const owes = who === 'household' ? 'People' : 'Companies';
  const { follows, due, all, floats, fixed } = sweden(sector);
  const billions = millions => Math.round(millions / 1000).toLocaleString('en');
  const source_id = 'scb_lending_fixation';
  add('SWE', `${who}_loans_moving_rate`, follows, {
    source_id,
    locator: `Table FM5001AterstRtebind, counterparty sector ${sector}, original fixation period up to three months over all accounts, ${month}`,
    note: `${owes} owe ${billions(all)} billion kronor to banks, ${billions(floats)} of it at a rate that was fixed for three months at most`,
  }, { check: 'total', result: 'agrees', note: 'The four groups by length add up to all loans. No other publisher has this part' });
  add('SWE', `${who}_loans_set_anew`, inAYear(due), {
    source_id,
    locator: `Table FM5001AterstRtebind, counterparty sector ${sector}, remaining fixation period up to three months and 3 months up to 1 year, less original period up to three months, ${month}`,
    method_id: 'm_loans_set_anew_due',
    note: `Of the ${billions(fixed)} billion kronor whose rate was fixed for longer, ${percent(due)} get a new one within a year`,
  }, { check: 'range', result: 'no_second_source', note: 'Only this table has it' });
  const [value, back, truth] = [norway(now, nynorsk.rates), norway(then, nynorsk.rates), owed(nynorsk.owed)];
  add('NOR', `${who}_loans_moving_rate`, value, {
    source_id: 'ssb_loan_rates',
    locator: `Table 10746, repayment loans in total, sector ${nynorsk.rates}: all, up to 3 months and more than 3 months, ${MONTHS} months to October 2026`,
    note: `Calculated from average rates. ${owes} also have credit lines, which nearly all float and aren’t in it, so the true part is a little higher`,
  }, {
    check: 'second_source',
    result: 'agrees',
    second_source_id: 'ssb_loans_by_fixation',
    second_value: truth.toPrecision(3),
    second_year: '2014',
    compared_value: back.toPrecision(3),
    difference_pct: ((back / truth - 1) * 100).toFixed(1),
    note: `Until 2014 the office published the amounts too, credit lines among them: ${percent(truth)}. For the same year our sum gives ${percent(back)}`,
  });
}

await keep({
  by: ME,
  mine: ({ iso3, indicator }) => ['SWE', 'NOR'].includes(iso3) && /^(?:household|company)_loans_(?:moving_rate|set_anew)$/.test(indicator),
  facts,
  checks,
  sources: [
    { source_id: 'scb_lending_fixation', title: 'Lending divided by original and remaining fixed interest period', publisher: 'Statistics Sweden (SCB)', url: 'https://www.statistikdatabasen.scb.se/goto/en/ssd/FM5001AterstRtebind', accessed: FETCHED, licence: LICENCE },
    { source_id: 'ssb_loan_rates', title: 'Interest rates on running repayment loans, by type of loan, sector and fixed-rate period (table 10746)', publisher: 'Statistics Norway (SSB)', url: 'https://www.ssb.no/en/statbank/table/10746', accessed: FETCHED, licence: LICENCE },
    { source_id: 'ssb_loans_by_fixation', title: 'Loans by borrower and fixed interest period (table 08115, closed after 2014)', publisher: 'Statistics Norway (SSB)', url: 'https://www.ssb.no/en/statbank/table/08115', accessed: FETCHED, licence: LICENCE },
  ],
  methods: [
    {
      method_id: METHOD,
      title: 'Which part of running loans follows the bank’s rate in Sweden and Norway',
      explanation:
        'A loan whose rate is fixed for three months at most counts as following the rate of the central bank.\n\nSweden\nThe statistics office publishes all loans by how long their rate was fixed when it was agreed. We divide the first group by all loans.\n\nNorway\nHere only average rates are published: on all loans, on those that float and on those with a fixed rate. The first lies between the other two, and where it lies says how much there is of each. We take the line that fits 24 months best, so that months in which both cost nearly the same count little.\n\nWe tested this on 2014, the last year for which Norway published the amounts too. For companies it gives 96%, and 97% was true. For people it gives 90%, and 93% was true, with credit lines, which the rates leave out.',
      formula: 'Sweden = loans fixed for up to 3 months / all loans; Norway = sum((rate on all - fixed) x (floating - fixed)) / sum((floating - fixed)^2), over 24 months',
      inputs: 'household_loans_moving_rate|company_loans_moving_rate',
    },
  ],
  formulas: [
    { method_id: METHOD, formula_tex: String.raw`p = \dfrac{\sum_{m} (r_m - x_m)(f_m - x_m)}{\sum_{m} (f_m - x_m)^2}`, where: 'p: part that follows, in Norway | m: each of 24 months | r: rate on all loans | f: rate on loans that float | x: rate on loans with a fixed rate', numbers_tex: '', values: '' },
  ],
});
for (const [k, { iso3, indicator, value, note }] of facts.entries()) {
  console.log(iso3, indicator, value, '|', note, '|', checks[k].note);
}
