// The second look at 248 figures on who works where and what they earn, which the first review left.
// Run: node scripts/data/check_occupations.mjs [--write] [--verify]   (without either it only calculates)
// Needs in data/raw/occupations_review: earnings.csv.gz and btn.csv.gz (ILO EAR_EMTA_SEX_OCU_NB_A and EMP_TEMP_SEX_OCU_EC2_NB_A), two_digits.csv.gz (ILO
// EMP_TEMP_SEX_OC2_NB_A), japan_full_time.xlsx, japan_part_time.xlsx, taiwan_year.pdf, remun.csv (OECD DF_REMUN). See docs/research/checking_occupations.md
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { parseLine } from './lib/csv.mjs';
import { JOBS_OF_JAPAN } from './lib/jobs_of_japan.mjs';
import { payAgainstAverage, placed } from './lib/occupation-review.ts';
import { readXlsx } from './lib/office.mjs';
import { pdfText } from './lib/pdf.mjs';
import { middle, review, total } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const RAW = 'data/raw/occupations_review/';
const ME = 'job-shock-dev';
const reviews = await review(
  [
    'pay_by_group',
    'group_by_sector',
    'pay_by_occupation',
    'employment_by_occupation',
    'employment_by_group',
    'employment_by_isco',
  ],
  ME,
);
const scope = reviews.facts.filter(f => reviews.state(f) === 'open' && reviews.eligible(f));
assert.equal(scope.length, 248);
const value = (iso3, indicator, category) =>
  Number(reviews.known(iso3, indicator, category)?.value ?? 0);
const jobs = readTable('data/taxonomy/occupations.csv');
const large = jobs.filter(o => o.level === '2');
const groups = [...new Set(large.map(o => o.group))];
const income = new Map(readTable('data/taxonomy/countries.csv').map(c => [c.iso3, c.income_level]));
const open = [];

const rows = text => {
  const [head, ...lines] = text.trim().split(/\r?\n/).map(parseLine);
  const names = head.map(name => name.trim());
  return lines.map(cells => Object.fromEntries(names.map((name, k) => [name, cells[k]])));
};
const ilo = (file, keep) => {
  const [head, ...lines] = gunzipSync(readFileSync(RAW + file))
    .toString('utf8')
    .trim()
    .split(/\r?\n/);
  return rows([head, ...lines.filter(keep)].join('\n')).filter(
    r => r.sex === 'SEX_T' && r.obs_value !== '',
  );
};
/** Six digits, as the records have them. A last digit beside comes from inputs that are rounded themselves. */
const six = x => Number(x.toFixed(6));
const give = (fact, second, note, digits = six, differs) => {
  const same = digits(second) === Number(fact.value);
  const near = Math.abs(second / Number(fact.value) - 1) < 1e-5;
  assert(same || near || differs, [fact.iso3, fact.category, second, fact.value].join(' '));
  const why = near ? ' The last digit differs, since our shares of workers are rounded.' : differs;
  reviews.add(fact, second, note + (same ? '' : ' ' + why.trim()), {
    rounded: digits(second),
    ...(same ? {} : { result: 'differs_explained' }),
  });
};
const of = method => scope.filter(f => f.method_id === method);
const workers = iso3 => new Map(groups.map(g => [g, value(iso3, 'employment_by_group', g)]));

// ---- Pay by kind of work, where the middle of other countries stands
const surveyed = reviews.facts.filter(
  f =>
    f.indicator === 'pay_by_group' &&
    ['m_pay_by_group', 'm_pay_by_group_japan', 'm_pay_by_group_taiwan'].includes(f.method_id),
);
const lenders = [...new Set(surveyed.map(f => f.iso3))];
const rich = lenders.filter(iso3 => income.get(iso3) === 'High income');
assert.equal(rich.length, 51);
for (const [method, from, words] of [
  [
    'm_pay_by_group_rich',
    rich,
    'The middle of 51 rich countries with a survey of their own, Japan and Taiwan among them',
  ],
  [
    'm_pay_by_group_gulf',
    ['QAT', 'SAU', 'ARE'],
    'The middle of Qatar, Saudi Arabia and the Emirates',
  ],
]) {
  for (const fact of of(method)) {
    const pieces = groups.map(group => ({
      group,
      people: value(fact.iso3, 'employment_by_group', group),
      pay: middle(from.map(iso3 => value(iso3, 'pay_by_group', group))),
    }));
    give(
      fact,
      payAgainstAverage(pieces).get(fact.category),
      words +
        ', taken again for each kind of work and divided by the average over who works here. A guess by its method. It is the sum that was checked.',
    );
  }
}

