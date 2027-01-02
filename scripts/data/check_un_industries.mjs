// The second look at what each kind of business adds in places that are read from the United Nations, and in Taiwan.
// Run: node scripts/data/check_un_industries.mjs [--write] [--verify]   (without either it only calculates)
// Needs the files named in docs/research/checking_un_industries.md in data/raw/un_review, as they were read for the records.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createReadStream, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { model } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { middle, reviewOf, total } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';
import { codesByName } from './lib/undata.mjs';
import {
  cutToFit,
  earnedByTheGround,
  minesAndPower,
  sectionsIn,
  spread,
  valueOf,
  withFood,
} from './lib/un-branches.ts';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const RAW = 'data/raw/un_review/';
const records = await model();
const reviews = reviewOf(records, 'job-shock-dev', '2027-01-02', ['sector_value_added']);
const scope = reviews.facts.filter(fact => reviews.state(fact) === 'open');
const facts = records.rows.facts.map(r => r.cells);
const numbers = indicator =>
  new Map(
    facts
      .filter(f => f.indicator === indicator)
      .map(f => [f.iso3 + '/' + (f.category ?? ''), Number(f.value)]),
  );
const jobs = numbers('employment_by_sector');
const gdps = numbers('gdp');

// What the files hold.
const codeOf = codesByName(readTable('data/taxonomy/countries.csv').map(c => [c.name, c.iso3]));
// The main aggregates write some names in full.
const LONG = {
  'Bolivia (Plurinational State of)': 'BOL',
  'China (mainland)': 'CHN',
  'China, Hong Kong SAR': 'HKG',
  Congo: 'COG',
  "Democratic People's Republic of Korea": 'PRK',
  'Iran, Islamic Republic of': 'IRN',
  'Kingdom of Eswatini': 'SWZ',
  "Lao People's Democratic Republic": 'LAO',
  'Micronesia (Federated States of)': 'FSM',
  'Republic of Moldova': 'MDA',
  'Republic of North Macedonia': 'MKD',
  'Sao Tome and Principe': 'STP',
  'State of Palestine': 'PSE',
  'Syrian Arab Republic': 'SYR',
  'United Kingdom of Great Britain and Northern Ireland': 'GBR',
  'United Republic of Tanzania: Mainland': 'TZA',
  'Venezuela (Bolivarian Republic of)': 'VEN',
};
const lines = file =>
  execFileSync('unzip', ['-p', RAW + file], { encoding: 'utf8', maxBuffer: 2 ** 30 })
    .split(/\r?\n/)
    .slice(1)
    .filter(Boolean)
    .map(parseLine);
const reported = new Map();
const wantedYears = new Set(scope.filter(f => f.locator.includes('Table 2.4')).map(f => f.year));
for (const year of wantedYears) {
  for (const [name, , , item, code, of, series, , , , value] of lines('table24_' + year + '.zip')) {
    const iso3 = value !== undefined && value.trim() !== '' && codeOf(name);
    if (iso3) {
      const id = [iso3, of, series].join('/');
      (reported.get(id) ?? reported.set(id, new Map()).get(id)).set(code || item, Number(value));
    }
  }
}
const aggregates = new Map();
for (const table of ['101', '201']) {
  for (const [name, year, item, value] of lines('undata_' + table + '_USD.zip')) {
    if (year === '2024' && !/^(Former |Yemen: Former |.*: Zanzibar)/.test(name) && value !== '') {
      const letters = /\(ISIC (.+)\)$/.exec(item)?.[1] ?? item;
      (aggregates.get(name) ?? aggregates.set(name, new Map()).get(name)).set(
        letters,
        Number(value),
      );
    }
  }
}
const GDP = 'Gross Domestic Product (GDP)';
const byCode = new Map(
  [...aggregates].map(([name, items]) => [LONG[name] ?? codeOf(name) ?? name, items]),
);
const seriesOf = file => {
  const out = new Map();
  for (const { countryiso3code: iso3, date, value } of JSON.parse(
    readFileSync(RAW + file, 'utf8'),
  )[1]) {
    if (value !== null) {
      (out.get(iso3) ?? out.set(iso3, new Map()).get(iso3)).set(Number(date), value / 100);
    }
  }
  return out;
};
const rents = ['PETR', 'NGAS', 'COAL', 'MINR'].map(one => seriesOf('rent_' + one + '.json'));
const food = seriesOf('NV.MNF.FBTO.ZS.UN.json');
const earned = iso3 => earnedByTheGround(rents.map(one => one.get(iso3) ?? new Map()));

// What a worker adds in each kind against the average of the country, and the usual size of the kind, in places whose accounts tell it apart.
const LAW = ['legal_account', 'prof_other'];
const tellsApart = f =>
  ['eurostat_nama', 'oecd_nasu'].includes(f.source_id) &&
  Number(f.value) > 0 &&
  (f.quality === 'measured' ||
    (LAW.includes(f.category) &&
      f.method_id === 'm_law_firms' &&
      f.note.includes('value added of the two in the business statistics')));
