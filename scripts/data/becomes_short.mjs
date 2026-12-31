// Of households that are not short of money, how many are short a year later. Counted from a survey that asked the same American
// families in 2007 and in 2009, by the same line as in short_of_money.mjs. See docs/research/short_of_money.md.
// Run: node scripts/data/becomes_short.mjs
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/becomes_short';
const SHEET = RAW + '/SCFP2009panel.xlsx';
const FACT = 'becomes_short_of_money';
/** The day the files were fetched. It changes when they are fetched again, not when this runs again. */
const today = '2026-12-31';
mkdirSync(RAW, { recursive: true });
curl(['-sSL', '--fail', '-m', '300', '-o', RAW + '/panel.zip', 'https://www.federalreserve.gov/econres/files/rscfp2009panelexcel.zip']);
execFileSync('unzip', ['-o', '-q', '-j', RAW + '/panel.zip', 'SCFP2009panel.xlsx', '-d', RAW]);

// 1. The table is large, so it is read line by line, and only the columns that are needed
const MONEY = ['LIQ', 'CDS', 'SAVBND', 'STOCKS', 'BOND', 'NMMF'];
const wanted = ['YY1', 'WGT09', ...['07', '09'].flatMap((year) => ['INCOME', ...MONEY].map((name) => name + year))];
const names = [...execFileSync('unzip', ['-p', SHEET, 'xl/sharedStrings.xml'], { maxBuffer: 5e7 }).toString().matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((m) => m[1]);
const rows = [];
let columns;
const take = (line) => {
  if (!columns) {
    const at = new Map([...line.matchAll(/<c r="([A-Z]+)1"[^>]*><v>(\d+)<\/v>/g)].map((m) => [names[Number(m[2])], m[1]]));
    columns = wanted.map((name) => [name, at.get(name)]);
    return;
  }
  const number = /<row r="(\d+)"/.exec(line)[1];
  rows.push(Object.fromEntries(columns.map(([name, letters]) => {
    const start = line.indexOf('<c r="' + letters + number + '"');
    const cell = start < 0 ? undefined : /<v>([^<]*)<\/v>/.exec(line.slice(start, line.indexOf('</c>', start)));
    if (!cell) {
      throw new Error('Nothing in ' + name + ' of row ' + number);
    }
    return [name, Number(cell[1])];
  })));
};
const sheet = spawn('unzip', ['-p', SHEET, 'xl/worksheets/sheet1.xml']);
sheet.stdout.setEncoding('utf8');
let rest = '';
for await (const chunk of sheet.stdout) {
  const lines = (rest + chunk).split('</row>');
  rest = lines.pop();
  lines.forEach((line) => take(line.slice(line.indexOf('<row '))));
}

// 2. Who was short in each year, and who became so
const has = (row, year) => MONEY.reduce((all, name) => all + row[name + year], 0);
const below = (months) => (row, year) => has(row, year) < (row['INCOME' + year] / 12) * months;
const count = (weighted, short) => {
  const sum = { stayed: 0, became: 0, left: 0, remained: 0 };
  for (const [row, weight] of weighted) {
    const [before, after] = [short(row, '07'), short(row, '09')];
    sum[before ? (after ? 'remained' : 'left') : after ? 'became' : 'stayed'] += weight;
  }
  const [into, out] = [sum.became / (sum.became + sum.stayed), sum.left / (sum.left + sum.remained)];
  // The same chance in each of the two years, whatever came before: what is left of a difference after two years is its square
  const year = (1 - Math.sqrt(1 - into - out)) / (into + out);
  const all = sum.stayed + sum.became + sum.left + sum.remained;
  return { into, out, intoYear: into * year, outYear: out * year, before: (sum.left + sum.remained) / all, after: (sum.became + sum.remained) / all };
};
const everyone = rows.map((row) => [row, row.WGT09]);
const month = count(everyone, below(1));
const twoWeeks = count(everyone, below(0.5));
const clear = count(everyone.filter(([row]) => below(1)(row, '07') || !below(2)(row, '07')), below(1));
/** Families drawn again and again, to see how far off the sample alone may be. */
const families = [...Map.groupBy(rows, (row) => row.YY1).values()];
let seed = 7;
const draw = () => {
  seed = (seed * 48271) % 2147483647;
  return families[Math.floor((seed / 2147483647) * families.length)];
};
const draws = Array.from({ length: 400 }, () => count(families.flatMap(() => draw().map((row) => [row, row.WGT09])), below(1)));
const range = (key) => {
  const l = draws.map((x) => x[key]).sort((a, b) => a - b);
  return [l[10], l[389]];
};
const percent = (v, digits = 0) => (v * 100).toFixed(digits) + '%';
const between = (key) => range(key).map((v) => percent(v, 1)).join(' to ');
/** Nobody comes back in between, and everybody who moves does so at once. */
const [least, most] = [1 - Math.sqrt(1 - month.into), month.into];

// 3. The United States as counted, and as a stand-in for all others
const STUDY = 0.055 + 0.129;
const mine = (row) => row.indicator === FACT;
const places = [...new Set((await records('facts')).filter((row) => row.indicator === 'households_short_of_money').map((row) => row.iso3))];
const where = 'SCFP2009panel.xlsx, weight WGT09, LIQ + CDS + SAVBND + STOCKS + BOND + NMMF below INCOME / 12, in 2007 and in 2009';
const same = { indicator: FACT, category: '' };
const facts = places.map((iso3) => ({
  ...same, iso3, value: Number(month.intoYear.toPrecision(3)), unit: 'share', year: 2009, source_id: 'fed_scf_panel_2009',
  ...(iso3 === 'USA'
    ? { locator: where, quality: 'measured', method_id: 'm_becomes_short', note: percent(month.into, 1) + ' in two years, worked out for one. Between ' + percent(least) + ' and ' + percent(most) + '. These were years of crisis, so rather high for calm ones' }
    : { locator: 'The United States, 2007 to 2009', quality: 'estimated', method_id: 'm_becomes_short_elsewhere', note: 'A guess: the number of the United States. Between ' + percent(least) + ' and ' + percent(most) + ' there, and it may be further off here' }),
}));
const check = { ...same, second_source_id: '', second_value: '', difference_pct: '', checked_by: 'researcher-1', checked_on: today };
const checks = places.map((iso3) => (iso3 === 'USA'
  ? { ...check, iso3, check: 'second_source', second_source_id: 'kvw_wp_2014', second_value: STUDY.toFixed(3), second_year: 2009, compared_value: twoWeeks.into.toFixed(3), difference_pct: ((twoWeeks.into / STUDY - 1) * 100).toFixed(1), result: Math.abs(twoWeeks.into / STUDY - 1) <= 0.1 ? 'agrees' : 'differs_open', note: 'Table 4: from the same survey, over two years, with about two weeks of pay as the line. Ours is counted with two weeks for this check' }
  : { ...check, iso3, check: 'range', result: 'no_second_source', note: 'We read no survey of this place that asks the same households twice' }));
await keep({
  by: 'researcher-1', mine, facts, checks,
  sources: [
    { source_id: 'fed_scf_panel_2009', title: 'Survey of Consumer Finances, the same families asked in 2007 and 2009, summary extract of the public data', publisher: 'Board of Governors of the Federal Reserve System', url: 'https://www.federalreserve.gov/econres/scf_2009p.htm', accessed: today, licence: 'Public domain (US government work)' },
    { source_id: 'kvw_wp_2014', title: 'The Wealthy Hand-to-Mouth. G. Kaplan, G. L. Violante and J. Weidner, working paper 20073, April 2014', publisher: 'National Bureau of Economic Research', url: 'https://www.nber.org/papers/w20073.pdf', accessed: today, licence: 'quoted for a finding; the authors keep all rights' },
  ],
  methods: [
    {
      method_id: 'm_becomes_short', title: 'Who becomes short of money within a year, counted',
      explanation: `In 2007 the American central bank asked families what they own and earn, and in 2009 it went back to the same ${families.length.toLocaleString('en-US')} families. We count who had more than a month of their own income in cash, in the bank, in shares and in bonds the first time and less than that the second time. It was ${percent(month.into, 1)} of them, ${between('into')} if we allow for the sample.

Just as many went the other way: ${percent(month.out, 1)} of those short of money no longer were. So the part of all families that is short hardly moved, from ${percent(month.before)} to ${percent(month.after)}.

From two years to one: we take the same chance in both years, whatever came before. This gives ${percent(month.intoYear, 1)}. If nobody came back in between it would be ${percent(least)}, and if everybody who moves does so at once ${percent(most)}.

Some of it is only noise near the line. Of families with over two months put aside, ${percent(clear.into, 1)} were short two years later. And 2007 to 2009 were years of crisis.`,
      formula: 'in one year = in two years x (1 - root(1 - in - out)) / (in + out)', inputs: 'households_short_of_money',
    },
    {
      method_id: 'm_becomes_short_elsewhere', title: 'Who becomes short of money within a year, where nobody asked twice',
      explanation: 'We found one country with free answers of the same families from two years, the United States. All others get its number, marked as a guess. Where work is less safe or help from the state is small, more people may become short.',
      formula: 'share = share in the United States', inputs: FACT,
    },
  ],
  formulas: [
    { method_id: 'm_becomes_short', formula_tex: String.raw`p = a\,\frac{1 - \sqrt{1 - a - b}}{a + b}`, where: 'p: become short within a year [becomes_short_of_money] | a: of those not short, were short two years later | b: of those short, no longer were two years later', numbers_tex: '', values: '' },
    { method_id: 'm_becomes_short_elsewhere', formula_tex: String.raw`p = p_{US}`, where: 'p: become short within a year [becomes_short_of_money] | p_{US}: the same in the United States', numbers_tex: '', values: '' },
  ],
});
console.log(rows.length, 'rows', families.length, 'families', places.length, 'places');
console.log('two years in', percent(month.into, 1), between('into'), 'out', percent(month.out, 1), between('out'), 'one year', percent(month.intoYear, 1), between('intoYear'), percent(month.outYear, 1), 'two weeks', percent(twoWeeks.into, 1), 'over two months', percent(clear.into, 1), percent(clear.intoYear, 1));
