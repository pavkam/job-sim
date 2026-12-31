// Why companies with employees stopped, by kind of business: too little cash or sales, sold, the owner retired. And our estimate of the part that closed for money.
// Run: node scripts/data/closing_reasons.mjs (RESUME=1 reuses the downloads in data/raw/closing_reasons)
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/closing_reasons/';
const TOPIC = 'economy_closing_reasons';
mkdirSync(RAW, { recursive: true });
/** The rows of a table of the Census Bureau, a zip with one file whose columns are split by |. It is too large to read whole, so only its head and the lines that fit. */
const table = (url, file, fits) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '500', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  const lines = execFileSync('sh', ['-c', 'unzip -p "$1" "*.dat" | LC_ALL=C grep -E "$2"', 'sh', RAW + file, '^#?GEO_?|' + fits], { encoding: 'latin1', maxBuffer: 1e8 }).split(/\r?\n/).filter(Boolean);
  const head = lines[0].replace(/^#/, '').split('|');
  return lines
    .slice(1)
    .map((line) => {
      const cells = line.split('|');
      return Object.fromEntries(head.map((name, i) => [name, cells[i]]));
    });
};
const round = (x, n = 3) => Number(x.toPrecision(n));

// ---- The two surveys. Every number is an estimate from a sample, with a relative standard error in percent
const SURVEYS = {
  2017: table('https://www2.census.gov/programs-surveys/abs/data/2017/AB1700CSCB01.zip', 'AB1700CSCB01.zip', '^0100000US.*CEASEOPS')
    .filter((r) => r.SEX === '001' && r.ETH_GROUP === '001' && r.RACE_GROUP === '00' && r.VET_GROUP === '001')
    .map((r) => ({ sector: r.NAICS2017, answer: r.BUSCHAR, flag: r.FIRMPDEMP_F, firms: Number(r.FIRMPDEMP), error: Number(r.FIRMPDEMP_S) })),
  2012: table('https://www2.census.gov/econ2012/SB/sector00/SB1200CSCB64.zip', 'SB1200CSCB64.zip', '^01[|]')
    .filter((r) => r.CBGROUP === '0000')
    .map((r) => ({ sector: r.NAICS2012, answer: r.CEASEOPS, flag: r.FIRMPDEMP_F, firms: Number(r.FIRMPDEMP), error: Number(r.FIRMPDEMP_S) })),
};
const cell = (year, sector, answer) => SURVEYS[year].find((r) => r.sector === sector && r.answer === answer && !/[A-Z]/.test(r.flag ?? ''));
/** All that had stopped: those who reported, less those still running. */
const stopped = (year, sector) => cell(year, sector, 'LS').firms - cell(year, sector, 'LI').firms;
const share = (year, sector, answer) => {
  const found = cell(year, sector, answer);
  return found ? found.firms / stopped(year, sector) : undefined;
};

