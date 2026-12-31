// Of people out of work whom no support reaches, how many live where nobody else earns and the money at home doesn't last a month, or three.
// Puts the shares by level of work into the records.
// Reads two years of the American survey SIPP, whose files are far too large for memory. Only sums over many people are printed.
//   node scripts/data/lib/download.mjs --max 400 https://www2.census.gov/programs-surveys/sipp/data/datasets/2024/pu2024_csv.zip data/raw/no_choice/pu2024_csv.zip
//   and the same for 2023, then: node --max-old-space-size=6000 scripts/data/no_choice.mjs data/raw/no_choice
import { execFileSync, spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { keep } from '../world/records.mjs';

const [, , dir] = process.argv;
const YEARS = [2024, 2023]; // each asks about the calendar year before
const COLUMNS = ['GVARSTR', 'GHLFSAM', 'SSUID', 'PNUM', 'EEDUC', 'MONTHCODE', 'WPFINWGT', 'ERESIDENCEID', 'RMESR', 'EUC1MNYN', 'EUC2MNYN', 'EUC3MNYN', 'RTANF_MNYN', 'RSNAP_MNYN', 'RHPOV', 'TAGE', 'TPEARN', 'THVAL_BANK', 'THVAL_STMF', 'THVAL_BOND', 'TPTRNINC', 'TPSCININC', 'THTOTINC', 'ERELRPE', 'RHNUMPER', 'TJB1_OCC'];
const people = [];
const homes = new Map();
const strata = new Map();
let moved = 0;
for (const year of YEARS) {
  const zip = dir + '/pu' + year + '_csv.zip';
  // A line has some 5,200 columns. Only ours come in, or all of it would stay in memory.
  const names = execFileSync('sh', ['-c', 'unzip -p "$1" | head -1', 'sh', zip], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().split('|');
  const places = COLUMNS.map(name => names.indexOf(name) + 1);
  if (places.includes(0)) {throw new Error('Not in the file: ' + COLUMNS.filter((_, i) => !places[i]).join(', '));}
  const file = spawn('sh', ['-c', 'unzip -p "$1" | cut -d "|" -f "$2"', 'sh', zip, places.join(',')], { stdio: ['ignore', 'pipe', 'inherit'] });
  let at;
  for await (const line of createInterface({ input: file.stdout })) {
    const cells = line.split('|');
    if (!at) {
      at = Object.fromEntries(COLUMNS.map(name => [name, cells.indexOf(name)]));
      continue;
    }
    const text = name => cells[at[name]];
    const number = name => Number(text(name) || 0);
    const month = number('MONTHCODE');
    if (!month) {continue;}
    const home = year + text('SSUID') + '_' + text('ERESIDENCEID') + '_' + month;
    const person = {
      year, month, home,
      id: text('SSUID') + '_' + text('PNUM'),
      stratum: text('GVARSTR'), half: number('GHLFSAM') === 1 ? 0 : 1,
      weight: number('WPFINWGT') / 12 / YEARS.length,
      age: number('TAGE'), school: number('EEDUC'), state: number('RMESR'), earns: number('TPEARN'),
      insured: ['EUC1MNYN', 'EUC2MNYN', 'EUC3MNYN'].some(name => text(name) === '1'),
      support: number('TPTRNINC') + number('TPSCININC'), tanf: text('RTANF_MNYN') === '1', food: text('RSNAP_MNYN') === '1',
      need: number('RHPOV'), income: number('THTOTINC'), money: number('THVAL_BANK'), shares: number('THVAL_STMF') + number('THVAL_BOND'),
      relation: number('ERELRPE'), size: number('RHNUMPER'),
      occupation: number('TJB1_OCC'),
    };
    const old = strata.get(text('SSUID'));
    if (old && old !== person.stratum + person.half) {moved++;}
    strata.set(text('SSUID'), person.stratum + person.half);
    people.push(person);
    const all = homes.get(home) ?? { earners: 0 };
    if (person.earns > 0) {all.earners++;}
    homes.set(home, all);
  }
}
for (const p of people) {p.others = homes.get(p.home).earners - (p.earns > 0 ? 1 : 0);}

/** A share and its standard error, from the strata and halves that the survey gives for that (its guide for 2024, page 157). */
function share(group, test) {
  let all = 0, yes = 0;
  for (const p of group) { all += p.weight; if (test(p)) {yes += p.weight;} }
  const part = yes / all;
  const parts = new Map();
  for (const p of group) {
    const pair = parts.get(p.stratum) ?? [0, 0];
    pair[p.half] += (p.weight * ((test(p) ? 1 : 0) - part)) / all;
    parts.set(p.stratum, pair);
  }
  let variance = 0;
  for (const [a, b] of parts.values()) {variance += (a - b) ** 2;}
  return [part, Math.sqrt(variance)];
}
const show = ([part, error]) => (100 * part).toFixed(1) + ' (' + (100 * (part - 1.96 * error)).toFixed(1) + '-' + (100 * (part + 1.96 * error)).toFixed(1) + ')';
function middle(group, of) {
  const sorted = group.map(p => [of(p), p.weight]).sort((a, b) => a[0] - b[0]);
  const all = sorted.reduce((sum, one) => sum + one[1], 0);
  let past = 0;
  for (const [value, weight] of sorted) { past += weight; if (past >= all / 2) {return value;} }
}
const count = group => new Set(group.map(p => p.id)).size;
const alone = p => p.others === 0;
const lasts = (months, times = 1) => p => p.money < months * times * p.need;
const both = (months, times) => p => alone(p) && lasts(months, times)(p);
/** What the others at home get doesn't reach what the home needs. */
const thin = p => p.income - Math.max(0, p.earns) < p.need;
const row = (name, group) => console.log(name.padEnd(34) + ' people ' + String(count(group)).padStart(6) + ', millions ' + (group.reduce((s, p) => s + p.weight, 0) / 1e6).toFixed(2)
  + ' | nobody else earns ' + show(share(group, alone)) + ' | money <1 ' + show(share(group, lasts(1))) + ' <3 ' + show(share(group, lasts(3)))
  + ' | BOTH <1 ' + show(share(group, both(1))) + ' <3 ' + show(share(group, both(3))) + ' <6 ' + show(share(group, both(6))) + ' <12 ' + show(share(group, both(12))) + ' <24 ' + show(share(group, both(24)))
  + ' | twice the need <1 ' + show(share(group, both(1, 2))) + ' <3 ' + show(share(group, both(3, 2)))
  + ' | others too little <1 ' + show(share(group, p => thin(p) && lasts(1)(p))) + ' <3 ' + show(share(group, p => thin(p) && lasts(3)(p)))
  + ' | nobody earns, too little <1 ' + show(share(group, p => alone(p) && thin(p) && lasts(1)(p))) + ' <3 ' + show(share(group, p => alone(p) && thin(p) && lasts(3)(p))));

const adults = people.filter(p => p.weight > 0 && p.age >= 18 && p.age < 65 && p.need > 0);
const out = adults.filter(p => p.state === 6 || p.state === 7);
const none = out.filter(p => !p.insured && !p.tanf && !(p.support > 0));
const schools = [['up to school', 0, 39], ['some college', 40, 42], ['degree', 43, 46]];
console.log('rows', people.length, 'homes whose stratum changed', moved);
console.log('out of work: insured', show(share(out, p => p.insured)), 'any support', show(share(out, p => p.insured || p.tanf || p.support > 0)), 'food', show(share(none, p => p.food)));
row('out of work', out);
row('out of work, no support', none);
for (const year of YEARS) {row('  asked about ' + (year - 1), none.filter(p => p.year === year));}
row('  December only', none.filter(p => p.month === 12));
for (const [name, from, to] of schools) {row('  ' + name, none.filter(p => p.school >= from && p.school <= to));}
const working = adults.filter(p => p.state >= 1 && p.state <= 5 && p.earns > 0);
row('with a job, if it went', working);
for (const [name, from, to] of schools) {row('  ' + name, working.filter(p => p.school >= from && p.school <= to));}
// In a deep slump the others at home can lose their work as well.
for (const [name, group] of [['no support', none], ['with a job', working]]) {
  for (const months of [1, 3, 1000]) {console.log(name, 'money for less than', months, 'months, others who earn: 0, 1, 2, 3 or more', [0, 1, 2, 3].map(n => show(share(group, p => (n === 3 ? p.others >= 3 : p.others === n) && (months === 1000 || lasts(months)(p))))).join(' '));}
}
function fifths(group, of) {
  const all = group.reduce((s, p) => s + p.weight, 0); let past = 0;
  const made = [[], [], [], [], []];
  for (const p of [...group].sort((a, b) => of(a) - of(b))) { past += p.weight; made[Math.min(4, Math.floor((5 * past) / all - 1e-9))].push(p); }
  return made;
}
fifths(working, p => p.earns).forEach((group, i) => row('  pay, fifth ' + (i + 1), group));

const heads = new Map();
for (const p of people) {if ((p.relation === 1 || p.relation === 2) && p.weight > 0) { const e = heads.get(p.year + p.id) ?? { sum: 0, months: 0 }; e.sum += p.income; e.months++; if (p.month === 12) {e.last = p;} heads.set(p.year + p.id, e); }}
const homesNow = [...heads.values()].filter(e => e.last && e.last.need > 0).map(e => ({ ...e.last, weight: e.last.weight * 12, mean: e.sum / e.months }));
const home = (name, group) => console.log(name.padEnd(24) + ' homes ' + group.length + ' income ' + middle(group, p => p.mean).toFixed(0) + ' money ' + middle(group, p => p.money).toFixed(0)
  + ' months of need ' + middle(group, p => p.money / p.need).toFixed(1) + ' | <1 need ' + show(share(group, lasts(1))) + ' <3 ' + show(share(group, lasts(3)))
  + ' | with shares, <1 of own income ' + show(share(group, p => p.money + p.shares < p.mean)) + ' <3 ' + show(share(group, p => p.money + p.shares < 3 * p.mean)));
for (const year of YEARS) { const g = homesNow.filter(p => p.year === year); home('homes ' + (year - 1), g); console.log('   of those with any money in the bank', middle(g.filter(p => p.money > 0), p => p.money), 'have any', show(share(g, p => p.money > 0))); }
home('all homes', homesNow);
fifths(homesNow, p => p.mean / Math.sqrt(p.size)).forEach((group, i) => home('  fifth ' + (i + 1), group));
const under = homesNow.filter(p => p.age < 65); home('head under 65', under);
fifths(under, p => p.mean / Math.sqrt(p.size)).forEach((group, i) => home('  fifth of these ' + (i + 1), group));

// By the level of schooling that the work asks for, 1 to 4 as in kindsOfWork.ts. The survey names occupations by the American list. Which
// level each belongs to is ours, from its title. Whatever isn't named here is level 2.
const within = (code, spans) => spans.some(([from, to = from]) => code >= from && code <= to);
const SIMPLE = [[4030], [4055], [4130, 4140], [4160], [4220, 4230], [4251, 4255], [4530], [5510], [5530], [6040, 6050], [6260], [6600], [6730], [6950], [7610], [8950], [9350], [9610, 9645], [9720, 9760]];
const DIPLOMA = [[310], [335, 340], [500, 540], [600], [725, 726], [810], [830], [860, 960], [1050], [1541, 1560], [1900, 1980], [2015, 2025], [2050, 2060], [2145, 2180], [2440], [2555], [2633], [2635, 2636], [2721, 2723], [2755], [2770], [2905, 2920], [3200], [3220], [3300, 3550], [3610, 3646], [3750], [3820], [4000], [4621, 4622], [4710, 4820], [4840, 4850], [4920], [5000], [5250], [5710, 5730], [6010], [6200], [6660], [7700], [9030, 9040], [9310]];
const SHOPS = [[4720, 4760]];
const DEGREE = [[10, 1530], [1600, 1860], [2001, 2014], [2040], [2100, 2105], [2205, 2435], [2600, 2865], [3000, 3270], [4930]];
const levelOf = ({ occupation: code }) => (within(code, SHOPS) ? 2 : within(code, SIMPLE) ? 1 : within(code, DIPLOMA) ? 3 : within(code, DEGREE) ? 4 : 2);
const named = working.filter(p => p.occupation > 0);
const LEVELS = [1, 2, 3, 4];
const MONTHS = [1, 3, 6, 12, 24];
const poor = months => p => both(months)(p) && thin(p);
const byLevel = LEVELS.map(level => {
  const group = named.filter(p => levelOf(p) === level);
  row('  work of level ' + level, group);
  return { level, group, part: share(named, p => levelOf(p) === level)[0], nobody: share(group, alone), months: MONTHS.map(months => ({ months, value: share(group, both(months)), low: share(group, poor(months))[0], high: share(group, both(months, 2))[0] })) };
});
console.log('part of all by level', byLevel.map(({ part }) => (100 * part).toFixed(1)).join(' '));
// Could who has no choice still pay for the start of a business?
for (const months of [1, 3]) {
  const group = working.filter(both(months));
  console.log('no choice after', months, 'has in money and shares', middle(group, p => p.money + p.shares), 'at least', [500, 1000, 2500, 5000].map(sum => sum + ': ' + show(share(group, p => p.money + p.shares >= sum))).join(' '));
}

const [NOBODY, today] = ['nobody_else_earns', '2026-12-31'];
const afterOf = months => 'no_choice_after_' + months + (months === 1 ? '_month' : '_months');
const round = value => String(Number(value.toPrecision(3)));
const percent = value => (100 * value).toFixed(1) + '%';
const facts = [];
const errors = [];
const checks = [];
const put = (indicator, category, value, [low, high], months, note, range, method_id) => {
  const same = { iso3: 'USA', indicator, category };
  facts.push({ ...same, value: round(value), unit: 'share', year: 2023, source_id: 'census_sipp_2024', quality: months ? 'estimated' : 'measured', method_id, locator: 'pu2024.csv and pu2023.csv, weight WPFINWGT, TPEARN of the others at home' + (months ? ', THVAL_BANK below ' + months + ' x RHPOV' : '') + ', TJB1_OCC by level', note });
  errors.push({ ...same, low: round(low), high: round(high), ...range });
  checks.push({ ...same, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-2', checked_on: today, note: 'Nobody else publishes this. The money at the bank in the same files comes to $10,500 for the middle home that has any, and to $10,080 in the table of the Census Bureau for 2023' });
};
const ENDS = { covers: '', source_id: '', locator: 'Low: only homes where what others get, such as a pension, does not reach the line of poverty either. High: a home needs twice the line of poverty' };
const SAMPLE = { covers: '0.95', source_id: 'census_sipp_2024', locator: 'From GVARSTR and GHLFSAM, as the guide of the survey for 2024 says on page 157' };
const span = ([value, error]) => [value - 1.96 * error, value + 1.96 * error];
for (const { level, group, nobody, months } of byLevel) {
  const counted = 'Counted from ' + count(group).toLocaleString('en-US') + ' people, about 2022 and 2023';
  put(NOBODY, 'level' + level, nobody[0], span(nobody), 0, counted, SAMPLE, 'm_nobody_else_earns');
  for (const { months: after, value, low, high } of months) {
    put(afterOf(after), 'level' + level, value[0], [low, high], after, counted + '. The error of the sample alone, 95%: ' + span(value).map(percent).join(' to '), ENDS, 'm_no_choice_after');
  }
}
await keep({
  by: 'researcher-2',
  mine: r => [NOBODY, ...MONTHS.map(afterOf)].includes(r.indicator) && r.iso3 === 'USA',
  facts, errors, checks,
  sources: [{ source_id: 'census_sipp_2024', title: 'Survey of Income and Program Participation, public use files of 2023 and 2024, about the years 2022 and 2023', publisher: 'U.S. Census Bureau', url: 'https://www.census.gov/programs-surveys/sipp/data/datasets/2024-data/2024.html', accessed: today, licence: 'Public domain (US government work)' }],
  methods: [
    { method_id: 'm_no_choice_after', title: 'Who would have nothing to live on after a job goes, counted', explanation: `The American Census Bureau asks the same people about their work, what the others at home earn and what the home has at the bank. We take everybody of 18 to 64 who has work and ask: if the pay stopped today, who would live where nobody else earns, with less money than the home needs for so many months?

What a home needs
The official line of poverty for a home of that size. That is little. With twice as much, more have nothing left, and that is the high end of the range.

What it leaves out
Benefits come on top: who gets them starts to count when they end. Debts aren't taken off, nor help from family elsewhere added. About a quarter of the amounts at the bank is filled in by the Census Bureau, since not everybody answers. Which level of schooling an occupation asks for is our reading of its title.

Having nothing to live on doesn't mean that somebody starts a business. It says who can't wait for a good job.`, formula: 'share = people where nobody else earns and money < months x need / all people with work of that level', inputs: NOBODY },
    { method_id: 'm_nobody_else_earns', title: 'Who lives where nobody else earns, counted', explanation: `The American Census Bureau asks everybody in a home what they earn each month. We count, of people of 18 to 64 who have work, how many live where nobody else had pay in that month: they live alone, with children, or with others who don't earn.

Who shares a flat with somebody who earns doesn't count here, also if the two share nothing.`, formula: 'share = people where nobody else earns / all people with work of that level', inputs: '' },
  ],
  formulas: [
    { method_id: 'm_no_choice_after', formula_tex: String.raw`p_m = \frac{N(a = 0,\; b < m\,c)}{N}`, where: 'p_m: have nothing to live on after m months [no_choice_after_1_month] | N: people with work of that level | a: others at home who earn | b: money at the bank | c: what the home needs in a month', numbers_tex: '', values: '' },
    { method_id: 'm_nobody_else_earns', formula_tex: String.raw`q = \frac{N(a = 0)}{N}`, where: 'q: live where nobody else earns [nobody_else_earns] | N: people with work of that level | a: others at home who earn', numbers_tex: '', values: '' },
  ],
});
