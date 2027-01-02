// The second look at who works on farms, with what capital, how much is eaten at home, and who pays for building.
// Run: node scripts/data/check_farms_and_building.mjs [--write] [--verify]   (without either it only calculates)
// Needs the files named in docs/research/checking_farms_and_building.md in data/raw/group8, as they were read for the records.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseLine } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import { review } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';
import { buyersOf, homesSplit, statusShares, yearOfMonths } from './lib/farm-building-review.ts';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const FARM = 'data/raw/group8/farming/';
const BUILD = 'data/raw/group8/building/';
const reviews = await review(
  [
    'farm_workers_by_status',
    'farm_eaten_share',
    'farm_capital_per_worker',
    'farm_family_output_share',
    'construction_share_by_buyer',
  ],
  'job-shock-dev',
);
const places = new Map(readTable('data/taxonomy/countries.csv').map(c => [c.iso3, c.name]));
const scope = reviews.facts.filter(fact => reviews.state(fact) === 'open');
const run = (program, args) =>
  execFileSync(program, args, { encoding: 'utf8', maxBuffer: 2 ** 30 });
/** The rows of a large table that hold all of these words. */
const rowsWith = (text, words) => {
  const [head, ...lines] = text.split(/\r?\n/);
  const names = parseLine(head);
  return lines
    .filter(line => words.every(word => line.includes(word)))
    .map(line => Object.fromEntries(parseLine(line).map((cell, i) => [names[i], cell])));
};
const fao = (zip, words) => rowsWith(run('unzip', ['-p', FARM + zip, '*All_Data_*']), words);

// ---- capital behind each farm worker
const NET = 'Net Capital Stocks (Agriculture, Forestry and Fishing)';
const stocks = new Map(fao('CS.zip', [NET, '"Value US$"']).map(r => [r.Area + '/' + r.Year, r]));
const hands = new Map(
  fao('OEA.zip', [
    '"Employment in agriculture - ILO modelled estimates"',
    '"Total"',
    '"1000 No"',
  ]).map(r => [r.Area + '/' + r.Year, r]),
);
// The names of the FAO where they differ from ours. Its "China" holds Hong Kong, Macao and Taiwan too, so mainland China is taken.
const NAMES = {
  CHN: 'China, mainland',
  BOL: 'Bolivia (Plurinational State of)',
  CPV: 'Cabo Verde',
  COG: 'Congo',
  CZE: 'Czechia',
  SWZ: 'Eswatini',
  GMB: 'Gambia',
  IRN: 'Iran (Islamic Republic of)',
  LAO: "Lao People's Democratic Republic",
  NLD: 'Netherlands (Kingdom of the)',
  STP: 'Sao Tome and Principe',
  SYR: 'Syrian Arab Republic',
  TUR: 'Türkiye',
  GBR: 'United Kingdom of Great Britain and Northern Ireland',
  TZA: 'United Republic of Tanzania',
  USA: 'United States of America',
  VNM: 'Viet Nam',
};
const nameOf = iso3 => NAMES[iso3] ?? places.get(iso3);
const capitalOf = iso3 => {
  const name = nameOf(iso3);
  for (let year = 2026; year >= 2018; year--) {
    const [stock, workers] = [stocks, hands].map(table => table.get(name + '/' + year));
    if (Number(stock?.Value) > 0 && Number(workers?.Value) > 0) {
      assert(stock.Unit === 'million USD' && workers.Unit === '1000 No');
      return {
        year,
        value: (Number(stock.Value) * 1000) / Number(workers.Value),
        flag: stock.Flag,
      };
    }
  }
  return undefined;
};