const REASONS = { closings_low_sales: 'LM', closings_owner_retired: 'LJ', closings_sold: 'LQ', closings_other_reason: 'LR' };
const SAID = { LM: 'inadequate cash flow or sales', LJ: 'owner retired', LQ: 'owner sold the business', LR: 'another reason' };
// What has to do with the owner and not with money: deployed, ill, retired, died, a job that was done, another business begun.
const OWNER = ['LI01', 'LI02', 'LJ', 'LK', 'LL', 'LP'];
const KINDS = {
  21: ['mining'],
  23: ['construction'],
  '31-33': ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'],
  42: ['wholesale'],
  '44-45': ['retail'],
  '48-49': ['transport', 'logistics'],
  51: ['info_comms'],
  52: ['banking', 'insurance'],
  53: ['real_estate'],
  54: ['legal_account', 'prof_other'],
  56: ['admin_support'],
  61: ['education'],
  62: ['health', 'social_care'],
  71: ['arts_sport'],
  72: ['hotels', 'food_service'],
  81: ['personal_household'],
};
const NOW = 2017;
const BEFORE = 2012;
const LARGEST_ERROR = 30;
const facts = [];
const checks = [];
const shown = [];
/** Named for money against named for the owner, without the sold ones and without those who only said "another reason". */
const forMoney = (sector) => {
  const owner = (year) => OWNER.reduce((sum, answer) => sum + (share(year, sector, answer) ?? share(BEFORE, sector, answer) ?? 0), 0);
  const parts = [NOW, BEFORE].map((year) => ({ year, cash: share(year, sector, 'LM'), owner: owner(year), sold: share(year, sector, 'LQ') }));
  const weigh = (list) => list.reduce((sum, p) => sum + p.cash * stopped(p.year, sector), 0) / list.reduce((sum, p) => sum + (p.cash + p.owner) * stopped(p.year, sector), 0);
  return {
    value: weigh(parts),
    before: weigh([parts[1]]),
    low: Math.min(...parts.map((p) => p.cash)),
    high: Math.max(...parts.map((p) => 1 - p.owner / (1 - p.sold))),
  };
};
for (const [sector, kinds] of Object.entries(KINDS)) {
  const several = kinds.length > 1;
  const place = (year, answer) => (year === NOW ? 'AB1700CSCB01, CEASEOPS ' : 'SB1200CSCB64, CEASEOPS ') + answer + ' / (LS - LI), FIRMPDEMP, NAICS ' + sector;
  const whole = several ? '. The survey has one number for the whole sector, which we use for each kind in it' : '';
  const good = (year, answer) => (cell(year, sector, answer)?.error ?? 100) <= LARGEST_ERROR && cell(year, sector, answer).firms > 0;
  for (const kind of kinds) {
    for (const [id, answer] of Object.entries(REASONS)) {
      if (!good(NOW, answer)) {
        continue;
      }
      const value = share(NOW, sector, answer);
      facts.push(['USA', id, kind, round(value), 'share', NOW, 'census_abs_2017', place(NOW, answer), several ? 'estimated' : 'measured', 'm_closing_reasons', 'Answer "' + SAID[answer] + '". Several answers were allowed. Relative standard error of the count ' + cell(NOW, sector, answer).error + '%' + whole]);
      if (good(BEFORE, answer)) {
        const other = share(BEFORE, sector, answer);
        const gap = (100 * (value - other)) / other;
        checks.push(['USA', id, kind, 'range', 'census_sbo_2012', round(other), round(gap), Math.abs(gap) <= 25 ? 'agrees' : 'differs_open', WHO, READ, 'The same question five years earlier, in the survey before this one, by the same office. Not an independent source' + (Math.abs(gap) <= 25 ? '' : '. We don’t know what part of the gap is the years and what part the new survey'), BEFORE, '']);
      } else {
        checks.push(['USA', id, kind, 'second_source', '', '', '', 'no_second_source', WHO, READ, 'The number of 2012 is too uncertain to compare with', '', '']);
      }
    }
    if (good(NOW, 'LM') && good(BEFORE, 'LM') && cell(NOW, sector, 'LQ') && cell(BEFORE, sector, 'LQ')) {
      const m = forMoney(sector);
      shown.push([sector, kind, m.value, m.low, m.high, m.before].map((x) => (typeof x === 'number' ? x.toFixed(2) : x)).join(' '));
      facts.push(['USA', 'closings_for_money', kind, round(m.value, 2), 'share', NOW, 'census_abs_2017', place(NOW, 'LM, LI01, LI02, LJ, LK, LL, LP, LQ') + ', and SB1200CSCB64 for 2012', 'estimated', 'm_closings_for_money', 'Our estimate from the surveys of 2012 and 2017 together. It could be anything from ' + m.low.toFixed(2) + ' to ' + m.high.toFixed(2) + whole]);
      const gap = (100 * (m.value - m.before)) / m.before;
      checks.push(['USA', 'closings_for_money', kind, 'range', 'census_sbo_2012', round(m.before, 2), round(gap), Math.abs(gap) <= 25 ? 'agrees' : 'differs_open', WHO, READ, 'The same estimate from the survey of 2012 alone. It is one of the two that went into ours, so this shows how much the years differ and proves nothing', BEFORE, '']);
    }
  }
}

