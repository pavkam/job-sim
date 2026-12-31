// The second look at how many businesses open, close and are still there after one, three and five years, by kind of business, in the countries of
// Eurostat, by somebody who did not enter them. Reads the tables anew and works every number out again from the codes and years that its record
// names. Then holds it against the same kind of business in the other countries. How far apart is too far was set before anything was compared.
// Writes checks, no facts. Run: node scripts/data/check_business_lives.mjs (RESUME=1 reuses data/raw/check_lives, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { median } from './lib/fill.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/check_lives';
/** The records have four digits. */
const ROUNDED = 0.0006;
const APART = 4;
const FEWEST = 5;
const FACTS = /^(?:employers|businesses)_(opening|closing|alive_after_(\d))$/;
/** The sections whose kinds we split. Where Eurostat keeps a branch secret, the kind is the section less all its other branches. */
const SPLIT = {
  bd_size: {
    C: 'C10-C12 C13_C14 C15 C16 C17_C18 C31_C32 C19 C20 C21 C22 C23 C24_C25 C28 C33 C26 C27 C29_C30',
    G: 'G45 G46 G47', H: 'H49 H50 H51 H52 H53', I: 'I55 I56', M: 'M69 M70 M71 M72 M73 M74 M75',
  },
};
SPLIT.bd_salge1_size = SPLIT.bd_size;
SPLIT.bd_9bd_sz_cl_r2 = { ...SPLIT.bd_size, C: 'C10-C12 C13_C14 C15 C16 C17_C18 C31_C32 C19 C20_C21 C22 C23 C24_C25 C28 C33 C26_C27 C29_C30' };
SPLIT.bd_9fh_sz_cl_r2 = SPLIT.bd_9bd_sz_cl_r2;
/** What each table calls the same thing: active, opened, closed, still there after some years. */
const CODES = {
  bd_size: { active: 'ENT_NR', opened: 'ENT_BRTH_NR', closed: 'ENT_DTH_NR', left: 'ENT_SRVL_NR' },
  bd_salge1_size: { active: 'ENT_SALGE1_NR', opened: 'ENT_SALGE1_BRTH_NR', closed: 'ENT_SALGE1_DTH_NR', left: 'ENT_SALGE1_SRVL_NR' },
  bd_9bd_sz_cl_r2: { active: 'V11910', opened: 'V11920', closed: 'V11930', left1: 'V11941', left3: 'V11943', left5: 'V11945', rate1: 'V97041', rate3: 'V97043', rate5: 'V97045' },
};
CODES.bd_9fh_sz_cl_r2 = CODES.bd_9bd_sz_cl_r2;
const isOld = set => set.includes('sz_cl');

mkdirSync(RAW, { recursive: true });
const loaded = new Map();
/** Where Eurostat says that a series breaks. */
const broken = new Set();
/** One table and year: what|branch|place -> the number. */
function table(set, year) {
  const name = `${set}_${year}`;
  if (!loaded.has(name)) {
    const path = `${RAW}/${name}.csv`;
    if (process.env.RESUME !== '1' || !existsSync(path)) {
      const key = isOld(set) ? `A.${Object.values(CODES[set]).join('+')}.TOTAL..` : `A.TOTAL+Y1+Y3.TOTAL.${Object.values(CODES[set]).join('+')}..`;
      curl(['-sS', '-L', '--fail', '-m', '280', '-o', path, `https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/${set}/${key}?format=SDMX-CSV&startPeriod=${year}&endPeriod=${year}`]);
    }
    const [head, ...lines] = readFileSync(path, 'utf8').split(/\r?\n/).filter(Boolean);
    const names = parseLine(head);
    const rows = lines.map(line => Object.fromEntries(parseLine(line).map((cell, place) => [names[place], cell])));
    rows.filter(row => row.OBS_FLAG?.includes('b') && (row.age ?? 'TOTAL') === 'TOTAL').forEach(row => broken.add([set, year, row.indic_sbs ?? row.indic_sb, row.nace_r2, row.geo].join('|')));
    loaded.set(name, new Map(rows.filter(row => row.OBS_VALUE !== '').map(row => [[row.indic_sbs ?? row.indic_sb, row.age ?? 'TOTAL', row.nace_r2, row.geo].join('|'), Number(row.OBS_VALUE)])));
  }
  return loaded.get(name);
}
const one = (set, year, what, age, branch, place) => table(set, year).get([CODES[set][what], age, branch, place].join('|'));

/** Several numbers of a kind of business, each the sum of its branches, or its section less the other branches. */
function ofKind(set, branches, read) {
  const add = codes => codes.map(read).reduce((sum, numbers) => sum.map((all, place) => all + (numbers[place] ?? NaN)));
  const isWhole = numbers => numbers.every(Number.isFinite);
  const direct = add(branches);
  const [section, own] = Object.entries(SPLIT[set]).find(([, codes]) => branches.every(code => codes.split(' ').includes(code))) ?? [];
  if (isWhole(direct) || !section) {
    return isWhole(direct) ? { numbers: direct } : undefined;
  }
  const others = add(own.split(' ').filter(code => !branches.includes(code)));
  const rest = read(section).map((all, place) => (all ?? NaN) - others[place]);
  return isWhole(rest) ? { numbers: rest, section } : undefined;
}
const mean = list => list.reduce((sum, value) => sum + value, 0) / list.length;

