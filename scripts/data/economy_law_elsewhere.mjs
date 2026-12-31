// Law and accounting firms in countries that publish only a wider sum, such as all professional services.
// economy_sectors_un.mjs shares that sum by people times what one of them adds elsewhere, and for these firms it asked six countries.
// Now the 27 that Eurostat's business statistics tell apart count too (lib/per-worker.mjs). Each published sum stays as it is.
// Run: node scripts/data/economy_law_elsewhere.mjs, after economy_law_firms.mjs and economy_few_people.mjs. A second run finds nothing to do.
import { keep, records } from '../world/records.mjs';
import { LAW, middleOf, tells } from './lib/per-worker.mjs';

const ME = 'researcher-1';
const FETCHED = '2026-12-31';
/** Japan has a script of its own, labour_japan.mjs. DR Congo's survey is scrambled, see economy_few_people.mjs. */
const LEFT_OUT = new Set(['JPN', 'COD']);
const SPLIT = new Set(['m_sector_accounts', 'm_sector_un']);
/** The end of a note of ours, so that a second run knows the row. */
const MARK = /, the middle of \d+ countries$/;

const all = await records('facts');
const added = all.filter(({ indicator, category }) => indicator === 'sector_value_added' && category);
const people = new Map(
  all.filter(({ indicator }) => indicator === 'employment_by_sector').map(({ iso3, category, value }) => [`${iso3}|${category}`, Number(value)]),
);
const FULL = new Set(['eurostat_nama', 'oecd_nasu']);
const kinds = Object.fromEntries(
  LAW.map(kind => {
    const rows = added.filter(({ category, source_id: from }) => category === kind && FULL.has(from));
    const peopleOf = iso3 => people.get(`${iso3}|${kind}`);
    const [before, now] = [rows.filter(({ quality }) => quality === 'measured'), rows.filter(tells)].map(some => middleOf(some, peopleOf));
    return [kind, { before, now }];
  }),
);
for (const [kind, { before, now }] of Object.entries(kinds)) {
  console.log(`${kind}: a worker adds ${before.worker.toFixed(3)} from ${before.countries} countries, now ${now.worker.toFixed(3)} from ${now.countries}. Of GDP ${before.size.toFixed(4)}, now ${now.size.toFixed(4)}`);
}

/** Whether a sum was split by workers, or by the usual size of each kind because nobody had counted workers. The numbers tell. */
function splitBy(iso3, rows) {
  const [law, others] = LAW.map(kind => rows.find(({ category }) => category === kind));
  const ratio = Number(law.value) / Number(others.value);
  const like = of => Math.abs(ratio / (of('legal_account') / of('prof_other')) - 1) < 0.002;
  if (like(kind => kinds[kind].before.size)) {
    return 'size';
  }
  if (like(kind => people.get(`${iso3}|${kind}`) * kinds[kind].before.worker) || /finds nobody here|Nobody is found here/.test(law.note)) {
    return 'worker';
  }
  throw new Error(`${iso3}: law firms ${law.value} and others ${others.value} were split in a way we don't know`);
}

const sums = new Map();
for (const row of added.filter(({ method_id: method }) => SPLIT.has(method))) {
  const key = `${row.iso3}|${row.locator}`;
  (sums.get(key) ?? sums.set(key, []).get(key)).push(row);
}
const facts = [];
const checks = [];
for (const rows of sums.values()) {
  const [{ iso3 }] = rows;
  if (LEFT_OUT.has(iso3) || !rows.some(({ category }) => LAW.includes(category)) || rows.some(({ note }) => MARK.test(note))) {
    continue;
  }
  const sum = rows.reduce((total, { value }) => total + Number(value), 0);
  const by = splitBy(iso3, rows);
  const weights = rows.map(({ category, value }) => Number(value) * (kinds[category] ? kinds[category].now[by] / kinds[category].before[by] : 1));
  const total = weights.reduce((a, b) => a + b, 0);
  rows.forEach((row, k) => {
    const its = kinds[row.category];
    const counts =
      by === 'worker' ? `One worker here counts as ${its?.now.worker.toFixed(2)} of the average one` : `Nobody counted the workers, so it counts as ${(100 * its?.now.size).toFixed(2)}% of GDP`;
    const note = its ? `${row.note} ${counts}, the middle of ${its.now.countries} countries` : row.note;
    facts.push({ ...row, value: String(Number(((sum * weights[k]) / total).toPrecision(5))), note });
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
  });
}
const touched = new Set(facts.map(({ iso3, category }) => `${iso3}|${category}`));
const old = new Map(added.map(({ iso3, category, value }) => [`${iso3}|${category}`, Number(value)]));
if (facts.length > 0) {
  await keep({ by: ME, mine: ({ iso3, indicator, category }) => indicator === 'sector_value_added' && touched.has(`${iso3}|${category}`), facts, checks });
}
const law = facts.filter(({ category }) => category === 'legal_account');
console.log(`${FETCHED}: ${law.length} countries. ${law.map(({ iso3, value }) => `${iso3} ${(100 * old.get(`${iso3}|legal_account`)).toFixed(2)} -> ${(100 * value).toFixed(2)}`).join(', ')}`);