const perWorker = new Map();
const size = new Map();
for (const [kind, rows] of Map.groupBy(reviews.facts.filter(tellsApart), f => f.category)) {
  const ratios = rows
    .map(f => Number(f.value) / jobs.get(f.iso3 + '/' + kind))
    .filter(x => Number.isFinite(x) && x > 0);
  perWorker.set(kind, middle(ratios));
  size.set(kind, middle(rows.map(f => Number(f.value))));
}
const weigh = iso3 => kind =>
  jobs.has(iso3 + '/agri') ? jobs.get(iso3 + '/' + kind) * perWorker.get(kind) : size.get(kind);

/** The line of the UN's tables that a record names, without what stands before it. */
const lineOf = f => f.locator.replace(/^NV\.MNF.*?(?=UNdata)/, '');
const together = Map.groupBy(
  reviews.facts.filter(f => f.locator.includes('UNdata')),
  f => f.iso3 + ' ' + lineOf(f),
);
/** The seven branches, as the UN's main aggregates write them. */
const BRANCHES = ['A-B', 'C-E', 'F', 'G-H', 'I', 'J-P'];

const wholeOf = fact => {
  const { iso3, year } = fact;
  if (fact.locator.includes('Main Aggregates')) {
    const isic = /ISIC rev\. 3 (.+?), over GDP/.exec(fact.locator)[1];
    const items = byCode.get(iso3);
    assert(items && year === '2024', iso3);
    const get = code => items.get(code) ?? 0;
    const branch = isic === 'C-E less D' ? get('C-E') - get('D') : get(isic);
    const cut = cutToFit(BRANCHES.map(get), items.get('Total Value Added'), items.get(GDP));
    return { share: branch / items.get(GDP), cut };
  }
  const [, series, sections] = /series (\d+), (?:\d{4}, )?ISIC [Rr]ev\. 4 (.+) over B\.1\*g/.exec(
    fact.locator,
  );
  const account = reported.get([iso3, year, series].join('/'));
  assert(account, iso3 + ' ' + fact.locator);
  const { plus, less } = sectionsIn(sections);
  const missing = sections.includes('less reported components');
  const sum =
    valueOf(account, plus) -
    (missing
      ? total(plus.map(code => account.get(code) ?? 0))
      : less.length
        ? valueOf(account, less)
        : 0);
  return { share: sum / account.get('B.1*g'), cut: 1, account };
};

/** All kinds on the line of a record, shared anew from the line itself. */
const sharesOf = fact => {
  const { iso3 } = fact;
  const { share, cut, account } = wholeOf(fact);
  const whole = share * cut;
  const kinds = together.get(iso3 + ' ' + lineOf(fact)).map(f => f.category);
  const weights = new Map(kinds.map(kind => [kind, weigh(iso3)(kind)]));
  const both = kinds.length === 2 && weights.has('mining') && weights.has('utilities');
  if (both && /ground earns/i.test(fact.note)) {
    return minesAndPower(whole, earned(iso3), {
      mining: weights.get('mining'),
      utilities: weights.get('utilities'),
    });
  }
  // Malta reports water and waste by themselves, and power only together with the mines.
  const least = fact.note.includes('Water and waste alone account')
    ? new Map([['utilities', account.get('E') / account.get('B.1*g')]])
    : undefined;
  const shares = spread(whole, weights, least);
  const named = reviews.known(iso3, 'sector_value_added', 'mfg_food')?.locator;
  const years = /^NV\.MNF\.FBTO\.ZS\.UN, mean of (\d{4}(?:, \d{4})*)/.exec(named ?? '');
  if (!kinds.includes('mfg_food') || !years) {
    return shares;
  }
  const parts = years[1].split(', ').map(year => food.get(iso3).get(Number(year)));
  return withFood(shares, total(parts) / parts.length);
};

// The world: the sum of all places in the UN's table, and inside a branch the places that have all 28 kinds.
const places = [...aggregates.values()].filter(items => items.get(GDP) > 0);
const inWorld = code => total(places.map(items => items.get(code) ?? 0));
const kindsOf = new Map(
  [
    ...Map.groupBy(
      reviews.facts.filter(f => f.iso3 !== 'WLD'),
      f => f.iso3,
    ),
  ].filter(([iso3, rows]) => rows.length === 28 && gdps.get(iso3 + '/') > 0),
);
const money = kind =>
  total(
    [...kindsOf].map(
      ([iso3, rows]) => gdps.get(iso3 + '/') * Number(rows.find(f => f.category === kind).value),
    ),
  );
const worldShare = fact => {
  const isic = /ISIC Rev\. 3 (.+)\.$/.exec(fact.locator)[1];
  const branch = isic === 'C-E less D' ? inWorld('C-E') - inWorld('D') : inWorld(isic);
  const kinds = together.get('WLD ' + lineOf(fact)).map(f => f.category);
  return ((branch / inWorld(GDP)) * money(fact.category)) / total(kinds.map(money));
};

