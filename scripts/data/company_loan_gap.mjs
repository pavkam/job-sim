// What companies pay for a loan today, where the published rate is old or missing. Banks ask for more than the central bank does, and that
// gap changes less than the rates themselves. So today's central bank rate, plus the gap that the country itself had in the year of its old
// loan rate, or where that isn't known the usual gap of countries with the same income level. Tried first on countries whose answer is known.
// See docs/research/company_finance.md. Run: node scripts/data/company_loan_gap.mjs (RESUME=1 reuses data/raw/loan_gap, DRY=1 writes nothing)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { median } from './lib/fill.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-1';
const RAW = 'data/raw/loan_gap/';
const LOAN = 'lending_rate_companies';
const POLICY = 'policy_rate';
const OWN = 'm_loan_rate_own_gap';
const USUAL = 'm_loan_rate_usual_gap';
/** A loan rate of an earlier year is old: central banks have moved since. */
const FRESH = 2024;
/** Fewer countries of an income level than this say nothing. */
const ENOUGH = 4;
mkdirSync(RAW, { recursive: true });
const fetched = (name, url) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-o', RAW + name, url]);
  }
  return RAW + name;
};
const ISO3 = Object.fromEntries('CA:CAN CZ:CZE CN:CHN CO:COL CH:CHE CL:CHL ID:IDN IL:ISR HU:HUN HK:HKG MK:MKD KR:KOR KW:KWT JP:JPN IN:IND IS:ISL PH:PHL NZ:NZL PE:PER NO:NOR MX:MEX MY:MYS TH:THA RU:RUS RO:ROU AR:ARG ZA:ZAF US:USA BR:BRA AU:AUS'.split(' ').map(pair => pair.split(':')));
const cells = line => [...line.matchAll(/("([^"]|"")*"|[^,]*)(,|$)/g)].map(match => match[1].replace(/^"|"$/g, ''));
/** The mean of the central bank's rate over the months of each year, in percent. */
function centralBanks() {
  const zip = fetched('cbpol.zip', 'https://data.bis.org/static/bulk/WS_CBPOL_csv_col.zip');
  const [head, ...lines] = execFileSync('unzip', ['-p', zip], { encoding: 'utf8', maxBuffer: 64 * 2 ** 20 }).split('\n');
  const months = cells(head).map((name, place) => ({ name, place })).filter(({ name }) => /^\d{4}-\d{2}$/.test(name));
  const rates = new Map();
  for (const line of lines.filter(one => one.startsWith('M,'))) {
    const row = cells(line);
    const years = Object.groupBy(months.filter(({ place }) => row[place] && row[place] !== 'NaN'), ({ name }) => name.slice(0, 4));
    if (ISO3[row[2]]) {
      rates.set(ISO3[row[2]], new Map(Object.entries(years).map(([year, list]) => [Number(year), list.reduce((all, { place }) => all + Number(row[place]), 0) / list.length])));
    }
  }
  return rates;
}
const central = centralBanks();
/** Eight countries share a money and its central bank, which isn't in the table above. Its rate stood still through all of 2021. */
const WEST_AFRICA = { places: ['BEN', 'BFA', 'CIV', 'GNB', 'MLI', 'NER', 'SEN', 'TGO'], source: 'bceao_note_2021', year: 2021, bank: 2, asked: 'BEN' };
const loans = new Map();
for (const row of JSON.parse(readFileSync(fetched('lend.json', 'https://api.worldbank.org/v2/country/all/indicator/FR.INR.LEND?format=json&per_page=20000&date=2012:2026'), 'utf8'))[1]) {
  if (row.value !== null && row.countryiso3code) {
    loans.set(row.countryiso3code, (loans.get(row.countryiso3code) ?? new Map()).set(Number(row.date), row.value));
  }
}

const facts = (await records('facts')).filter(row => !row.category && [LOAN, POLICY].includes(row.indicator));
const of = indicator => new Map(facts.filter(row => row.indicator === indicator).map(row => [row.iso3, row]));
const [loan, policy] = [of(LOAN), of(POLICY)];
const level = new Map(readTable('data/taxonomy/countries.csv').map(one => [one.iso3, one.income_level]));
const percent = row => 100 * Number(row.value);

/** Countries that publish a rate of these years, and by how much it stands above the central bank's. */
const known = [...loan.values()]
  .filter(row => row.quality === 'measured' && Number(row.year) >= FRESH && policy.has(row.iso3))
  .map(row => ({ iso3: row.iso3, rate: percent(row), bank: percent(policy.get(row.iso3)), gap: percent(row) - percent(policy.get(row.iso3)) }));
/** The usual gap of a country's income level, without the country itself. */
function usual(iso3) {
  const others = known.filter(one => one.iso3 !== iso3);
  const like = others.filter(one => level.get(one.iso3) === level.get(iso3));
  const from = like.length >= ENOUGH ? like : others;
  return { gap: median(from.map(one => one.gap)), count: from.length };
}

// The two ways, tried where the answer is known. How far off is a part of the true rate, so that a rate of 40% doesn't outweigh one of 4%.
const SPAN = 5;
const triedOwn = [2022, 2023, 2024, 2025].flatMap(year => [...central].flatMap(([iso3, bank]) => {
  const rate = loans.get(iso3);
  const [now, before] = [rate?.get(year), rate?.get(year - SPAN)];
  return now === undefined || before === undefined || !bank.has(year) || !bank.has(year - SPAN) ? [] : [{ guess: bank.get(year) + before - bank.get(year - SPAN), left: before, true: now }];
}));
const triedUsual = known.map(one => ({ guess: one.bank + usual(one.iso3).gap, left: median(known.filter(other => other !== one && level.get(other.iso3) === level.get(one.iso3)).map(other => other.rate)), true: one.rate }));
const tenth = (list, part) => [...list].sort((a, b) => a - b)[Math.floor(list.length * part)];
const score = tried => {
  const points = key => tried.map(one => Math.abs(one[key] - one.true));
  const part = tried.map(one => Math.abs(one.guess / one.true - 1));
  return { count: tried.length, middle: median(points('guess')), most: tenth(points('guess'), 0.9), instead: median(points('left')), within: Math.min(0.9, tenth(part, 0.8)) };
};
const [ownScore, usualScore] = [score(triedOwn), score(triedUsual)];

const r4 = value => Number(value.toFixed(4));
const p1 = value => value.toFixed(1);
const rows = [...loan.values()]
  .filter(row => (row.quality !== 'measured' || Number(row.year) < FRESH) && policy.has(row.iso3))
  .map(row => {
    const { iso3 } = row;
    const union = WEST_AFRICA.places.includes(iso3) ? WEST_AFRICA : undefined;
    const old = [...(loans.get(union?.asked ?? iso3) ?? [])].filter(([year]) => year >= 2015 && year < FRESH).sort(([a], [b]) => b - a)[0];
    const then = old && (union ? union.bank : central.get(iso3)?.get(old[0]));
    const now = percent(policy.get(iso3));
    const { gap, count } = then === undefined ? usual(iso3) : { gap: old[1] - then, count: 1 };
    const own = then !== undefined;
    const value = (now + gap) / 100;
    const spread = (own ? ownScore : usualScore).within;
    const cell = { iso3, indicator: LOAN, category: '' };
    return {
      fact: {
        ...cell, value: r4(value), unit: 'share', year: policy.get(iso3).year, source_id: own ? 'wb_lending_rate' : policy.get(iso3).source_id,
        locator: own
          ? `FR.INR.LEND ${old[0]}, ${p1(old[1])}%, less the central bank’s rate that year, ${p1(then)}% (${union ? 'its note no. 67, PDF page 14' : 'BIS, mean of the months'}), plus its rate now, ${p1(now)}%`
          : `The central bank’s rate, ${p1(now)}%, plus ${p1(gap)} points, the middle gap of ${count} countries with the same income level`,
        quality: 'estimated', method_id: own ? OWN : USUAL,
        note: old ? `The last published rate is ${p1(old[1])}%, of ${old[0]}${union ? ', for the whole union with one money' : ''}` : 'No published rate was found',
      },
      error: { ...cell, low: r4(value * (1 - spread)), high: r4(value * (1 + spread)), covers: '', source_id: '', locator: `${Math.round(100 * spread)}% off either way: eight in ten of the countries that we tried this on are closer` },
      check: { ...cell, check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: WHO, checked_on: READ, note: 'Above the central bank’s own rate' },
    };
  });
const places = new Set(rows.map(row => row.fact.iso3));
const below = rows.filter(row => row.fact.value <= Number(policy.get(row.fact.iso3).value));
if (below.length > 0) {
  throw new Error('Below the central bank: ' + below.map(row => row.fact.iso3).join(' '));
}
console.log('own gap', JSON.stringify(ownScore), '\nusual gap', JSON.stringify(usualScore));
console.log(rows.length, 'countries:', rows.map(({ fact }) => `${fact.iso3} ${p1(percent(loan.get(fact.iso3)))}→${p1(100 * fact.value)}${fact.method_id === OWN ? '*' : ''}`).join(', '));
console.log('left as they are, no central bank rate:', [...loan.values()].filter(row => (row.quality !== 'measured' || Number(row.year) < FRESH) && !policy.has(row.iso3)).map(row => row.iso3).join(' '));

const words = one => `half were off by less than ${p1(one.middle)} percentage points and nine in ten by less than ${p1(one.most)}`;
if (process.env.DRY !== '1') {
  await keep({
    by: WHO,
    mine: row => row.indicator === LOAN && places.has(row.iso3),
    facts: rows.map(row => row.fact),
    errors: rows.map(row => row.error),
    checks: rows.map(row => row.check),
    sources: [
      { source_id: WEST_AFRICA.source, title: 'Information note no. 67, third quarter of 2021, in French', publisher: 'Central Bank of West African States', url: 'https://www.bceao.int/sites/default/files/2024-03/Note_d_information_n%C2%B067_septembre_2021.pdf', accessed: READ, licence: 'quoted for a single figure; the publisher keeps all rights' },
    ],
    methods: [
      {
        method_id: OWN, title: 'What companies pay for a loan, from the country’s own gap',
        explanation: `The published rate is some years old, and the central bank has moved since. Banks ask for more than the central bank does, and that gap changes less than the rates. So we take the gap of the year of the old rate and add it to the central bank’s rate of today.\n\nHow far off it can be\nWe tried it on ${ownScore.count} pairs of years, ${SPAN} years apart, where both rates are known: ${words(ownScore)}. The old rate left as it is was off by ${p1(ownScore.instead)} points in the middle.`,
        formula: 'rate = central bank rate now + (loan rate then − central bank rate then)', inputs: POLICY,
      },
      {
        method_id: USUAL, title: 'What companies pay for a loan, from the usual gap',
        explanation: `No recent rate is published, or no central bank rate of that year could be read. So we take the central bank’s rate of today and add the middle gap between both rates in countries with the same income level. In poorer countries banks ask for more on top.\n\nHow far off it can be\nWe tried it on ${usualScore.count} countries whose rate is known: ${words(usualScore)}. The middle rate of the income level, which we used before, was off by ${p1(usualScore.instead)} points in the middle.`,
        formula: 'rate = central bank rate now + middle gap of countries with the same income level', inputs: POLICY + '|' + LOAN,
      },
    ],
    formulas: [
      { method_id: OWN, formula_tex: String.raw`r = p + (r_0 - p_0)`, where: 'r: what companies pay for a loan [lending_rate_companies] | p: the central bank’s rate now [policy_rate] | r_0: the last published loan rate | p_0: the central bank’s rate in that year', numbers_tex: '', values: '' },
      { method_id: USUAL, formula_tex: String.raw`r = p + \operatorname{median}_c (r_c - p_c)`, where: 'r: what companies pay for a loan [lending_rate_companies] | p: the central bank’s rate now [policy_rate] | r_c, p_c: both rates in a country c with the same income level', numbers_tex: '', values: '' },
    ],
  });
}
