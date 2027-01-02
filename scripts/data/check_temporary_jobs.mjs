// The second look at jobs with an end date: among all employees, and among all workers of each kind of work.
// Run: node scripts/data/check_temporary_jobs.mjs [--write] [--verify]   (without either it only calculates)
// Needs the files named in docs/research/checking_temporary_jobs.md in data/raw/group8/temporary, as they were read for the records.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseLine } from './lib/csv.mjs';
import { logOdds, pulledTo } from './lib/migrant-groups.ts';
import { records } from '../world/records.mjs';
import { review } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';
import {
  employeesOfGroup,
  groupsFromMajors,
  hiddenFilled,
  middleByGroup,
  mixOfMajors,
  shareOfBranches,
} from './lib/temporary-review.ts';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const RAW = 'data/raw/group8/temporary/';
const reviews = await review(['temporary_share', 'temporary_share_by_group'], 'job-shock-dev');
const scope = reviews.facts.filter(fact => reviews.state(fact) === 'open');
const places = readTable('data/taxonomy/countries.csv').filter(c => c.iso3 !== 'WLD');
// `--then FILE` takes our shares of jobs by kind of business as they stood when these numbers were worked out, and writes nothing.
const thenAt = process.argv.indexOf('--then');
const then = thenAt > 0 ? process.argv[thenAt + 1] : undefined;
// Tokelau joined the list of countries after that day.
const isPlace = new Set(places.map(c => c.iso3).filter(iso3 => !then || iso3 !== 'TKL'));
const GROUPS = readTable('data/taxonomy/groups.csv').map(g => g.id);
const groupOf = new Map(
  readTable('data/taxonomy/occupations.csv').flatMap(o =>
    o.isco08.split(';').map(code => [code, o.group]),
  ),
);

/** The newest year of each country in a table of the ILO: country -> { year, cells }. */
const newest = (id, nameOf) => {
  const found = new Map();
  const [head, ...lines] = execFileSync('gzip', ['-dc', RAW + id + '.csv.gz'], {
    encoding: 'utf8',
    maxBuffer: 2 ** 30,
  })
    .split('\n')
    .filter(Boolean)
    .map(line => parseLine(line));
  const at = Object.fromEntries(head.map((name, i) => [name, i]));
  for (const cells of lines) {
    const name = nameOf(cells[at.classif1] ?? '', cells[at.classif2] ?? '');
    const [iso3, year, value] = [cells[at.ref_area], Number(cells[at.time]), cells[at.obs_value]];
    if (cells[at.sex] !== 'SEX_T' || !name || value === '' || !isPlace.has(iso3) || year < 2012) {
      continue;
    }
    if (!(found.get(iso3)?.year >= year)) {
      found.set(iso3, { year, source: cells[at.source], cells: new Map() });
    }
    if (found.get(iso3).year === year) {
      found.get(iso3).cells.set(name, Number(value));
    }
  }
  return found;
};
const majorOrSkill = code => /^OCU_(?:ISCO08|SKILL)_(\d|L1|L2|L34)$/.exec(code)?.[1];
const twoDigits = newest('EMP_TEMP_SEX_OC2_NB_A', code => /^OC2_ISCO08_(\d\d)$/.exec(code)?.[1]);
const workers = newest('EMP_TEMP_SEX_OCU_NB_A', majorOrSkill);
const employees = newest('EES_TEES_SEX_OCU_NB_A', majorOrSkill);
const contracts = newest(
  'EES_TEES_SEX_IND_JBC_NB_A',
  (branch, kind) =>
    /_(PERM|TEMP)$/.test(kind) && branch.replace('IND_SECTOR_', '') + ' ' + kind.slice(-4),
);
const rates = newest('EES_XTMP_SEX_RT_A', () => 'all');

// How many people of each large group of occupations make up our groups. A country without such a survey takes all others, each counting once.
const everywhere = new Map();
for (const { cells } of twoDigits.values()) {
  const all = [...cells.values()].reduce((a, b) => a + b, 0);
  for (const [code, people] of cells) {
    everywhere.set(code, (everywhere.get(code) ?? 0) + people / all);
  }
}
const mixOf = iso3 => mixOfMajors(twoDigits.get(iso3)?.cells ?? everywhere, groupOf);

