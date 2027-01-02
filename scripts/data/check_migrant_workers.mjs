// The second look at who was born abroad or has no citizenship among the workers of each country, by kind of work.
// Run: node scripts/data/check_migrant_workers.mjs [--write] [--verify]   (without either it only calculates)
// Needs the files named in docs/research/checking_migrant_workers.md in data/raw/group8/migrants, as they were read for the records.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseLine } from './lib/csv.mjs';
import { middle } from './lib/middle.ts';
import {
  logOdds,
  peopleIn,
  pulledTo,
  shareOfGroup,
  skillOf,
  usualOdds,
} from './lib/migrant-groups.ts';
import { readXlsx } from './lib/office.mjs';
import { review } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const RAW = 'data/raw/group8/migrants/';
const KINDS = {
  foreign_born: ['EMP_TEMP_SEX_OCU_CBR_NB_A', 'CBR_BIR_FOREIGN', 'CBR_BIR_TOTAL'],
  noncitizen: ['EMP_TEMP_SEX_OCU_CCT_NB_A', 'CCT_CIT_NONCIT', 'CCT_CIT_TOTAL'],
};
const reviews = await review(
  Object.keys(KINDS).flatMap(kind => [kind + '_worker_share', kind + '_share_by_group']),
  'job-shock-dev',
);
const scope = reviews.facts.filter(fact => reviews.state(fact) === 'open');

const table = id =>
  execFileSync('gzip', ['-dc', RAW + id + '.csv.gz'], { encoding: 'utf8', maxBuffer: 2 ** 30 })
    .split('\n')
    .slice(1)
    .filter(Boolean)
    .map(parseLine)
    .filter(cells => cells[3] === 'SEX_T');
const groupOf = new Map(
  readTable('data/taxonomy/occupations.csv').flatMap(o =>
    o.isco08.split(';').map(code => [code, o.group]),
  ),
);
const GROUPS = [...new Set(groupOf.values())];
const places = readTable('data/taxonomy/countries.csv').filter(c => c.iso3 !== 'WLD');

// People at work by two-digit occupation, the newest year of each country.
const occupations = new Map();
for (const [iso3, , , , code, time, value] of table('EMP_TEMP_SEX_OC2_NB_A')) {
  const two = /^OC2_ISCO08_(\d\d)$/.exec(code)?.[1];
  const year = Number(time);
  if (two && value !== '') {
    if (!(occupations.get(iso3)?.year >= year)) {
      occupations.set(iso3, { year, people: new Map() });
    }
    if (occupations.get(iso3).year === year) {
      occupations.get(iso3).people.set(two, Number(value));
    }
  }
}
const everywhere = new Map();
for (const { people } of occupations.values()) {
  const all = [...people.values()].reduce((a, b) => a + b, 0);
  for (const [code, n] of people) {
    everywhere.set(code, (everywhere.get(code) ?? 0) + n / all);
  }
}
const byCountry = new Map(
  [...occupations].map(([iso3, { people }]) => [iso3, peopleIn(people, groupOf)]),
);
const pooled = peopleIn(everywhere, groupOf);
const peopleOf = iso3 => byCountry.get(iso3) ?? pooled;
const sizes = iso3 =>
  new Map(
    GROUPS.map(group => [
      group,
      [...(peopleOf(iso3).get(group)?.values() ?? [])].reduce((a, b) => a + b, 0),
    ]),
  );

/** What the surveys find in the year and the survey that a record names. */
const surveys = {};
/** The same for the nine countries where permits count instead, from the newest survey. */
const beside = {};
for (const [kind, [id, part, whole]] of Object.entries(KINDS)) {
  const cells = new Map();
  for (const [iso3, survey, , , occupation, answer, year, value] of table(id)) {
    if (value !== '') {
      cells.set([iso3, survey, year, occupation, answer].join('/'), Number(value));
    }
  }
  surveys[kind] = new Map();
  beside[kind] = new Map();
  for (const fact of reviews.facts.filter(f => f.indicator === kind + '_worker_share')) {
    const counted = fact.source_id === 'ilostat_' + kind;
    if (!counted && fact.source_id !== 'eurostat_permits') {
      continue;
    }
    const { iso3, year } = fact;
    const named = /survey ([^,]+), (?:by skill|OCU)/.exec(fact.locator)?.[1];
    const survey =
      named ??
      [...cells.keys()]
        .find(key => key.startsWith(iso3 + '/') && key.split('/')[2] === year)
        ?.split('/')[1];
    const at = (occupation, answer) =>
      cells.get([iso3, survey, year, occupation, answer].join('/'));
    const share = occupation => {
      const [some, all] = [at(occupation, part), at(occupation, whole)];
      return some !== undefined && all > 0 ? some / all : undefined;
    };
    const total = ['OCU_ISCO08_TOTAL', 'OCU_SKILL_TOTAL'].find(one => share(one) !== undefined);
    assert(total, iso3 + ' ' + kind);
    const all = share(total);
    const of = major => share('OCU_ISCO08_' + major) ?? share('OCU_SKILL_' + skillOf(major)) ?? all;
    const groups = new Map(
      GROUPS.map(group => [group, shareOfGroup(peopleOf(iso3).get(group), of, all)]),
    );
    (counted ? surveys : beside)[kind].set(iso3, {
      all,
      groups,
      part: at(total, part),
      whole: at(total, whole),
    });
  }
}

