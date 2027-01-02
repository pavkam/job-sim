// Businesses of one person, by kind: what the middle one takes in and how many take in little. And what owners started with.
// Run: node scripts/data/own_business.mjs (RESUME=1 reuses the downloads in data/raw/own_business)
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/own_business/';
const TOPIC = 'economy_own_business';
mkdirSync(RAW, { recursive: true });
/** Rows of a zipped table of the Census Bureau whose columns are split by |. It is too large to read whole, so only its head and the lines that fit. */
const table = (url, file, fits) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '500', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  const lines = execFileSync('sh', ['-c', 'unzip -p "$1" "*.dat" | LC_ALL=C grep -E "$2"', 'sh', RAW + file, '^#?GEOTYPE|' + fits], { encoding: 'latin1', maxBuffer: 1e8 }).split(/\r?\n/).filter(Boolean);
  const head = lines[0].replace(/^#/, '').split('|');
  return lines.slice(1).map((line) => {
    const cells = line.split('|');
    return Object.fromEntries(head.map((name, i) => [name, cells[i]]));
  });
};
const round = (x, n = 3) => Number(x.toPrecision(n));
const sum = (list) => list.reduce((a, b) => a + b, 0);

// ---- Nonemployer Statistics: every business without employees that files taxes, by what it takes in. From tax records, no sample
const EDITIONS = {
  2024: ['https://www2.census.gov/programs-surveys/nonemployer-statistics/data/2024/NONEMP2024.zip', 'NONEMP2024.zip'],
  2023: ['https://www2.census.gov/programs-surveys/nonemployer-statistics/data/2023/NS2300NONEMP.zip', 'NS2300NONEMP.zip'],
};
const NOW = 2024;
const BEFORE = 2023;
/** The classes of takings, each with the amount at which it ends. */
const ENDS = { 111: 5000, 118: 10000, 119: 25000, 121: 50000, 122: 100000, 123: 250000, 125: 500000, 131: 1000000, 133: 2500000, 141: 5000000, 1411: Infinity };
const LITTLE = 25000;
const counted = {};
for (const [year, [url, file]] of Object.entries(EDITIONS)) {
  counted[year] = {};
  for (const r of table(url, file, '^01[|]')) {
    if (r.LFO === '001' && r.NESTAB !== '') {
      (counted[year][r.NAICS2022] ??= {})[r.RCPSZES] = Number(r.NESTAB);
    }
  }
}
const KINDS = {
  mining: ['211', '212', '213'],
  mfg_food: ['311', '312'],
  mfg_light: ['313', '314', '315', '316', '321', '322', '323', '337', '339'],
  mfg_process: ['324', '325', '326', '327'],
  mfg_metal: ['331', '332', '333'],
  mfg_elec_veh: ['334', '335', '336'],
  construction: ['23'],
  wholesale: ['42'],
  retail: ['44-45'],
  transport: ['481', '483', '484', '485', '486', '487'],
  logistics: ['488', '492', '493'],
  hotels: ['721'],
  food_service: ['722'],
  info_comms: ['51', '5415'],
  banking: ['522', '523'],
  insurance: ['524'],
  real_estate: ['531'],
  legal_account: ['5411', '5412'],
  prof_other: ['5413', '5414', '5416', '5417', '5418', '5419'],
  admin_support: ['532', '561'],
  education: ['61'],
  // Without hospitals (622), where nobody works alone.
  health: ['621'],
  social_care: ['623', '624'],
  arts_sport: ['71'],
  personal_household: ['81'],
};
const takings = (year, codes) => {
  const there = codes.filter((c) => counted[year][c]?.['001']);
  const all = sum(there.map((c) => counted[year][c]['001']));
  // A class that is empty or kept secret isn't in the table. What is missing is checked below against the whole.
  const classes = Object.keys(ENDS).sort((a, b) => ENDS[a] - ENDS[b]).map((id) => ({ end: ENDS[id], firms: sum(there.map((c) => counted[year][c][id] ?? 0)) }));
  const told = sum(classes.map((c) => c.firms));
  const share = sum(classes.filter((c) => c.end <= LITTLE).map((c) => c.firms)) / told;
  let below = 0;
  let from = 0;
  for (const { end, firms } of classes) {
    if (below + firms >= told / 2) {
      const part = (told / 2 - below) / firms;
      // On a scale of ratios, but for the lowest class, which begins at nothing.
      return { all, told, share, there, middle: from === 0 ? end * part : from * (end / from) ** part };
    }
    below += firms;
    from = end;
  }
  throw new Error('No middle for ' + codes.join(' '));
};

