// Value added of kinds of business in which a labour survey finds nobody, in countries that publish only wider sums.
// economy_sectors_un.mjs shares a sum by people times what one of them adds elsewhere. Where a survey found nobody it took the usual
// share of GDP in rich countries instead: Uganda, Tajikistan and Brunei got 4 to 5% of GDP from electronics and vehicles.
// Now such a kind gets the few people that lib/few-people.mjs finds. Each published sum stays as it is.
// Run: node scripts/data/economy_few_people.mjs. A second run finds nothing to do.
import { keep, records } from '../world/records.mjs';
import { median } from './lib/fill.mjs';
import { fewNote, fewPeople } from './lib/few-people.mjs';
import { partIn, surveysOf } from './lib/surveys.mjs';
import { readTable } from './lib/tables.mjs';

const ME = 'researcher-1';
const FETCHED = '2026-12-31';
/** The kinds of business that share a section of ISIC. */
const SECTIONS = [
  ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'],
  ['wholesale', 'retail'],
  ['transport', 'logistics'],
  ['hotels', 'food_service'],
  ['banking', 'insurance'],
  ['legal_account', 'prof_other'],
  ['health', 'social_care'],
  ['arts_sport', 'personal_household'],
];
/** DR Congo's survey of 2012 has 0.7% of the workers in trade and 3 million in warehouses. Nothing can be split by such counts. */
const SCRAMBLED = new Set(['COD']);
const SPLIT = new Set(['m_sector_accounts', 'm_sector_un']);
const DONE = 'finds nobody here|Nobody is found here';

const income = new Map(readTable('data/taxonomy/countries.csv').map(row => [row.iso3, row.income_level]));
const all = await records('facts');
const added = all.filter(({ indicator, category }) => indicator === 'sector_value_added' && category);
const jobs = new Map();
const surveyed = new Set();
for (const { iso3, category, value, method_id: method } of all.filter(({ indicator }) => indicator === 'employment_by_sector')) {
  (jobs.get(iso3) ?? jobs.set(iso3, new Map()).get(iso3)).set(category, Number(value));
  if (method === 'm_sector_split_own') {
    surveyed.add(iso3);
  }
}

/** What a worker adds in each kind of business, and what the kind adds, in the middle of the countries with accounts of their own. */
const perWorker = {};
const usual = {};
for (const kind of SECTIONS.flat().concat('mining', 'utilities', 'info_comms', 'real_estate', 'admin_support', 'public_admin', 'education')) {
  const rows = added.filter(({ category, source_id: from }) => category === kind && (from === 'eurostat_nama' || from === 'oecd_nasu'));
  const measured = rows.filter(({ quality }) => quality === 'measured');
  const used = measured.length > 0 ? measured : rows;
  perWorker[kind] = median(used.map(({ iso3, value }) => Number(value) / (jobs.get(iso3)?.get(kind) ?? NaN)).filter(one => Number.isFinite(one) && one > 0));
  usual[kind] = median(used.map(({ value }) => Number(value)).filter(one => one > 0));
}

function few(iso3, kind) {
  const section = SECTIONS.find(kinds => kinds.includes(kind));
  const peopleOf = where => section.reduce((sum, one) => sum + (jobs.get(where).get(one) ?? 0), 0);
  const similar = [...surveyed].filter(other => other !== iso3 && income.get(other) === income.get(iso3) && peopleOf(other) > 0);
  return fewPeople({
    surveys: surveysOf(iso3).map(survey => ({ year: survey.year, part: partIn(survey, kind, section) })).filter(({ part }) => part !== undefined),
    similar: similar.map(other => (jobs.get(other).get(kind) ?? 0) / peopleOf(other)),
    section: peopleOf(iso3),
    smallest: Math.min(...[...jobs.get(iso3).values()].filter(share => share > 0)),
  });
}