// Taiwan: the OECD's tables of trade in value added over GDP of the same year from the IMF.
const taiwan = new Map();
let head;
for await (const line of createInterface({ input: createReadStream(RAW + 'valu.csv') })) {
  const cells = parseLine(line);
  head ??= Object.fromEntries(cells.map((name, k) => [name, k]));
  const of = name => cells[head[name]];
  if (
    of('REF_AREA') === 'TWN' &&
    of('TIME_PERIOD') === '2022' &&
    of('COUNTERPART_AREA') === 'W' &&
    of('UNIT_MEASURE') === 'USD' &&
    of('MEASURE') === 'VALU'
  ) {
    taiwan.set(of('ACTIVITY'), Number(of('OBS_VALUE')) * 10 ** Number(of('UNIT_MULT')));
  }
}

/** What the record should say, and how it was found. */
const secondOf = fact => {
  const { iso3, category, quality } = fact;
  if (iso3 === 'WLD') {
    return [
      worldShare(fact),
      'The branch of all ' +
        places.length +
        ' places in the table over their GDP' +
        (fact.method_id === 'm_industries_world'
          ? ', shared by the money that this kind adds in ' +
            kindsOf.size +
            ' places with all 28 kinds. Those shares are records of ours.'
          : '.'),
    ];
  }
  if (fact.note.includes('no separate figure for agriculture')) {
    const { account } = wholeOf(fact);
    const sections = [...account].filter(([code]) => /^[A-U](\+[A-U])*$/.test(code));
    // A single line inside a sum would count twice.
    const outer = sections.filter(
      ([code]) => !sections.some(([sum]) => sum !== code && sum.split('+').includes(code)),
    );
    const left =
      (account.get('B.1g') - total(outer.map(([, value]) => value))) / account.get('B.1*g');
    return [
      Math.round(left * 1e6) / 1e6,
      'Value added less all printed sections leaves nothing for farms. It does not prove that there are none.',
    ];
  }
  const { share, cut } = wholeOf(fact);
  const size = (100 * share).toFixed(3) + '% of GDP';
  const trimmed =
    cut < 1 - 1e-6
      ? ' The seven branches add up to more than GDP or value added, so each is cut to ' +
        (100 * cut).toFixed(2) +
        '%. Uncut, this line is ' +
        size +
        '.'
      : '';
  return quality === 'estimated'
    ? [
        sharesOf(fact).get(category),
        'The line itself is ' +
          size +
          ', read again. The split inside it is worked out anew from the method, with the workers and the worth of a worker that our records hold now.' +
          trimmed,
      ]
    : [share * cut, 'The line over GDP in the same account, read again by other code.' + trimmed];
};

// The worker counts of these two were renewed after the split was made.
const OLDER = {
  COD: 'The record was split with the workers of a survey of 2012. The survey of 2024 that our records hold now gives this instead.',
  LUX: 'The record was split with older worker counts of residents. The counts of 2025 by place of work that our records hold now give this instead.',
};
const WORTH =
  'The worth of a worker in cars and electronics has moved by 2% since the split. That alone moves all kinds on this line.';
const ROUNDING = 'Apart only by rounding in the last digits.';
const tally = {};
const open = {};
const say = (list, key) => {
  list[key] = (list[key] ?? 0) + 1;
};
for (const fact of scope) {
  const { iso3, source_id } = fact;
  if (source_id === 'oecd_tiva_2026') {
    say(open, iso3 + ' ' + source_id);
    continue;
  }
  const [second, how] = secondOf(fact);
  const value = Number(fact.value);
  const rounded = [second, Number(second.toPrecision(5))].find(x => Math.abs(x - value) < 1e-9);
  const agrees = rounded !== undefined;
  const close = Math.abs(second - value) < Math.max(1e-8, 1e-4 * value);
  const why = agrees ? '' : close ? ROUNDING : iso3 === 'MNE' ? WORTH : OLDER[iso3];
  assert(why !== undefined, iso3 + ' ' + fact.category + ' ' + second + ' against ' + value);
  const result = agrees ? 'agrees' : why === OLDER[iso3] ? 'differs_open' : 'differs_explained';
  reviews.add(fact, second, [how, why].filter(Boolean).join(' '), {
    rounded: agrees ? value : second,
    result,
  });
  say(tally, source_id + ' ' + result);
}

// Of Taiwan the saved files hold the value added of 2022 and no GDP of that year, so these stay open. The value added fits.
const implied = scope
  .filter(f => f.iso3 === 'TWN')
  .map(f => {
    const [, codes] = /ACTIVITY (.+), 2022/.exec(f.locator);
    return total(codes.split(' + ').map(code => taiwan.get(code))) / Number(f.value) / 1e9;
  });
console.log(
  'Checked',
  reviews.checks.length,
  'of',
  scope.length,
  JSON.stringify(tally),
  'open',
  JSON.stringify(open),
);
console.log(
  'GDP of Taiwan that its rows imply, billion dollars:',
  Math.min(...implied).toFixed(2),
  'to',
  Math.max(...implied).toFixed(2),
);
await reviews.save();
