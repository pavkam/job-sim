// Pay by kind of work in 13 rich countries for which the usual rule (labour_facts.mjs) gave a wrong picture.
// Korea has a survey of its own that the rule left out, since it doesn't show technicians apart from professionals. So have the Emirates, of 2009.
// Eight places in Asia and the Pacific took the middle of Brunei, Hong Kong and Singapore, small places that live on workers from abroad. They
// now take the middle of all rich countries. Bahrain, Kuwait and Oman took that one, and now take the middle of their neighbours.
// Pay by occupation moves with the pay of its group. So does the pay of doctors and nurses in rich countries where nobody publishes it.
// What else is worked out from pay by group comes after it: labour_gdp_groups, labour_spending_groups, labour_income_sources, labour_pay_spread.
// Run: node scripts/data/pay_of_rich_countries.mjs (RESUME=1 reuses the download in data/raw/pay_of_rich_countries, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { keep, records } from '../world/records.mjs';
import { parseLine, readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { PAY_ELSEWHERE } from './lib/pay_elsewhere.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/pay_of_rich_countries/';
const TABLE = 'EAR_EMTA_SEX_OCU_NB_A';
const INDICATOR = 'pay_by_group';
mkdirSync(RAW, { recursive: true });
if (!(process.env.RESUME === '1' && existsSync(RAW + TABLE + '.csv.gz'))) {
  curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + TABLE + '.csv.gz', 'https://rplumber.ilo.org/data/indicator/?id=' + TABLE + '&lang=en&type=code&format=.csv.gz&channel=ilostat']);
}
const [head, ...lines] = gunzipSync(readFileSync(RAW + TABLE + '.csv.gz')).toString('utf8').split('\n').filter(Boolean);
const at = Object.fromEntries(parseLine(head).map((name, i) => [name, i]));
/** Average pay for a month by the first digit of the occupation, from one survey. */
function survey(iso3, source, year) {
  const pay = {};
  for (const line of lines.filter((l) => l.startsWith(iso3 + ',' + source + ','))) {
    const cells = parseLine(line);
    const digit = /^OCU_ISCO08_(\d)$/.exec(cells[at.classif1])?.[1];
    if (digit && cells[at.sex] === 'SEX_T' && cells[at.time] === year && Number(cells[at.obs_value]) > 0) {
      pay[digit] = Number(cells[at.obs_value]);
    }
  }
  return pay;
}
const known = await records('facts');
const value = new Map(known.map((f) => [[f.iso3, f.indicator, f.category].join('|'), Number(f.value)]));
const of = (iso3, indicator, category) => value.get([iso3, indicator, category].join('|')) ?? 0;
const occupations = readTable('data/taxonomy/occupations.csv').filter((o) => !o.parent);
const countries = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, c]));
const groups = [...new Set(occupations.map((o) => o.group))];
const sum = (list) => list.reduce((a, b) => a + b, 0);
const quantile = (list, p) => {
  const s = [...list].sort((a, b) => a - b);
  const place = p * (s.length - 1);
  const low = Math.floor(place);
  return s[low] + (place - low) * ((s[low + 1] ?? s[low]) - s[low]);
};
/** Each group against the average of all who work there. */
const against = (iso3, pay) => {
  const all = sum(groups.map((g) => of(iso3, 'employment_by_group', g) * pay[g]));
  return Object.fromEntries(groups.map((g) => [g, pay[g] / all]));
};
/** Pay of our groups from pay by first digit, weighed by how many work in each occupation of the group. */
function fromSurvey(iso3, pay) {
  const digitOf = (o) => (o.isco08 === '92' ? (pay[6] ? '6' : '9') : o.isco08[0] === '0' ? (pay[0] ? '0' : '9') : o.isco08[0]);
  return against(iso3, Object.fromEntries(groups.map((g) => {
    const inside = occupations.filter((o) => o.group === g);
    const people = inside.map((o) => of(iso3, 'employment_by_occupation', o.id));
    return [g, sum(inside.map((o, i) => people[i] * pay[digitOf(o)])) / sum(people)];
  })));
}
const facts = [];
const checks = [];
const add = (iso3, own, row) => groups.forEach((g) => facts.push({ iso3, indicator: INDICATOR, category: g, value: String(Math.round(own[g] * 1e6) / 1e6), unit: 'ratio', source_id: 'ilostat_earnings_occupation', quality: 'estimated', ...row(g) }));
const own = new Map();
for (const [iso3, source, year, note] of [
  ['KOR', 'DA:224', '2022', 'The survey puts technicians with professionals, so both have the same pay here'],
  ['ARE', 'BA:716', '2009', 'An old survey. The newer ones of Qatar and Saudi Arabia look alike'],
]) {
  const pay = survey(iso3, source, year);
  pay[3] ??= pay[2];
  if (['1', '2', '3', '4', '5', '7', '8', '9'].some((digit) => !pay[digit])) {
    throw new Error(iso3 + ': the survey lacks a group');
  }
  own.set(iso3, fromSurvey(iso3, pay));
  add(iso3, own.get(iso3), () => ({ year, method_id: 'm_pay_by_group', locator: TABLE + ', ISCO-08 major groups; survey ' + source + ', ' + year, note }));
}
const recorded = [...new Set(known.filter((f) => f.indicator === INDICATOR && f.method_id === 'm_pay_by_group').map((f) => f.iso3))].filter((iso3) => !own.has(iso3));
for (const iso3 of recorded) {
  own.set(iso3, Object.fromEntries(groups.map((g) => [g, of(iso3, INDICATOR, g)])));
}
const rich = [...own.keys()].filter((iso3) => countries.get(iso3).income_level === 'High income').sort();
const lend = (iso3, lenders, method_id, words, year) => {
  const middle = against(iso3, Object.fromEntries(groups.map((g) => [g, quantile(lenders.map((c) => own.get(c)[g]), 0.5)])));
  add(iso3, middle, (g) => {
    const [low, high] = lenders.length > 4 ? [0.25, 0.75].map((p) => quantile(lenders.map((c) => own.get(c)[g]), p)) : [0, 1].map((p) => quantile(lenders.map((c) => own.get(c)[g]), p));
    return { year, method_id, locator: TABLE + ', middle of ' + words, note: (lenders.length > 4 ? 'Half of the lenders lie between ' : 'The lenders lie between ') + low.toFixed(2) + ' and ' + high.toFixed(2) };
  });
};
const GULF = ['QAT', 'SAU', 'ARE'];
for (const iso3 of ['AUS', 'JPN', 'NZL', 'TWN', 'MAC', 'NCL', 'PYF', 'GUM']) {
  lend(iso3, rich, 'm_pay_by_group_rich', rich.length + ' rich countries with a survey of their own', '2025');
}
for (const iso3 of ['BHR', 'KWT', 'OMN']) {
  lend(iso3, GULF, 'm_pay_by_group_gulf', 'Qatar (2022), Saudi Arabia (2022) and the United Arab Emirates (2009)', '2022');
}
const touched = [...new Set(facts.map((f) => f.iso3))];
if (touched.toSorted().join() !== PAY_ELSEWHERE.toSorted().join()) {
  throw new Error('lib/pay_elsewhere.mjs names other countries');
}
for (const iso3 of touched) {
  const base = { iso3, indicator: INDICATOR, category: '', second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ };
  const total = sum(groups.map((g) => of(iso3, 'employment_by_group', g) * Number(facts.find((f) => f.iso3 === iso3 && f.category === g).value)));
  if (Math.abs(total - 1) > 1e-5) {
    throw new Error(iso3 + ': the groups don\'t give the average back: ' + total);
  }
  checks.push({ ...base, check: 'total', result: 'agrees', note: 'The eight groups, weighed by how many work in each, give the average back' });
  checks.push({ ...base, check: 'second_source', result: 'no_second_source', note: iso3 === 'KOR' || iso3 === 'ARE' ? 'Only this survey was read' : 'Lent from other countries. The statistics office of this one was not read yet' });
}
// Pay by occupation: the same distance to the group as before, so it moves by as much as the group.
const JOBS = 'pay_by_occupation';
const groupOf = new Map(readTable('data/taxonomy/occupations.csv').map((o) => [o.id, o.group]));
const now = new Map(facts.map((f) => [f.iso3 + '|' + f.category, Number(f.value)]));
const r4 = (x) => String(Math.round(x * 1e4) / 1e4);
const spread = known.filter((f) => f.indicator === JOBS && f.method_id === 'm_pay_by_occupation_us_spread' && touched.includes(f.iso3)).map((f) => {
  const pay = now.get(f.iso3 + '|' + groupOf.get(f.category));
  return { ...f, value: r4((Number(f.value) * pay) / of(f.iso3, INDICATOR, groupOf.get(f.category))), note: f.note.replace(/\([\d.]+ times the average\)/, '(' + pay.toFixed(2) + ' times the average)') };
});
const job = new Map(spread.map((f) => [f.iso3 + '|' + f.category, Number(f.value)]));
const payOf = (iso3, id) => job.get(iso3 + '|' + id) ?? of(iso3, JOBS, id);
// Doctors and nurses: what they earn against all health professionals, in the middle of the rich countries that publish it.
const published = known.filter((f) => f.indicator === JOBS && f.method_id === 'm_health_pay_oecd' && f.iso3 !== 'USA' && countries.get(f.iso3)?.income_level === 'High income');
const health = known.filter((f) => f.indicator === JOBS && f.method_id === 'm_health_pay_relation' && countries.get(f.iso3)?.income_level === 'High income').map((f) => {
  const relation = quantile(published.filter((p) => p.category === f.category).map((p) => Number(p.value) / payOf(p.iso3, 'health_pro')), 0.5);
  return { ...f, value: r4(relation * payOf(f.iso3, 'health_pro')) };
});
const moved = health.map((f) => [f.iso3 + ' ' + f.category, of(f.iso3, JOBS, f.category), Number(f.value)]);
console.log('doctors and nurses:', moved.length, 'rows, not in the 13:', moved.filter(([k]) => !touched.includes(k.slice(0, 3))).map(([k, a, b]) => k + ' ' + (100 * (b / a - 1)).toFixed(1) + '%').slice(0, 6).join(', '));
const sources = [
  { source_id: 'ilostat_earnings_occupation', title: 'Average monthly earnings of employees by sex and occupation, in local currency', publisher: 'International Labour Organization (ILOSTAT)', url: 'https://ilostat.ilo.org/data/', accessed: READ, licence: 'CC BY 4.0' },
];
const methods = [
  { method_id: 'm_pay_by_group_rich', title: 'Pay by kind of work in rich countries of Asia and the Pacific without a figure', explanation: 'This is a guess. No survey was found that says what each kind of work earns here. We take the middle of all rich countries that have one, and scale it so that everybody together earns the average.\n\nWhy not the neighbours\nThe rich neighbours with figures are Brunei, Hong Kong and Singapore. Many who do simple work there come from abroad and earn little, so builders would earn less than half of the average. That doesn\'t fit Australia or Japan.\n\nHow good it is\nKorea has its own survey. This rule would have said 0.80 of the average for trades, and the survey says 0.79. For managers it would have been far too low: about 1.9 against 3.0.', formula: 'middle of rich countries / sum over groups of share of workers x middle', inputs: 'pay_by_group|employment_by_group' },
  { method_id: 'm_pay_by_group_gulf', title: 'Pay by kind of work in Bahrain, Kuwait and Oman', explanation: 'This is a guess. No survey was found that says what each kind of work earns here. We take the middle of Qatar, Saudi Arabia and the United Arab Emirates, and scale it so that everybody together earns the average.\n\nIn these countries most simple work is done by people from abroad for little pay, and managers earn about three times the average. Other rich countries are not like that.', formula: 'middle of three neighbours / sum over groups of share of workers x middle', inputs: 'pay_by_group|employment_by_group' },
];
const scaled = (lenders) => ({ formula_tex: 'r_g = \\frac{m_g}{\\sum_h e_h\\, m_h}', where: 'r_g: pay of kind of work g, as a ratio to the average; m_g: the middle of ' + lenders + '; e_h: share of workers in kind h', numbers_tex: '', values: '' });
const formulas = [
  { method_id: 'm_pay_by_group_rich', ...scaled('all rich countries with a survey') },
  { method_id: 'm_pay_by_group_gulf', ...scaled('three neighbours') },
];
for (const iso3 of touched) {
  console.log(iso3, groups.map((g) => g + ' ' + of(iso3, INDICATOR, g).toFixed(2) + ' -> ' + Number(facts.find((f) => f.iso3 === iso3 && f.category === g).value).toFixed(2)).join(', '));
}
if (process.env.DRY !== '1') {
  const rows = [...spread, ...health];
  const theirs = new Set(rows.map((f) => f.iso3 + '|' + f.category));
  const mine = (row) => (row.indicator === INDICATOR && touched.includes(row.iso3)) || (row.indicator === JOBS && theirs.has(row.iso3 + '|' + row.category));
  await keep({ by: WHO, mine, facts: [...facts, ...rows], checks, sources, methods, formulas });
}