// ---- The Emirates and Korea: an old survey by first digit
const earnings = ilo('earnings.csv.gz', line => /^(ARE|KOR),/.test(line));
const twoDigits = ilo('two_digits.csv.gz', line => /^(ARE|BTN),/.test(line));
const people = (iso3, year) =>
  new Map(
    twoDigits
      .filter(r => r.ref_area === iso3 && r.time === year && /^OC2_ISCO08_\d\d$/.test(r.classif1))
      .map(r => [r.classif1.slice(-2), Number(r.obs_value)]),
  );
const groupOf = new Map(large.flatMap(o => o.isco08.split(';').map(code => [code, o.group])));
{
  const pay = new Map(
    earnings
      .filter(
        r =>
          r.ref_area === 'ARE' &&
          r.source === 'BA:716' &&
          r.time === '2009' &&
          /^OCU_ISCO08_\d$/.test(r.classif1),
      )
      .map(r => [r.classif1.slice(-1), Number(r.obs_value)]),
  );
  const survey = people('ARE', '2025');
  const pieces = [];
  for (const [code, count] of survey) {
    if (code.startsWith('0')) {
      continue;
    }
    // The ILO's own estimate says how many there are in each major group, and the survey who is inside it. It has farming and simple work as one.
    const major = code[0];
    const block = '69'.includes(major) ? '69' : major;
    const inBlock = total([...survey].filter(([c]) => block.includes(c[0])).map(([, n]) => n));
    const all = value('ARE', 'employment_by_isco', block === '69' ? '96' : major);
    pieces.push({
      group: groupOf.get(code),
      people: (all * count) / inBlock,
      pay: pay.get(groupOf.get(code) === 'farming' ? '6' : major),
    });
  }
  const own = payAgainstAverage(pieces);
  for (const fact of of('m_pay_by_group').filter(f => f.iso3 === 'ARE')) {
    give(
      fact,
      own.get(fact.category),
      'From pay by major group in the survey of 2009 and who is in each two-digit occupation in the survey of 2025.',
      six,
      'The record gives lawyers, artists, social and sports workers the pay of professionals. Here those who are associates (ISCO 34) get the pay of associates, as the method says.',
    );
  }
}
// Korea's table has no second digit, so nothing says how many of two mixed occupations belong to which major group.
open.push(...of('m_pay_by_group').filter(f => f.iso3 === 'KOR'));