const sums = new Map();
for (const row of added.filter(({ method_id: method }) => SPLIT.has(method))) {
  const key = `${row.iso3}|${row.locator}`;
  (sums.get(key) ?? sums.set(key, []).get(key)).push(row);
}
const facts = [];
const checks = [];
const lines = [];
const left = [];
for (const rows of sums.values()) {
  const [{ iso3 }] = rows;
  const people = jobs.get(iso3);
  if (!people || SCRAMBLED.has(iso3) || rows.some(({ note }) => new RegExp(DONE).test(note)) || !rows.some(({ category }) => people.get(category) === 0)) {
    continue;
  }
  const sum = rows.reduce((total, { value }) => total + Number(value), 0);
  const share = weights => weights.map(one => (sum * one) / weights.reduce((a, b) => a + b, 0));
  const old = share(rows.map(({ category: kind }) => (people.get(kind) > 0 ? people.get(kind) * perWorker[kind] : usual[kind])));
  if (old.some((value, k) => Math.abs(value / Number(rows[k].value) - 1) > 0.001)) {
    // For some countries the OECD's trade tables say how factories divide. That is better than people, and stays.
    if (rows.every(({ category }) => category.startsWith('mfg_'))) {
      left.push(iso3);
      continue;
    }
    throw new Error(`${iso3} ${rows.map(({ category }, k) => `${category} ${rows[k].value} ${old[k].toPrecision(5)}`).join(', ')}: not split the way we thought`);
  }
  const found = rows.map(({ category: kind }) => (people.get(kind) === 0 ? few(iso3, kind) : undefined));
  share(rows.map(({ category: kind }, k) => (found[k]?.people ?? people.get(kind)) * perWorker[kind])).forEach((value, k) => {
    const row = rows[k];
    facts.push({ ...row, value: String(Number(value.toPrecision(5))), note: found[k] ? `${row.note} ${fewNote(found[k])}` : row.note });
    checks.push({
      iso3,
      indicator: 'sector_value_added',
      category: row.category,
      check: 'total',
      result: 'agrees',
      checked_by: ME,
      checked_on: FETCHED,
      note: `The ${rows.length} kinds of business of this sum still add up to ${(100 * sum).toFixed(2)}% of GDP, as published. Only their parts in it changed`,
    });
    if (found[k]) {
      lines.push(`${iso3} ${row.category} ${(100 * row.value).toFixed(2)} -> ${(100 * value).toFixed(2)}% of GDP, ${found[k].by}, ${(1000 * found[k].people).toFixed(2)} of 1,000`);
    }
  });
}
const touched = new Set(facts.map(({ iso3, category }) => `${iso3}|${category}`));
const TOLD = 'Where the newest labour survey finds nobody in a kind of business, its older surveys count too. If none of them finds anybody, we take no more than half of the smallest kind that the survey does count. If there is only one survey and nearly every country with a similar income has people there, we take their part of the section.';
const BEFORE = 'Where we have no count of the workers, the usual size of each kind counts instead.';
const methods = (await records('methods'))
  .filter(({ method_id: method, explanation }) => SPLIT.has(method) && !explanation.includes(TOLD))
  .map(method => {
    if (!method.explanation.includes(BEFORE)) {
      throw new Error(`${method.method_id} has another text than we thought`);
    }
    // A new row: what records() gives is the model itself, and a change in it would go unseen.
    return { ...method, explanation: method.explanation.replace(BEFORE, () => `${BEFORE} ${TOLD}`) };
  });
if (facts.length > 0 || methods.length > 0) {
  await keep({ by: ME, mine: ({ iso3, indicator, category }) => indicator === 'sector_value_added' && touched.has(`${iso3}|${category}`), facts, checks, methods });
}
console.log(`${FETCHED}: ${lines.length} kinds of business in ${new Set(lines.map(line => line.slice(0, 3))).size} countries. Factories divided by trade tables: ${left.join(' ')}\n${lines.join('\n')}`);