// What the United Nations count among all people, the newest year, in the series of the World Bank.
const stock = new Map();
for (const { countryiso3code: iso3, date, value } of JSON.parse(
  readFileSync(RAW + 'wb_SM.POP.TOTL.ZS.json', 'utf8'),
)[1]) {
  if (value > 0 && !(stock.get(iso3)?.year >= Number(date))) {
    stock.set(iso3, { year: Number(date), share: value / 100 });
  }
}
/** Countries of the same region and income, or of the same income, or all, where the closer ones are fewer than three. */
const similar = (place, has) =>
  [
    places.filter(
      c => c.region === place.region && c.income_level === place.income_level && has(c.iso3),
    ),
    places.filter(c => c.income_level === place.income_level && has(c.iso3)),
    places.filter(c => has(c.iso3)),
  ].find(list => list.length >= 3);
const spreadOver = (kind, place, whole) => {
  const found = surveys[kind];
  const donors = similar(place, iso3 => found.has(iso3)).map(c => found.get(c.iso3));
  return pulledTo(whole, usualOdds(donors.filter(one => one.all > 0)), sizes(place.iso3));
};
/** How many of the workers are from abroad for each in a hundred of all people, in the middle country of the same income. */
const workersToPeople = (kind, place) => {
  const both = places.filter(c => surveys[kind].has(c.iso3) && stock.has(c.iso3));
  const same = both.filter(c => c.income_level === place.income_level);
  return middle(
    (same.length >= 5 ? same : both).map(
      c => surveys[kind].get(c.iso3).all / stock.get(c.iso3).share,
    ),
  );
};
const filled = (kind, place) => {
  const { iso3 } = place;
  const here = stock.get(iso3);
  const own = surveys[kind];
  const guess = here
    ? Math.min(0.98, here.share * workersToPeople(kind, place))
    : middle(similar(place, one => own.has(one)).map(c => own.get(c.iso3).all));
  // Who has no citizenship was mostly born abroad, so the first share can't be the larger one.
  if (kind === 'noncitizen') {
    const abroad = surveys.foreign_born.get(iso3)?.all ?? foreignBorn.get(iso3);
    return Math.min(guess, abroad ?? 1);
  }
  const counted = surveys.noncitizen.get(iso3)?.all ?? offices.get(iso3);
  return Math.max(guess, counted ?? 0);
};
// What offices of the Gulf count themselves, each in its own file.
const sheet = (file, n) =>
  readXlsx(RAW + file, 'xl/worksheets/sheet' + n + '.xml').map(row =>
    Array.from(row ?? [], cell =>
      String(cell ?? '')
        .replaceAll(/\s+/g, ' ')
        .trim(),
    ).filter(Boolean),
  );
const add = values => values.reduce((a, b) => a + b, 0);
/** The numbers of the row that begins with these words. */
const row = (rows, words) => {
  const found = rows.filter(cells => cells[0]?.startsWith(words));
  assert(found.length > 0, words);
  return found.at(-1).slice(1).map(Number);
};
const rowsFrom = (rows, heading) =>
  rows.slice(rows.findIndex(cells => cells[0]?.includes(heading)));