// ---- Japan: two tables of pay by job, full-time and part-time
const plain = text => text.normalize('NFKC').replace(/\s+/g, '');
const japanese = new Map();
for (const [file, pay, count] of [
  ['japan_full_time.xlsx', c => 12 * c[7] + c[9], 10],
  ['japan_part_time.xlsx', c => (12 * c[5] * c[6] * c[7]) / 1000 + c[8], 9],
]) {
  for (const row of readXlsx(RAW + file)) {
    const name = plain(String(row[1] ?? '')).replace(/^男女計/, '');
    // Both sexes come first. The same jobs for men follow.
    if (name.startsWith('男')) {
      break;
    }
    const cells = row.map(Number);
    if (name && cells[count] > 0 && pay(cells) > 0) {
      japanese.set(name, [
        ...(japanese.get(name) ?? []),
        { people: cells[count], pay: pay(cells) },
      ]);
    }
  }
}
const japan = id => JOBS_OF_JAPAN[id].flatMap(name => japanese.get(plain(name)) ?? []);
{
  const pieces = large
    .filter(o => JOBS_OF_JAPAN[o.id])
    .map(o => {
      const staff = japan(o.id);
      const count = total(staff.map(s => s.people));
      return {
        group: o.group,
        people: value('JPN', 'employment_by_occupation', o.id),
        pay: total(staff.map(s => s.people * s.pay)) / count,
      };
    });
  const own = payAgainstAverage(pieces, workers('JPN'));
  for (const fact of of('m_pay_by_group_japan')) {
    give(
      fact,
      own.get(fact.category),
      'Both tables of 2024 read again, full-time and part-time. Which job belongs to which occupation is taken as given.',
    );
  }
  for (const fact of of('m_carers_split')) {
    const count = names =>
      total(names.flatMap(name => japanese.get(plain(name))).map(s => s.people));
    const nursery = count(['保育士']) / count(JOBS_OF_JAPAN.care_personal);
    give(
      fact,
      value('JPN', 'employment_by_occupation', 'care_personal') *
        (fact.category === 'child_carers' ? nursery : 1 - nursery),
      'Nursery staff are ' +
        (100 * nursery).toFixed(1) +
        '% of all carers in the two tables of 2024, full-time and part-time together. The number of all carers is taken as given.',
    );
  }
}

// ---- Taiwan: pay for a year by seven groups of occupations
{
  const lines = pdfText(RAW + 'taiwan_year.pdf', true).split('\n');
  const from = lines.findLastIndex(line => plain(line).startsWith('表3全時受僱員工年薪'));
  const numbers = lines
    .slice(from)
    .filter(line => plain(line).startsWith('工業及服務業'))
    .map(line => [...line.replaceAll(',', '').matchAll(/\d+(?:\.\d+)?/g)].map(([n]) => Number(n)))
    .find(list => list.length === 7);
  assert(from >= 0 && numbers, 'Taiwan: table 3 looks different');
  const [chiefs, professionals, associates, clerks, service, craft, simple] = numbers;
  const pay = {
    1: chiefs,
    2: professionals,
    3: associates,
    4: clerks,
    5: service,
    7: craft,
    8: craft,
    9: simple,
  };
  const recorded = of('m_pay_by_group_taiwan');
  const record = group => Number(recorded.find(f => f.category === group).value);
  const pieces = large
    .filter(o => value('TWN', 'employment_by_occupation', o.id) > 0)
    .map(o => ({
      group: o.group,
      people: value('TWN', 'employment_by_occupation', o.id),
      // Farm work is in another survey, which this didn't read. It enters the average as the record has it, against factory work.
      pay:
        o.group === 'farming' ? (craft * record('farming')) / record('factory') : pay[o.isco08[0]],
    }));
  const own = payAgainstAverage(pieces, workers('TWN'));
  for (const fact of recorded) {
    if (fact.category === 'farming') {
      open.push(fact);
      continue;
    }
    give(
      fact,
      own.get(fact.category),
      "Table 3 read again: pay for a year of full-time staff by seven groups. Farm work isn't in it and enters the average as recorded. An occupation that spans two groups has the pay of the first.",
    );
  }
}

// ---- Doctors and nurses, where nobody publishes their pay
{
  const published = rows(readFileSync(RAW + 'remun.csv', 'utf8')).filter(
    r =>
      r.UNIT_MEASURE === 'FCTR_WG_A_SAL_A' &&
      r.WORKER_STATUS === 'ICSE93_1' &&
      r.SEX === '_T' &&
      r.AGE === '_Z' &&
      Number(r.OBS_VALUE) > 0 &&
      Number(r.TIME_PERIOD) >= 2012,
  );
  const newest = (iso3, job) => {
    const own = published.filter(r => r.REF_AREA === iso3 && r.HEALTH_PROF === job);
    const year = Math.max(...own.map(r => Number(r.TIME_PERIOD)));
    return own.filter(r => Number(r.TIME_PERIOD) === year).map(r => Number(r.OBS_VALUE));
  };
  const WHO = { doctors: ['EMPLGENP', 'EMPLSPMP'], nurses: ['RINF'] };
  for (const fact of of('m_health_pay_relation')) {
    const relations = [...new Set(published.map(r => r.REF_AREA))]
      .filter(
        iso3 =>
          iso3 !== 'USA' &&
          income.get(iso3) === income.get(fact.iso3) &&
          value(iso3, 'pay_by_occupation', 'health_pro') > 0,
      )
      .flatMap(iso3 => {
        const pays = WHO[fact.category].flatMap(job => newest(iso3, job));
        return pays.length
          ? [total(pays) / pays.length / value(iso3, 'pay_by_occupation', 'health_pro')]
          : [];
      });
    assert(relations.length >= 3);
    give(
      fact,
      middle(relations) * value(fact.iso3, 'pay_by_occupation', 'health_pro'),
      'OECD pay of ' +
        fact.category +
        ' read again in ' +
        relations.length +
        ' rich countries, each against all health professionals there. The middle, times pay of health professionals here, which is an estimate of ours.',
      x => Number(x.toFixed(4)),
    );
  }
}

