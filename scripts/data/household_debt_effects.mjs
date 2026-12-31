// Effects for household debt in a slump: how much people who lose their job borrow, and how the stock of household
// debt falls through write-offs and repayment. Each number is checked against the text of its source, which must be
// in data/raw/debt (downloaded by this script unless RESUME=1). Writes data/effects/household_debt.csv and
// data/sources/household_debt.csv. Downloads are data: they are parsed, never executed. Needs pdftotext.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/debt';
const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (data research)';
mkdirSync(RAW, { recursive: true });

const SOURCES = [
  ['bhp_2020_w27026', 'Can the Unemployed Borrow? Implications for Public Insurance (NBER Working Paper 27026)', 'J. Carter Braxton; Kyle F. Herkenhoff; Gordon M. Phillips (NBER)', 'https://www.nber.org/system/files/working_papers/w27026/w27026.pdf', 'bhp_w27026.pdf'],
  ['hop_2019_w26354', 'Credit Smoothing (NBER Working Paper 26354)', 'Sean Hundtofte; Arna Olafsson; Michaela Pagel (NBER)', 'https://www.nber.org/papers/w26354', 'hop_abs.html'],
  ['sullivan_2002', 'Borrowing During Unemployment: Unsecured Debt as a Safety Net (IPR Working Paper 02-06)', 'James X. Sullivan (Institute for Policy Research, Northwestern University)', 'https://www.ipr.northwestern.edu/documents/working-papers/2002/IPR-WP-02-06.pdf', 'sul_ipr.pdf'],
  ['nyfed_ci19_2', 'The Financial Crisis at the Kitchen Table: Trends in Household Debt and Credit (Current Issues in Economics and Finance 19-2)', 'Meta Brown; Andrew Haughwout; Donghoon Lee; Wilbert van der Klaauw (Federal Reserve Bank of New York)', 'https://www.newyorkfed.org/research/current_issues/ci19-2.pdf', 'nyfed_ci19-2.pdf'],
];
const text = {};
for (const [id, , , url, file] of SOURCES) {
  const path = RAW + '/' + file;
  if (!(process.env.RESUME === '1' && existsSync(path))) {
    curl(['-sS', '-L', '--max-time', '180', '-A', UA, '-o', path, url]);
  }
  const raw = file.endsWith('.pdf') ? execFileSync('pdftotext', ['-q', path, '-']).toString() : execFileSync('cat', [path]).toString().replace(/<[^>]+>/g, ' ');
  text[id] = raw.replace(/\s+/g, ' ');
}
/** Fails unless the source says this, so a number never outlives its quote. */
const says = (id, quote) => {
  if (!text[id].includes(quote)) {
    throw new Error(id + ' does not say: ' + quote);
  }
  return quote;
};

const UNIT_BORROW = 'share of the earnings lost after a job loss that is borrowed (negative: paid back)';
const EFFECTS = [
  {
    id: 'borrow_after_job_loss_unconstrained',
    cause: 'job_loss',
    outcome: 'household_debt',
    form: 'share',
    d: 0.1,
    lo: 0.05,
    hi: 0.15,
    unit: UNIT_BORROW,
    applies: 'WLD',
    src: ['bhp_2020_w27026', 'sullivan_2002'],
    loc:
      'Braxton, Herkenhoff and Phillips, section 1.4: "' +
      says('bhp_2020_w27026', 'Individuals in the fourth credit score quintile replace 9 percent of their lost earnings by borrowing, while individuals in the highest credit score quintile replace 15 percent') +
      '"; Sullivan, abstract: "' +
      says('sullivan_2002', 'increasing unsecured debt on average by 10 cents for each dollar of earnings lost') +
      '"',
    conf: 'medium',
    note: 'People with savings or good credit who lose their job borrow about a tenth of what they no longer earn, on cards and overdrafts. Measured in the United States; low and high are the two top credit-score fifths and half of the default.',
  },
  {
    id: 'borrow_after_job_loss_constrained',
    cause: 'job_loss',
    outcome: 'household_debt',
    form: 'share',
    d: -0.02,
    lo: -0.02,
    hi: 0,
    unit: UNIT_BORROW,
    applies: 'WLD',
    src: ['bhp_2020_w27026', 'sullivan_2002', 'hop_2019_w26354'],
    loc:
      'Braxton, Herkenhoff and Phillips, section 1.4: "' +
      says('bhp_2020_w27026', 'Individuals in the lowest credit score quintile reduce their credit balances by 2.1% of lost earnings') +
      '"; Sullivan, abstract: "' +
      says('sullivan_2002', 'households with low initial wealth do not use unsecured debt to supplement lost earnings') +
      '"; Hundtofte, Olafsson and Pagel, abstract: "' +
      says('hop_2019_w26354', 'unemployment does not induce a borrowing response at the individual level') +
      '"',
    conf: 'low',
    note: 'People without savings or good credit do not borrow when they lose their job; if anything they pay a little back or default. On average over everyone who loses a job, borrowing is about zero.',
  },
  {
    id: 'household_writeoff_rate_slump',
    cause: 'slump',
    outcome: 'household_debt',
    form: 'rate',
    d: 0.018,
    lo: 0.005,
    hi: 0.025,
    unit: 'share of all household debt written off by lenders in a year of a deep slump',
    applies: 'WLD',
    src: ['nyfed_ci19_2'],
    loc:
      'New York Fed, Current Issues 19-2, p. 5: "' +
      says('nyfed_ci19_2', 'charge-offs on mortgage debt total around $1.3 trillion from 2007 through 2011') +
      '", over household debt of 14.2 trillion dollars at the end of 2007 (BIS total credit to households), over five years',
    conf: 'low',
    note: 'In the United States 2007-2011 lenders wrote off about 1.8% of all household debt a year, mostly home loans. That is gross: lenders got part back by selling the homes. Where borrowers stay liable for the whole loan, as in Spain, far less is written off; the low end is our judgement for those countries, not a measurement.',
  },
  {
    id: 'household_net_repayment_slump',
    cause: 'slump',
    outcome: 'household_debt',
    form: 'rate',
    d: 0.01,
    lo: 0,
    hi: 0.02,
    unit: 'share of all household debt paid down in a year of a deep slump, beyond new borrowing and write-offs',
    applies: 'WLD',
    src: ['nyfed_ci19_2'],
    loc:
      'New York Fed, Current Issues 19-2, p. 6: "' +
      says('nyfed_ci19_2', 'by 2010 consumers reduced their cash flows by $138 billion to reduce this debt') +
      '", against about 13.8 trillion dollars of household debt (BIS, end of 2010); before the crisis borrowing had added about $350 billion a year',
    conf: 'low',
    note: 'In a deep slump households as a whole stop borrowing and pay down about 1% of what they owe each year, besides what is written off. One country and one slump; high and low are our range around it.',
  },
];

const q = v => (/[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
const effHead = 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note';
writeFileSync('data/effects/household_debt.csv', [effHead, ...EFFECTS.map(e => [e.id, e.cause, e.outcome, e.form, e.d, e.lo, e.hi, e.unit, 0, e.applies, e.src.join('|'), e.loc, e.conf, e.note].map(q).join(','))].join('\n') + '\n');
writeFileSync('data/sources/household_debt.csv', ['source_id,title,publisher,url,accessed,licence', ...SOURCES.map(([id, title, pub, url]) => [id, title, pub, url, READ, 'quoted for figures; working paper or article, free to read'].map(q).join(','))].join('\n') + '\n');
console.log(EFFECTS.length + ' effects, ' + SOURCES.length + ' sources');
await save();