// ---- what farm households eat of their own crop
const EATEN = 'Value of crop used for own consumption, share of total value of crop production (%)';
const eaten = Map.groupBy(
  fao('RLIS.zip', [EATEN, '"National"', '"Value"', '"Household level"']).filter(
    r => r.Value !== '',
  ),
  r => r.Survey.replace(/ - \d{4}$/, ''),
);
const eatenOf = iso3 => {
  const rows = eaten.get(nameOf(iso3)) ?? [];
  return rows
    .map(r => ({ year: Number(r.Survey.slice(-4)), value: Number(r.Value) / 100, flag: r.Flag }))
    .sort((a, b) => b.year - a.year)[0];
};

// ---- who works there
const surveys = new Map();
for (const line of run('gzip', ['-dc', FARM + 'ilo_status.csv.gz']).split('\n')) {
  if (line.includes('SEX_T,STE_ICSE93_') && line.includes('ECO_AGGREGATE_AGR')) {
    const cells = parseLine(line);
    const [iso3, survey] = cells;
    const at = cells.indexOf('ECO_AGGREGATE_AGR');
    const key = [iso3, cells[at + 1], survey].join('/');
    (surveys.get(key) ?? surveys.set(key, {}).get(key))[cells[at - 1].slice(11)] = Number(
      cells[at + 2],
    );
  }
}
const statusOf = ({ iso3, year, locator }) => {
  const survey = /, (\w\w:\d+), ECO_AGGREGATE_AGR/.exec(locator)[1];
  return statusShares(surveys.get([iso3, year, survey].join('/')));
};
/** India's own table: on their own or with others, helping, both together, regular pay, day labour. */
const india = (() => {
  const text = run('pdftotext', ['-layout', FARM + 'plfs_2025.pdf', '-']);
  const heading = /all-India\s+rural\+urban\s+persons?/g;
  const parts = [...text.matchAll(/01-03 \(agriculture\)((?:\s+[\d.]+){6})\n/g)].filter(found => {
    const before = [
      ...text
        .slice(Math.max(0, found.index - 4000), found.index)
        .matchAll(/(?:all-India|rural|urban)[^\n]*?(?:males?|females?|persons?)\b/g),
    ].at(-1);
    return before && new RegExp(heading.source).test(before[0]);
  });
  assert.equal(parts.length, 1);
  const [own, helping, both, regular, casual, all] = parts[0][1].trim().split(/\s+/).map(Number);
  assert(
    all === 100 &&
      Math.abs(own + helping - both) < 0.15 &&
      Math.abs(both + regular + casual - 100) < 0.15,
  );
  const employers = statusShares(newestOf('IND')).shares.get('employers');
  return {
    employees: (regular + casual) / 100,
    helping: helping / 100,
    employers,
    alone: own / 100 - employers,
  };
})();
function newestOf(iso3) {
  const keys = [...surveys.keys()].filter(key => key.startsWith(iso3 + '/')).sort();
  return surveys.get(keys.at(-1));
}

// ---- farms of people and families
const jsonStat = path => {
  const json = JSON.parse(readFileSync(path, 'utf8'));
  return cell => {
    let place = 0;
    for (const [i, name] of json.id.entries()) {
      const at = json.size[i] === 1 ? 0 : json.dimension[name].category.index[cell[name]];
      if (at === undefined) {
        return undefined;
      }
      place = place * json.size[i] + at;
    }
    return json.value[place];
  };
};
const forms = jsonStat(FARM + 'ef_m_farmleg.json');
const wordsOf = file => run('pdftotext', ['-layout', FARM + file, '-']).replaceAll(/\s+/g, ' ');
const familyOf = ({ iso3, locator }) => {
  if (iso3 === 'USA') {
    const [, share] = /Nonfamily farms 49,016 2\.6 7\.1 ([\d.]+) All farms/.exec(
      wordsOf('eib317.pdf'),
    );
    return 1 - Number(share) / 100;
  }
  if (iso3 === 'BRA') {
    // The value of output stands beside it, so that the share of the land isn't taken by mistake.
    const [, share] = /R\$ 107 .{0,300}bilhões.{0,200}Equivale a (\d+)% de toda a/.exec(
      wordsOf('ibge_familiar.pdf'),
    );
    return Number(share) / 100;
  }
  const [, geo, time] = /legal form, (\w\w), (\d{4})$/.exec(locator);
  const output = leg_form => forms({ leg_form, geo, time });
  const [all, companies] = [output('TOTAL'), output('PER_LEG')];
  return companies === undefined
    ? (output('PER_NTL') + (output('HLD_GRP') ?? 0)) / all
    : 1 - companies / all;
};