// ---- Bhutan 2024: who works in which kind of business
{
  const kindOf = new Map(
    readTable('data/taxonomy/sectors.csv').flatMap(s =>
      s.isic4.split(';').map(code => [code, s.id]),
    ),
  );
  const cells = new Map();
  for (const r of ilo('btn.csv.gz', () => true).filter(one => one.time === '2024')) {
    const major = /^OCU_ISCO08_(\d)$/.exec(r.classif1)?.[1];
    const kind = kindOf.get(/^EC2_ISIC4_([A-U]\d\d)$/.exec(r.classif2)?.[1]);
    if (major && kind) {
      const there = cells.get(major) ?? cells.set(major, new Map()).get(major);
      there.set(kind, (there.get(kind) ?? 0) + Number(r.obs_value));
    }
  }
  const factories = [...kindOf.values()].filter(
    kind => kind.startsWith('mfg_') || kind === 'mining',
  );
  const SOCIAL = ['care', ['health', 'social_care', 'education', 'public_admin']];
  const MAKES = ['factory', [...new Set(factories)]];
  const MOVES = ['trades', ['construction', 'transport', 'logistics', 'utilities']];
  const SHOPS = [
    'services',
    [
      'retail',
      'wholesale',
      'hotels',
      'food_service',
      'personal_household',
      'admin_support',
      'arts_sport',
    ],
  ];
  const FIRST = {
    2: [SOCIAL],
    3: [SOCIAL],
    5: [SOCIAL, SHOPS],
    7: [MAKES, MOVES],
    8: [MAKES, MOVES],
    9: [['farming', ['agri']], SHOPS, MOVES],
  };
  const survey = people('BTN', '2024');
  const inKind = new Map();
  for (const [major, byKind] of cells) {
    const parts = new Map();
    for (const [code, count] of survey) {
      if (code.startsWith(major)) {
        parts.set(groupOf.get(code), (parts.get(groupOf.get(code)) ?? 0) + count);
      }
    }
    for (const [kind, byGroup] of placed(byKind, parts, FIRST[major] ?? [])) {
      const there = inKind.get(kind) ?? inKind.set(kind, new Map()).get(kind);
      for (const [group, count] of byGroup) {
        there.set(group, (there.get(group) ?? 0) + count);
      }
    }
  }
  const mine = of('m_group_by_sector');
  for (const fact of mine) {
    const [kind, group] = fact.category.split('|');
    const there = inKind.get(kind);
    give(
      fact,
      there.get(group) / total([...there.values()]),
      'The survey of 2024 read again. It counts people by major group and industry, and we place the parts of each major group by the rule of the method. That rule is an assumption.',
    );
  }
}

const bySource = {};
for (const fact of open) {
  const at = fact.iso3 + ' ' + fact.source_id;
  bySource[at] = (bySource[at] ?? 0) + 1;
}
console.log(
  'Checked',
  reviews.checks.length,
  'of',
  scope.length,
  'of which beside',
  reviews.checks.filter(c => c.result !== 'agrees').length,
  'open',
  JSON.stringify(bySource),
);
assert.equal(reviews.checks.length + open.length, scope.length);
await reviews.save();