const METHODS = [
  ['m_closing_reasons', 'Why companies stopped, as their owners say', "The Census Bureau asked the owners of companies with employees whether the company had stopped, and why. The number is the share of those that had stopped whose owner ticked this reason.\n\nSeveral reasons could be ticked, so the shares add up to more than one. In 2017 one in five ticked \"another reason\", in 2012 one in three.\n\nWho answers is a weak spot. Closed companies are harder to reach, so some are probably missing. Where the uncertainty from the sample is above 30%, we leave the number out. Where the survey has one number for several of our kinds, each gets it, marked as an estimate.", 'owners who ticked the reason / owners whose company had stopped', ''],
  ['m_closings_for_money', 'What part of closings is about money', "A company that is sold goes on, so it isn't a closing here. Of the rest we compare two groups: those whose owner named too little cash or sales, and those whose owner named a reason of their own, that is retired, ill, died, away with the army, a single job that was done, or another business begun.\n\nThe estimate is the first group as a share of both. It takes for granted that those who only said \"another reason\" are split in the same way. Nobody knows that, so the note gives a wide range. At its lower end stand only those who named money, among all that stopped. At its upper end stand all but those who named a reason of their own.\n\nWe put the surveys of 2012 and 2017 together. In 2012 more owners named money than in 2017. Where a small reason is kept secret for 2017, we take its share of 2012.", 'named money / (named money + named a reason of the owner), 2012 and 2017 together', 'closings_low_sales;closings_owner_retired;closings_sold;closings_other_reason'],
];
const FORMULAS = [
  ['m_closing_reasons', 'r = \\dfrac{A_r}{R - L}', 'r: share that names this reason [closings_low_sales] | A_r: companies whose owner ticked it | R: companies that reported whether they still run | L: companies that still run', '', ''],
  ['m_closings_for_money', 'm = \\dfrac{\\sum_t C_t}{\\sum_t (C_t + W_t)}', 'm: part of closings that is about money [closings_for_money] | C_t: companies whose owner named too little cash or sales [closings_low_sales] | W_t: all ticks for a reason of the owner | t: 2012 and 2017', '', ''],
];
const csv = (rows) => rows.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
const order = (rows) => rows.sort((a, b) => (a[1] + a[2] < b[1] + b[2] ? -1 : 1));
writeFileSync('data/facts/' + TOPIC + '.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...order(facts)]));
writeFileSync('data/checks/' + TOPIC + '.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...order(checks)]));
writeFileSync('data/methods/' + TOPIC + '.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], ...METHODS]));
writeFileSync(
  'data/sources/' + TOPIC + '.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ['census_abs_2017', 'Annual Business Survey 2017, characteristics of businesses, reasons that the business ceased operations', 'U.S. Census Bureau', 'https://www2.census.gov/programs-surveys/abs/data/2017/', READ, 'Public domain (US government)'],
    ['census_sbo_2012', 'Survey of Business Owners 2012, table SB1200CSCB64, reasons that a business ceased operations', 'U.S. Census Bureau', 'https://www2.census.gov/econ2012/SB/sector00/', READ, 'Public domain (US government)'],
  ]),
);
const have = readFileSync('data/formulas/methods.csv', 'utf8');
writeFileSync('data/formulas/methods.csv', have + (FORMULAS.some((m) => have.includes('\n' + m[0] + ',')) ? '' : csv(FORMULAS)));
console.log(facts.length, 'numbers', JSON.stringify(checks.reduce((all, c) => ({ ...all, [c[7]]: (all[c[7]] ?? 0) + 1 }), {})));
const all = forMoney('00');
console.log('all kinds', [all.value, all.low, all.high, all.before].map((x) => x.toFixed(2)).join(' '));
console.log(shown.join('\n'));
await save();