// ---- who pays for building
const table = (file, sheet) =>
  readXlsx(BUILD + file, 'xl/worksheets/sheet' + sheet + '.xml').map(row =>
    Array.from(row ?? [], cell =>
      String(cell ?? '')
        .replaceAll(/_x000D_|\s+/g, ' ')
        .replaceAll(/ +/g, ' ')
        .trim(),
    ),
  );
/** The months of one column of the Census Bureau, without the marks for a first and a revised number. */
const monthsOf = (rows, heading) => {
  const head = rows.find(row => row[0] === 'Date');
  const column = head.findIndex(cell => cell.replace(/\d$/, '') === heading);
  assert(column > 0, heading);
  return new Map(
    rows
      .filter(row => /^[A-Z][a-z]{2}-\d\d[pr]?$/.test(row[0] ?? ''))
      .map(row => [row[0].slice(0, 6), Number(row[column])]),
  );
};
const [priv, pub] = ['privtime.xlsx', 'pubtime.xlsx'].map(file => table(file, 1));
const inUsa = (() => {
  const of = (rows, heading) => yearOfMonths(monthsOf(rows, heading), 2025);
  const fresh = of(priv, 'New single family') + of(priv, 'New multifamily');
  const state = of(pub, 'Total Public Construction');
  const amounts = {
    homes_new: fresh,
    homes_renovation: of(priv, 'Residential (inc. Improvements)') - fresh,
    business: of(priv, 'Nonresidential'),
    state,
  };
  return buyersOf(amounts, of(priv, 'Total Private Construction') + state);
})();
const inBritain = (() => {
  const rows = table('ons_output.xlsx', 13);
  assert(rows[0][0].startsWith('Table 4:') && rows[0][0].includes('current prices'));
  const head = rows.find(row => row[0] === 'Time period');
  const year = rows.find(row => row[0] === '2025');
  const of = name => Number(year[head.indexOf(name)]);
  // Nobody says who pays for roads, railways, water and power: half to the state, half to companies.
  const half = (of('Infrastructure new work') + of('Infrastructure R&M')) / 2;
  const amounts = {
    homes_new: of('Private new housing'),
    homes_renovation: of('Private housing R&M'),
    business:
      of('Private industrial new work') +
      of('Private commercial new work') +
      of('Private other work R&M') +
      half,
    state:
      of('Public new housing') +
      of('Public other new work') +
      of('Public housing R&M') +
      of('Public other work R&M') +
      half,
  };
  return buyersOf(amounts, of('All work'));
})();
const repairs = homesSplit([inUsa, inBritain]);
const invested = jsonStat(BUILD + 'p5.json');
const GEO = {
  ALB: 'AL',
  AUT: 'AT',
  BEL: 'BE',
  BGR: 'BG',
  BIH: 'BA',
  CHE: 'CH',
  CYP: 'CY',
  CZE: 'CZ',
  DEU: 'DE',
  DNK: 'DK',
  ESP: 'ES',
  EST: 'EE',
  FIN: 'FI',
  FRA: 'FR',
  GRC: 'EL',
  HRV: 'HR',
  HUN: 'HU',
  IRL: 'IE',
  ISL: 'IS',
  ITA: 'IT',
  LTU: 'LT',
  LUX: 'LU',
  LVA: 'LV',
  MKD: 'MK',
  MLT: 'MT',
  MNE: 'ME',
  NLD: 'NL',
  NOR: 'NO',
  POL: 'PL',
  PRT: 'PT',
  ROU: 'RO',
  SRB: 'RS',
  SVK: 'SK',
  SVN: 'SI',
  SWE: 'SE',
  TUR: 'TR',
  XKX: 'XK',
};
const inEurope = (iso3, time) => {
  const of = (asset10, nace_r2) =>
    invested({
      freq: 'A',
      unit: 'CP_MNAC',
      na_item: 'P51G',
      geo: GEO[iso3],
      time: String(time),
      asset10,
      nace_r2,
    });
  const [homes, other] = [of('N111G', 'TOTAL'), of('N112G', 'TOTAL')];
  const state = of('N112G', 'O') + of('N112G', 'P') + of('N112G', 'Q');
  return buyersOf(
    {
      homes_new: homes * (1 - repairs),
      homes_renovation: homes * repairs,
      business: other - state,
      state,
    },
    homes + other,
  );
};
const buildingOf = ({ iso3, year }) =>
  iso3 === 'USA' ? inUsa : iso3 === 'GBR' ? inBritain : inEurope(iso3, year);