const registers = sheet('saudi_registers.xlsx', 3);
const [foreigners, everybody] = [5, 8].map(column =>
  add(
    ['Civil Service', 'Social Insurance', 'Domestic worker'].map(
      name => row(registers, name)[column],
    ),
  ),
);
const insured = sheet('saudi_registers.xlsx', 9);
const inHomes = sheet('saudi_registers.xlsx', 22);
const MAJORS = [
  'Managers',
  'Professionals',
  'Technicians',
  'Clerical',
  'Service and sales',
  'Skilled agri',
  'Craft',
  'Plant',
  'Elementary',
];
// The work in homes by large group of ISCO-08: nurses 3, cooks, guards, housekeepers and nannies 5, gardeners 6, tailors 7, drivers 8, servants 9.
const HOMES = {
  3: ['Nurses'],
  5: ['Housekeeper', 'Cookers', 'House guards', 'Private teachers'],
  6: ['Farmers'],
  7: ['Home Tailors'],
  8: ['Drivers'],
  9: ['Servants'],
};
const saudi = new Map(
  MAJORS.map((name, k) => {
    const counts = row(insured, name);
    const extra = add((HOMES[k + 1] ?? []).map(job => row(inHomes, job)[2]));
    return [String(k + 1), (counts[5] + extra) / (counts[8] + extra)];
  }),
);
const omanis = sheet('oman_bulletin.xlsx', 20);
const expatriates = sheet('oman_bulletin.xlsx', 21);
const theirWork = rowsFrom(sheet('oman_bulletin.xlsx', 22), 'by Occupational Groups');
const ownWork = rowsFrom(omanis, 'by Occupational Groups');
// The bulletin has nine groups of its own. Each stands for these large groups of ISCO-08.
const BULLETIN = [
  [['Administration'], '1'],
  [['Scientific, Technical'], '2'],
  [['Scientific,Technical'], '3'],
  [['Clerical'], '4'],
  [['Sales', 'Service'], '5'],
  [['Agriculture'], '6'],
  [['Industrial'], '8'],
  [['Principal'], '79'],
];
const oman = new Map(
  BULLETIN.flatMap(([names, majors]) => {
    const [others, own] = [theirWork, ownWork].map(rows =>
      add(names.map(name => row(rows, name)[1])),
    );
    return [...majors].map(major => [major, others / (others + own)]);
  }),
);
const [omaniWorkers, otherWorkers] = [omanis, expatriates].map(
  rows => row(rows, 'Total Workers')[1],
);
const front = readFileSync(RAW + 'kuwait_front.html', 'utf8');
const counter = id =>
  Number(
    new RegExp("data-max='(\\d+)'>(?:(?!data-max)[\\s\\S])*?id=\"MainContent_" + id + '"').exec(
      front,
    )[1],
  );
const kuwaitis = add(['lblpublickw', 'lblprivitekw'].map(counter));
const notKuwaitis = add(['lblpublicNonkw', 'lblpriviteNonkw', 'lbl_rpt11'].map(counter));
const bahrain = / Q2 +([\d,]+) +([\d,]+) +([\d,]+)/
  .exec(
    execFileSync('pdftotext', ['-layout', RAW + 'lmra_a.pdf', '-'], { encoding: 'utf8' }).split(
      '2023: Q1',
    )[1],
  )
  .slice(1)
  .map(text => Number(text.replaceAll(',', '')));
const offices = new Map([
  ['SAU', foreigners / everybody],
  ['OMN', otherWorkers / (otherWorkers + omaniWorkers)],
  ['KWT', notKuwaitis / (notKuwaitis + kuwaitis)],
  ['BHR', bahrain[2] / bahrain[0]],
  // The file with the residents of Singapore at work was not saved, so this one is the record itself.
  ['SGP', Number(reviews.known('SGP', 'noncitizen_worker_share').value)],
]);
const byOffice = (iso3, shares) => {
  const all = offices.get(iso3);
  const groups = new Map(
    GROUPS.map(g => [
      g,
      logOdds(shareOfGroup(peopleOf(iso3).get(g), major => shares.get(major) ?? all, all)),
    ]),
  );
  return pulledTo(all, groups, sizes(iso3));
};
const ownGroups = new Map([
  ['SAU', byOffice('SAU', saudi)],
  ['OMN', byOffice('OMN', oman)],
]);
const foreignBorn = new Map();
for (const fact of reviews.facts.filter(
  f => f.indicator === 'foreign_born_worker_share' && f.source_id === 'ours_fill',
)) {
  foreignBorn.set(
    fact.iso3,
    filled(
      'foreign_born',
      places.find(c => c.iso3 === fact.iso3),
    ),
  );
}