/** A number as its record says that it was worked out. */
function again(fact) {
  const [, what, age] = FACTS.exec(fact.indicator);
  const [set, branches, place, ...when] = fact.locator.split(', ');
  const codes = branches.split(' + ');
  if (age) {
    const [from, to] = when.map(words => Number(/\d{4}/.exec(words)[0]));
    const found = ofKind(set, codes, code => {
      if (isOld(set)) {
        const [left, rate] = [one(set, to, `left${age}`, 'TOTAL', code, place), one(set, to, `rate${age}`, 'TOTAL', code, place)];
        return [left, rate > 0 ? (100 * left) / rate : NaN];
      }
      return [one(set, to, 'left', `Y${age}`, code, place), one(set, from, 'opened', 'TOTAL', code, place)];
    });
    return found && { value: found.numbers[0] / found.numbers[1], section: found.section };
  }
  const years = when.map(year => ofKind(set, codes, code => [one(set, Number(year), what === 'opening' ? 'opened' : 'closed', 'TOTAL', code, place), one(set, Number(year), 'active', 'TOTAL', code, place)]));
  return years.every(Boolean) ? { value: mean(years.map(({ numbers: [part, all] }) => part / all)), section: years.find(({ section }) => section)?.section } : undefined;
}

const facts = (await records('facts')).filter(fact => FACTS.test(fact.indicator) && fact.source_id.startsWith('eurostat_bd_') && fact.quality === 'measured');
const alike = Map.groupBy(facts, fact => `${fact.indicator}|${fact.category}`);
const checks = [];
for (const fact of facts) {
  const { iso3, indicator, category } = fact;
  const value = Number(fact.value);
  const found = again(fact);
  const isSame = found !== undefined && Math.abs(found.value - value) <= ROUNDED;
  const base = { iso3, indicator, category, second_source_id: '', second_value: '', difference_pct: '', checked_by: WHO, checked_on: READ };
  checks.push({
    ...base, check: 'recalculated', result: isSame ? 'agrees' : 'differs_open',
    note: isSame
      ? found.section ? `Read anew at Eurostat and worked out again. A branch is kept secret, so it is section ${found.section} less all its other branches` : 'Read anew at Eurostat and worked out again, with a script of its own'
      : `Read anew at Eurostat: ${found?.value.toPrecision(4) ?? 'the codes and years of the record give nothing'}`,
  });
  const others = alike.get(`${indicator}|${category}`).filter(other => other !== fact).map(other => Number(other.value));
  const middle = others.length >= FEWEST ? median(others) : undefined;
  if (middle > 0 && (value > APART * middle || value < middle / APART)) {
    checks.push({ ...base, check: 'range', result: 'differs_open', note: `The middle of ${others.length} other countries is ${(100 * middle).toFixed(1)}%, more than ${APART} times apart. So the register may count in another way` });
  }
}
/**
 * Bookkeeping: those of this year are those of last year, less the ones that closed then, plus the ones that opened now. What is left over is
 * how many must have closed. By the total of all kinds, and only between years without a break in the series. Set after a look at Belgium,
 * whose numbers were far below the others: marked where the books ask for half as many again as are recorded, or more.
 */
const ALL = 'B-S_X_O_S94';
const MISSED = 1.5;
const placeOf = new Map(facts.map(fact => [fact.iso3, fact.locator.split(', ')[2]]));
const percent = value => `${(100 * value).toFixed(1)}%`;
for (const [who, set] of [['businesses', 'bd_size'], ['employers', 'bd_salge1_size']]) {
  const counted = new Set(facts.filter(fact => fact.indicator === `${who}_closing` && fact.source_id === `eurostat_${set}`).map(fact => fact.iso3));
  for (const iso3 of counted) {
    const of = (year, what) => one(set, year, what, 'TOTAL', ALL, placeOf.get(iso3));
    const isBroken = (year, what) => broken.has([set, year, CODES[set][what], ALL, placeOf.get(iso3)].join('|'));
    const years = [2022, 2023, 2024].flatMap(year => {
      const [before, opened, after, closed] = [of(year - 1, 'active'), of(year, 'opened'), of(year, 'active'), of(year - 1, 'closed')];
      if (isBroken(year - 1, 'active') || isBroken(year, 'opened') || isBroken(year, 'active') || ![before, opened, after, closed].every(Number.isFinite)) {
        return [];
      }
      return [{ asked: (before + opened - after) / before, recorded: closed / before }];
    });
    if (years.length > 0) {
      const [asked, recorded] = [mean(years.map(year => year.asked)), mean(years.map(year => year.recorded))];
      const isMissed = asked > MISSED * recorded;
      checks.push({
        iso3, indicator: `${who}_closing`, category: '', second_source_id: '', second_value: '', difference_pct: '', checked_by: WHO, checked_on: READ,
        check: 'total', result: isMissed ? 'differs_open' : 'agrees',
        note: `All kinds together: ${percent(recorded)} a year are recorded as closed. The numbers of last year, of this year and of the new ones ask for ${percent(asked)}${isMissed ? '. So the register misses many' : ''}`,
      });
    }
  }
}
console.log([...Map.groupBy(checks, one => `${one.indicator} ${one.check} ${one.result}`)].map(([kind, list]) => `${kind} ${list.length}`).join('\n'));
for (const one of checks.filter(({ result }) => result !== 'agrees').slice(0, 80)) {
  console.log(one.iso3, one.indicator, one.category, one.note);
}
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
