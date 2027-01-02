// Value added in countries whose workers were counted anew where they work, after a published sum had been shared out by those who live there.
// Luxembourg: half of its workers come from abroad every day. Each sum is shared again by the workers of today times what one of them adds
// elsewhere, as economy_sectors_un.mjs does. Every published sum stays as it is. See docs/research/few_people.md.
// Mining and utilities use the same resource rents as the original split, with the new workplace counts.
// Run after economy_food_factories.mjs: node scripts/data/economy_shared_again.mjs. A second run finds nothing to do.
import { miningAndPower, miningRents } from './lib/mining-balance.ts';
import { keep, records } from '../world/records.mjs';
import { middleOf, tells } from './lib/per-worker.mjs';

const ME = 'lead';
const DONE_ON = '2027-01-02';
const SHARED = new Set(['m_sector_accounts', 'm_sector_un']);
const FACTORIES = 'm_food_factories';
const FOOD = 'mfg_food';
const COUNTED = new Set(['m_jobs_workplace_split', 'm_congo_workers']);

const all = await records('facts');
const added = all.filter(({ indicator, category }) => indicator === 'sector_value_added' && category);
const jobs = new Map();
const counted = new Set();
for (const { iso3, category, value, method_id: method } of all.filter(({ indicator }) => indicator === 'employment_by_sector')) {
  (jobs.get(iso3) ?? jobs.set(iso3, new Map()).get(iso3)).set(category, Number(value));
  if (COUNTED.has(method)) {
    counted.add(iso3);
  }
}
/** What a worker adds in this kind of business, in the middle of the countries that publish it. */
const worker = kind => {
  const rows = added.filter(row => row.category === kind && ['eurostat_nama', 'oecd_nasu'].includes(row.source_id) && tells(row));
  return middleOf(rows, iso3 => jobs.get(iso3)?.get(kind)).worker;
};

const sums = new Map();
for (const row of added.filter(({ iso3, method_id: method, category }) => counted.has(iso3) && (SHARED.has(method) || (method === FACTORIES && category !== FOOD)))) {
  const key = `${row.iso3}|${row.method_id === FACTORIES ? FACTORIES : row.locator}`;
  (sums.get(key) ?? sums.set(key, []).get(key)).push(row);
}
const facts = [];
const checks = [];
for (const rows of [...sums.values()].filter(rows => rows.length > 1)) {
  const [{ iso3 }] = rows;
  const people = rows.map(({ category }) => jobs.get(iso3).get(category));
  if (people.some(one => !(one > 0))) {
    throw new Error(`${iso3}: no workers in ${rows.map(({ category }) => category).join(', ')}`);
  }
  const sum = rows.reduce((total, { value }) => total + Number(value), 0);
  const weights = rows.map(({ category }, k) => people[k] * worker(category));
  const mining=rows.findIndex(r=>r.category==='mining');
  const power=rows.findIndex(r=>r.category==='utilities');
  let note;
  if(mining!==-1) {
    const rent=miningRents[iso3];
    if(rows.length!==2 || power<0 || !rent) {throw new Error(iso3+' needs a documented resource split');}
    const utilityEstimate=weights[power];
    [weights[mining],weights[power]]=miningAndPower(sum,rent,weights[mining],utilityEstimate);
    const cut=sum/(weights[mining]+weights[power]);
    note='The published branch covers mining and utilities together. The World Bank estimate for oil, gas, coal and ores averaged '+(100*rent.v).toFixed(3)+'% of GDP in '+rent.from+'–'+rent.to+'. At current employment, utilities alone would normally add '+(100*utilityEstimate).toFixed(3)+'% of GDP. '+(cut<0.999999?'Both estimates are scaled to '+(100*cut).toFixed(1)+'% to fit the published branch.':'Mining takes the remainder because resource rents exceed 1% of GDP.');
  }
  const whole = weights.reduce((a, b) => a + b, 0);
  // A change in one component has to come out of the others. Never drop
  // a balancing change just because it is small compared with that component.
  const values = weights.map(weight => (sum * weight) / whole);
  if (rows.every((row, k) => Math.abs(values[k] - Number(row.value)) <= Math.abs(Number(row.value)) * 0.001)) {continue;}
  if (Math.abs(values.reduce((a,b) => a+b, 0) - sum) > 1e-12) {throw new Error(iso3 + ' changed total');}
  rows.forEach((row, k) => {
    const value = values[k];
    console.log(`${iso3} ${row.category} ${(100 * row.value).toFixed(2)} -> ${(100 * value).toFixed(2)}% of GDP`);
    facts.push({ ...row, value: String(value), note: note ?? row.note.replace(/ Nobody counted the workers.*$/s, '') });
    checks.push({ iso3, indicator: 'sector_value_added', category: row.category, check: 'total', result: 'agrees', checked_by: ME, checked_on: DONE_ON, note: `The ${rows.length} kinds of business of this sum still add up to ${(100 * sum).toFixed(2)}% of GDP. Shared again by the workers as they are counted now` });
  });
}
const touched = new Set(facts.map(({ iso3, category }) => `${iso3}|${category}`));
if (facts.length > 0) {
  await keep({ by: ME, mine: ({ iso3, indicator, category }) => indicator === 'sector_value_added' && touched.has(`${iso3}|${category}`), facts, checks });
}
console.log(`${facts.length} numbers in ${new Set(facts.map(({ iso3 }) => iso3)).size} countries`);