// ---- all together
const ANSWERS = {
  farm_capital_per_worker: fact => {
    const found = capitalOf(fact.iso3);
    assert.equal(found.year, Number(fact.year), fact.iso3);
    return [
      found.value,
      'Divided again from the two tables of the FAO, both for farming, forestry and fishing, and no newer year has both. ' +
        (found.flag === 'A'
          ? 'The stock is an official one.'
          : 'The FAO itself estimates the stock.'),
    ];
  },
  farm_eaten_share: fact => {
    const found = eatenOf(fact.iso3);
    assert.equal(found.year, Number(fact.year), fact.iso3);
    return [
      found.value,
      'The same number in the table of the FAO, for the newest survey of the whole country. It is about crops only, and about farm households.',
      'source_reread',
    ];
  },
  farm_workers_by_status: fact => {
    if (fact.iso3 === 'IND') {
      return [
        india[fact.category],
        fact.quality === 'measured'
          ? 'Read again in table 20 of the report: both sexes, country and towns together.'
          : 'Read again in table 20 of the report, with the employers from the survey at the ILO. Whether the two tell employers apart alike was not seen.',
      ];
    }
    const { shares, unclear } = statusOf(fact);
    assert(
      Math.abs(Number(/(\d+)% had no clear status/.exec(fact.note)[1]) / 100 - unclear) < 0.0051,
      fact.iso3,
    );
    return [
      shares.get(fact.category),
      'Divided again from the people in the table of the ILO. ' +
        Math.round(100 * unclear) +
        '% had no clear status and are left out, which is the same as spreading them like the rest.',
    ];
  },
  farm_family_output_share: fact => [
    familyOf(fact),
    fact.source_id === 'eurostat_farm_form'
      ? 'Worked out again from the output by legal form at Eurostat.'
      : 'Read again in the publication. Each of the three sources draws the line of a family farm in its own way.',
  ],
  construction_share_by_buyer: fact => [
    buildingOf(fact)[fact.category],
    'Worked out again from the table. The four buyers add up to all work.' +
      (fact.source_id === 'eurostat_nama_a64_p5' && fact.category.startsWith('homes')
        ? ' The part of repairs in homes, ' +
          repairs.toFixed(3) +
          ', was worked out again too, from the United States and Great Britain.'
        : ''),
  ],
};
const DIGITS = { construction_share_by_buyer: value => Number(value.toFixed(3)) };
for (const fact of scope) {
  const [second, note, check = 'recalculated'] = ANSWERS[fact.indicator](fact);
  const round = DIGITS[fact.indicator] ?? (value => Number(value.toPrecision(4)));
  reviews.add(fact, second, note, { rounded: round(second), check });
}
console.log('Checked', reviews.checks.length, 'of', scope.length);
for (const [kind, rows] of Map.groupBy(scope, fact => fact.indicator + ' ' + fact.source_id)) {
  console.log(rows.length, kind);
}
await reviews.save();