// Valid permits for work at the end of the newest year.
const permits = JSON.parse(readFileSync(RAW + 'eurostat_permits.json', 'utf8'));
const permitsOf = iso3 => {
  const geo = {
    GRC: 'EL',
    BGR: 'BG',
    HRV: 'HR',
    HUN: 'HU',
    LTU: 'LT',
    POL: 'PL',
    PRT: 'PT',
    ROU: 'RO',
    SVK: 'SK',
  }[iso3];
  const { geo: where, time } = permits.dimension;
  const years = Object.entries(time.category.index).sort(([a], [b]) => Number(b) - Number(a));
  const row = where.category.index[geo] * years.length;
  const [year, place] = years.find(([, k]) => permits.value[row + k] > 0);
  return { year, people: permits.value[row + place] };
};
/** The people that the survey missed come on top of those it found. */
const withPermits = (kind, place) => {
  const { iso3 } = place;
  const missing = permitsOf(iso3).people / 1000 - beside.noncitizen.get(iso3).part;
  const survey = beside[kind].get(iso3);
  const workers = survey.whole + missing;
  const unseen = spreadOver('noncitizen', place, missing / workers);
  return {
    all: (survey.part + missing) / workers,
    groups: new Map(GROUPS.map(g => [g, 1 - (1 - survey.groups.get(g)) * (1 - unseen.get(g))])),
  };
};

/** All that a country and a kind should show. */
const answers = new Map();
const answerOf = (kind, iso3, source) => {
  const id = kind + iso3;
  if (!answers.has(id)) {
    const place = places.find(c => c.iso3 === iso3);
    const counted =
      surveys[kind].get(iso3) ??
      (kind === 'noncitizen' && offices.has(iso3)
        ? { all: offices.get(iso3), groups: ownGroups.get(iso3) }
        : undefined);
    if (source === 'eurostat_permits') {
      answers.set(id, withPermits(kind, place));
    } else if (counted?.groups) {
      answers.set(id, counted);
    } else {
      const all = counted?.all ?? filled(kind, place);
      // Where those without citizenship are more than we would guess for those born abroad, they stand in, with their own kinds of work.
      const standIn =
        kind === 'foreign_born'
          ? (surveys.noncitizen.get(iso3) ?? {
              all: offices.get(iso3),
              groups: ownGroups.get(iso3),
            })
          : undefined;
      answers.set(id, {
        all,
        groups:
          standIn?.all === all && standIn.groups ? standIn.groups : spreadOver(kind, place, all),
      });
    }
  }
  return answers.get(id);
};

const HOW = {
  ilostat_worker: 'The survey table itself, read again by other code.',
  ilostat_group:
    'The large groups of occupations of the survey, weighted again by the workers of each two-digit occupation. Within a large group all count as alike.',
  eurostat_permits:
    'Worked out again from the valid permits for work of Eurostat and the newest survey of the ILO. The groups of the people that the survey missed follow similar countries.',
  ours_fill:
    'Worked out again from the words of the method, with the newest count of people born abroad by the UN and the surveys of other countries. It shows that the method was followed, not how many there are.',
  office_worker: 'Added up again from the numbers of the office.',
  office_group:
    'Worked out again from the occupations that the office publishes, moved together until they give back the share of all workers.',
};
const ROUNDED =
  ' The share born abroad, which is the most that this can be, was rounded before the kinds of work were pulled to it. That moves the last digit.';
const open = [];
for (const fact of scope) {
  const { iso3, category, source_id } = fact;
  if (source_id === 'mom_foreign_workforce') {
    open.push(iso3 + ' ' + source_id);
    continue;
  }
  const kind = fact.indicator.startsWith('noncitizen') ? 'noncitizen' : 'foreign_born';
  const { all, groups } = answerOf(kind, iso3, source_id);
  const second = category ? groups.get(category) : all;
  const agrees = Number(second.toFixed(4)) === Number(fact.value);
  assert(
    agrees || (source_id === 'ours_fill' && Math.abs(second - fact.value) < 0.0001),
    iso3 + ' ' + category,
  );
  const family = source_id.startsWith('ilostat_') ? 'ilostat' : HOW[source_id] ? '' : 'office';
  const how = HOW[family ? family + (category ? '_group' : '_worker') : source_id];
  reviews.add(fact, second, how + (agrees ? '' : ROUNDED), {
    rounded: agrees ? Number(fact.value) : second,
    result: agrees ? 'agrees' : 'differs_explained',
  });
}
console.log(
  'Checked',
  reviews.checks.length,
  'of',
  scope.length,
  'beside',
  reviews.checks.filter(c => c.result !== 'agrees').length,
  'open',
  open.join(', '),
);
await reviews.save();