// ---- Survey of Business Owners 2012: with how much money the business was started or bought
const START = table('https://www2.census.gov/programs-surveys/sbo/data/2012/SB1200CSCB16.zip', 'SB1200CSCB16.zip', '^01[|]').filter((r) => r.CBGROUP === '9996');
const STEPS = { GM: 5000, GN: 10000, GO: 25000, GP: 50000, GQ: 100000, GR: 250000, GS: 1000000, GS01: 3000000, GS02: Infinity };
const SECTORS = {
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
const LARGEST_ERROR = 30;
/** Of those who named an amount. who is FIRMNOPD (nobody employed) or FIRMPDEMP (with employees). */
const started = (sector, who) => {
  const classes = Object.keys(STEPS).map((id) => {
    const r = START.find((row) => row.NAICS2012 === sector && row.ACQBUSCAP === id);
    const known = r && !/[A-Z]/.test(r[who + '_F'] ?? '') && Number(r[who + '_S']) <= LARGEST_ERROR;
    return { end: STEPS[id], firms: r ? Number(r[who]) : 0, known, error: r ? Number(r[who + '_S']) : undefined };
  });
  const told = sum(classes.map((c) => c.firms));
  let below = 0;
  let from = 0;
  for (const { end, firms, known } of classes) {
    if (below + firms >= told / 2) {
      const part = (told / 2 - below) / firms;
      return { small: classes[0].firms / told, sure: known && classes[0].known, told, middle: from === 0 ? end * part : from * (end / from) ** part };
    }
    below += firms;
    from = end;
  }
  return undefined;
};

const facts = [];
const checks = [];
const shown = [];
const put = (id, kind, value, unit, year, source, locator, quality, method, note) => facts.push(['USA', id, kind, round(value), unit, year, source, locator, quality, method, note]);
const NOTE = 'Businesses without employees that pay federal income tax and take in $1,000 or more a year. Before costs, so it is not what the owner earns. Many are a second job';
for (const [kind, codes] of Object.entries(KINDS)) {
  const now = takings(NOW, codes);
  const old = takings(BEFORE, codes);
  if (now.told < 0.97 * now.all || now.there.length < codes.length) {
    shown.push(kind + ' left out: ' + round(now.told / now.all) + ' told, ' + now.there.join(' '));
    continue;
  }
  shown.push([kind.padEnd(18), String(now.all).padStart(8), round(now.share, 2), Math.round(now.middle), '| 2023', round(old.share, 2), Math.round(old.middle)].join(' '));
  const place = 'NESTAB by RCPSZES, LFO 001, United States, NAICS ' + now.there.join(' ');
  for (const [id, key, unit, quality, method] of [
    ['own_business_small', 'share', 'share', 'measured', 'm_own_business_small'],
    ['own_business_takings', 'middle', 'usd_per_year', 'estimated', 'm_own_business_takings'],
  ]) {
    put(id, kind, now[key], unit, NOW, 'census_nonemployer', 'NONEMP2024, ' + place, quality, method, NOTE);
    const gap = (100 * (now[key] - old[key])) / old[key];
    checks.push(['USA', id, kind, 'range', 'census_nonemployer', round(old[key]), round(gap), Math.abs(gap) <= 10 ? 'agrees' : 'differs_open', WHO, READ, 'The same statistic a year before, NS2300NONEMP. Not an independent source', BEFORE, '']);
  }
}
for (const [sector, kinds] of Object.entries(SECTORS)) {
  const alone = started(sector, 'FIRMNOPD');
  const staff = started(sector, 'FIRMPDEMP');
  shown.push(['start', sector.padEnd(6), alone?.sure, alone && round(alone.small, 2), alone && Math.round(alone.middle), '| with staff', staff?.sure, staff && round(staff.small, 2), staff && Math.round(staff.middle)].join(' '));
  for (const kind of kinds) {
    const wider = kinds.length > 1 ? '. The survey has one number for ' + kinds.join(' and ') + ', which we use for each' : '';
    for (const [id, found, who, field] of [
      ['own_business_start_money', alone, 'without employees', 'FIRMNOPD'],
      ['employer_start_money', staff, 'with employees', 'FIRMPDEMP'],
    ]) {
      if (!found?.sure) {continue;}
      put(id, kind, found.middle, 'usd', 2012, 'census_sbo_start_money', 'SB1200CSCB16, ACQBUSCAP GM to GS02, ' + field + ', CBGROUP 9996, NAICS ' + sector, 'estimated', 'm_start_money', 'What the owner of the middle business ' + who + ' started or bought it with, among those who named an amount. Dollars of the year it began' + wider);
      checks.push(['USA', id, kind, 'second_source', '', '', '', 'no_second_source', WHO, READ, 'No other count by kind of business was found that may be used', '', '']);
    }
  }
}

const METHODS = [
  ['m_own_business_small', 'Small businesses of one person', 'The US tax records say for each kind of business how many without employees took in how much in the year. The number is the share that took in less than $25,000.\n\nIt is what came in, before any cost. For many it is a second job.', 'businesses that took in under $25,000 / all without employees', ''],
  ['m_own_business_takings', 'What the middle business of one person takes in', 'Half of the businesses without employees take in more than this in a year and half less.\n\nThe tax records give only classes, such as $10,000 to $24,999. We look for the class that holds the middle one and place it inside on a scale of ratios, because twice as much is as large a step from 10,000 as from 20,000. So the number can be off by a part of its class.\n\nWhat owners earn\nThese are receipts before costs. In the 2024 US Census Survey of Income and Program Participation, self-employed people working all year for at least 35 hours a week had median earnings of $50,040 for 2023. The top tenth started at 5.21 times the median and 17.85% earned zero or lost money.\n\nOur examples assume how much sellers differ. The top tenth starts at 1.26 times the median with a sales spread of 0.4 and a year to learn, or 1.48 with a spread of 0.9 and three years. Both miss much of the observed spread. We have only head counts for year-to-year falls. Longitudinal weights and replicate errors remain unverified. These comparisons do not set a default.', 'place of the middle one inside its class', 'own_business_small'],
  ['m_start_money', 'The money a business starts with', "The US Census Bureau asked owners in 2012 with how much money the business was started or bought. The answers are classes. We look for the class that holds the middle one among those who named an amount, and place it inside on a scale of ratios.\n\nThree in ten owners who work alone said that the question doesn't fit them. They aren't counted, and most of them probably needed nothing. One in five owners with employees didn't know. Many businesses began long before 2012, and the amounts are in dollars of that time.\n\nOnly those still open in 2012 were asked.", 'place of the middle one inside its class', ''],
];
const FORMULAS = [
  ['m_own_business_small', 's = \\dfrac{N_{<25}}{N}', 's: share that takes in little [own_business_small] | N_{<25}: businesses that took in under $25,000 | N: all without employees', '', ''],
  ['m_own_business_takings', 'm = a \\left(\\dfrac{b}{a}\\right)^{\\frac{N/2 - B}{n}}', 'm: takings of the middle one [own_business_takings] | a: where its class begins | b: where it ends | N: all businesses | B: those in lower classes | n: those in this class', '', ''],
  ['m_start_money', 'm = a \\left(\\dfrac{b}{a}\\right)^{\\frac{N/2 - B}{n}}', 'm: money of the middle one [own_business_start_money] | a: where its class begins | b: where it ends | N: all that named an amount | B: those in lower classes | n: those in this class', '', ''],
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
    ['census_nonemployer', 'Nonemployer Statistics 2023 and 2024', 'U.S. Census Bureau', 'https://www2.census.gov/programs-surveys/nonemployer-statistics/data/', READ, 'Public domain (US government)'],
    ['census_sbo_start_money', 'Survey of Business Owners 2012, amount of start-up or acquisition capital by industry, SB1200CSCB16', 'U.S. Census Bureau', 'https://www2.census.gov/programs-surveys/sbo/data/2012/', READ, 'Public domain (US government)'],
  ]),
);
const have = readFileSync('data/formulas/methods.csv', 'utf8');
writeFileSync('data/formulas/methods.csv', have + (FORMULAS.some((m) => have.includes('\n' + m[0] + ',')) ? '' : csv(FORMULAS)));
console.log(facts.length, 'numbers', JSON.stringify(checks.reduce((all, c) => ({ ...all, [c[7]]: (all[c[7]] ?? 0) + 1 }), {})));
console.log(shown.join('\n'));
await save();