// Europe: nine large groups of occupations.
let CODES;
const eurostat = table => {
  const json = JSON.parse(readFileSync(RAW + table + '.json', 'utf8'));
  // Every code counts, also the people who gave no answer: they belong to the total.
  CODES ??= Object.keys(json.dimension.isco08.category.index);
  return (isco08, geo, time) => {
    const cell = { isco08, geo, time, wstatus: 'EMP' };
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
const [limited, paid, working] = ['lfsa_etgais', 'lfsa_eegais', 'lfsa_egais'].map(eurostat);
const GEO = {
  AUT: 'AT',
  BEL: 'BE',
  BIH: 'BA',
  BGR: 'BG',
  CHE: 'CH',
  CYP: 'CY',
  CZE: 'CZ',
  DEU: 'DE',
  DNK: 'DK',
  ESP: 'ES',
  EST: 'EE',
  FIN: 'FI',
  FRA: 'FR',
  GBR: 'UK',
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
};
const europe = new Map();
for (const [iso3, geo] of Object.entries(GEO)) {
  const year = ['2026', '2025', '2024', '2023', '2022', '2021'].find(time =>
    [limited, paid, working].every(table => table('TOTAL', geo, time) > 0),
  );
  if (!year) {
    continue;
  }
  const [ending, employed, all] = [limited, paid, working].map(
    table =>
      new Map(
        CODES.map(code => [code.replace('OC', ''), table(code, geo, year)]).filter(
          ([, n]) => n !== undefined,
        ),
      ),
  );
  const people = mixOf(iso3);
  const groups = groupsFromMajors(people, hiddenFilled(ending, employed), all, GROUPS);
  const ofEmployees = new Map(
    GROUPS.map(g => [g, groups.get(g) / employeesOfGroup(people.get(g), employed, all)]),
  );
  europe.set(iso3, {
    year: Number(year),
    all: ending.get('TOTAL') / employed.get('TOTAL'),
    groups,
    ofEmployees,
  });
}

// Elsewhere: the branches in which the people of a group work.
const shares = then
  ? readFileSync(then, 'utf8')
      .split('\n')
      .filter(Boolean)
      .map(line => {
        const [iso3, indicator, category, value] = parseLine(line);
        return { iso3, indicator, category, value };
      })
      .reverse()
  : await records('facts');
const sectors = new Map();
const inside = new Map();
for (const { iso3, indicator, category, value } of shares) {
  if (indicator === 'employment_by_sector') {
    (sectors.get(iso3) ?? sectors.set(iso3, new Map()).get(iso3)).set(category, Number(value));
  } else if (indicator === 'group_by_sector') {
    (inside.get(iso3) ?? inside.set(iso3, new Map()).get(iso3)).set(category, Number(value));
  }
}
// The branches of the ILO that stand for each of our kinds of business.
const ONE = {
  agri: 'AGRICULTURE',
  mining: 'MINING',
  mfg_food: 'FOOD',
  mfg_process: 'CHEMICAL',
  mfg_metal: 'METAL',
  utilities: 'UTILITIES',
  construction: 'CONSTRUCTION',
  wholesale: 'COMMERCE',
  retail: 'COMMERCE',
  transport: 'TRANSPORT',
  logistics: 'TRANSPORT',
  hotels: 'TOURISM',
  food_service: 'TOURISM',
  public_admin: 'PUBLIC',
  education: 'EDUCATION',
  health: 'HEALTH',
  social_care: 'HEALTH',
  arts_sport: 'X',
  personal_household: 'X',
};
const BRANCHES = new Map([
  ...Object.entries(ONE).map(([sector, branch]) => [sector, [branch]]),
  ...['banking', 'insurance', 'real_estate', 'legal_account', 'prof_other', 'admin_support'].map(
    sector => [sector, ['FINANCE']],
  ),
  ['mfg_light', ['TEXTILE', 'WOOD']],
  ['mfg_elec_veh', ['ENGINEERING', 'EQUIPMENT']],
  ['info_comms', ['MEDIA', 'TELECOM']],
]);
assert.deepEqual(
  [...BRANCHES.keys()].sort(),
  readTable('data/taxonomy/sectors.csv')
    .map(s => s.id)
    .sort(),
);
const byBranch = new Map();
for (const [iso3, { year, source, cells }] of contracts) {
  const [ending, lasting] = ['TEMP', 'PERM'].map(kind => cells.get('TOTAL ' + kind));
  if (ending >= 0 && lasting > 0 && sectors.has(iso3) && inside.has(iso3)) {
    const all = ending / (ending + lasting);
    const groups = shareOfBranches(
      GROUPS,
      sectors.get(iso3),
      inside.get(iso3),
      sector => {
        const [a, b] = ['TEMP', 'PERM'].map(kind =>
          BRANCHES.get(sector).reduce(
            (sum, branch) => sum + (cells.get(branch + ' ' + kind) ?? 0),
            0,
          ),
        );
        return a + b > 0 ? a / (a + b) : all;
      },
      all,
    );
    byBranch.set(iso3, {
      year,
      source,
      all,
      steps: new Map(GROUPS.map(g => [g, logOdds(groups.get(g)) - logOdds(all)])),
    });
  }
}
// What occupations add within a branch, where both kinds of table exist.
const both = [...europe.keys()].filter(iso3 => byBranch.has(iso3));
const within = middleByGroup(
  GROUPS,
  both.map(iso3 => {
    const { all, ofEmployees } = europe.get(iso3);
    return g =>
      ofEmployees.get(g) > 0
        ? logOdds(ofEmployees.get(g)) - logOdds(all) - byBranch.get(iso3).steps.get(g)
        : undefined;
  }),
);
const outside = [...byBranch.keys()].filter(iso3 => !europe.has(iso3));
const usual = middleByGroup(
  GROUPS,
  outside.map(iso3 => g => byBranch.get(iso3).steps.get(g)),
);

const oecd = new Map();
for (const line of readFileSync(RAW + 'oecd_temporary.csv', 'utf8').split('\n')) {
  const [, iso3, measure, , sex, age, , , year, value] = parseLine(line.trim());
  if (
    measure === 'EMP_TEMP' &&
    sex === '_T' &&
    age === '_T' &&
    !(oecd.get(iso3)?.year >= Number(year))
  ) {
    oecd.set(iso3, { year: Number(year), all: Number(value) / 100 });
  }
}
/** The share of all employees, from the best table that has the country. */
const wholeOf = iso3 =>
  europe.get(iso3) ??
  oecd.get(iso3) ??
  byBranch.get(iso3) ?? {
    year: rates.get(iso3)?.year,
    all: rates.get(iso3)?.cells.get('all') / 100,
  };
const answers = new Map();
const groupsOf = iso3 => {
  if (!answers.has(iso3)) {
    if (europe.has(iso3)) {
      answers.set(iso3, europe.get(iso3).groups);
    } else {
      const people = mixOf(iso3);
      const paidShare = new Map(
        GROUPS.map(g => [
          g,
          employeesOfGroup(people.get(g), employees.get(iso3).cells, workers.get(iso3).cells),
        ]),
      );
      const count = new Map(
        GROUPS.map(g => [
          g,
          paidShare.get(g) * [...(people.get(g)?.values() ?? [])].reduce((a, b) => a + b, 0),
        ]),
      );
      const steps = byBranch.get(iso3)?.steps ?? usual;
      const shares = pulledTo(
        wholeOf(iso3).all,
        new Map(GROUPS.map(g => [g, steps.get(g) + within.get(g)])),
        count,
      );
      answers.set(iso3, new Map(GROUPS.map(g => [g, shares.get(g) * paidShare.get(g)])));
    }
  }
  return answers.get(iso3);
};

const WHOLE = {
  eurostat_temporary: 'Divided again from the two tables of Eurostat.',
  ilostat_contracts:
    'Divided again from the employees with and without an end date in the table of the ILO.',
  ilostat_temporary: 'The same number in the table of the ILO, and no newer year there.',
  oecd_temporary: 'The same number in the table of the OECD, and no newer year there.',
};
const PARTS = {
  m_temporary_by_group:
    'Worked out again from the nine large groups of occupations of Eurostat, with what it hides spread anew.',
  m_temporary_by_branch:
    'Worked out again from the branches of the ILO, the step within a branch from ' +
    both.length +
    ' European countries, and the share of employees.',
  m_temporary_fill:
    'Worked out again from the middle of ' +
    outside.length +
    ' countries with branches. It shows that the method was followed, not how many there are.',
};
const LATER =
  ' With our records of the day on which it was worked out it agrees. Since then our shares of jobs by kind of business were corrected in some countries, and Tokelau joined the list. With the records of today the method gives the second number.';
const moved = [];
for (const fact of scope) {
  const { iso3, category, source_id, method_id } = fact;
  const second = category ? groupsOf(iso3).get(category) : wholeOf(iso3).all;
  const rounded = Number(second.toFixed(4));
  const agrees = rounded === Number(fact.value);
  assert(agrees || (category && !then), iso3 + ' ' + category + ' ' + second);
  if (!agrees) {
    moved.push([
      Math.abs(rounded - fact.value),
      iso3 + ' ' + category + ' ' + fact.value + ' now ' + rounded,
    ]);
  }
  reviews.add(
    fact,
    second,
    (category ? PARTS[method_id] : WHOLE[source_id]) + (agrees ? '' : LATER),
    {
      rounded,
      result: agrees ? 'agrees' : 'differs_explained',
    },
  );
}
console.log(
  'Checked',
  reviews.checks.length,
  'of',
  scope.length,
  'moved',
  moved.length,
  'more than a point',
  moved.filter(([gap]) => gap > 0.01).length,
);
console.log(
  moved
    .sort((a, b) => b[0] - a[0])
    .slice(0, 12)
    .map(([, text]) => text)
    .join('\n'),
);
if (!then) {
  await reviews.save();
}
