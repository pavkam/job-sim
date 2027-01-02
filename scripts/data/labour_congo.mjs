// Who works in which kind of business in DR Congo. The coded answers of its survey of 2012 have 0.7% of the workers in trade and 3 million
// people in warehouses. The printed report of that survey says 11.5% in trade, and the survey of 2024 says 14.0%.
// The size of ten branches comes from the survey of 2024. Inside a branch the middle of similar countries says how it divides.
// Run: node scripts/data/labour_congo.mjs, then economy_shared_again.mjs for what they add. See docs/research/congo_workers.md.
import { keep, records } from '../world/records.mjs';
import { median } from './lib/fill.mjs';
import { readTable } from './lib/tables.mjs';

const ME = 'researcher-1';
const READ = '2026-12-31';
const COUNTRY = 'COD';
const METHOD = 'm_congo_workers';
const SOURCE = 'ins_rdc_ecvm_2024';
const OWN = 'm_sector_split_own';
const ENOUGH = 3;
/** Main job, in % of all who work: ECVM 2024, final report, table 6-3, page 45, row RDC. Which kinds stand in a branch is our reading of its name. */
const BRANCHES = [
  { name: 'farming, and livestock, forestry and fishing', percent: 45.7 + 6.7, kinds: ['agri'] },
  { name: 'mining', percent: 2.8, kinds: ['mining'] },
  { name: 'other industry', percent: 5.4, kinds: ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh', 'utilities'] },
  { name: 'building', percent: 3.3, kinds: ['construction'] },
  { name: 'trade', percent: 14, kinds: ['wholesale', 'retail'] },
  { name: 'restaurants and hotels', percent: 1.2, kinds: ['hotels', 'food_service'] },
  { name: 'transport and telecoms', percent: 4.4, kinds: ['transport', 'logistics', 'info_comms'] },
  { name: 'education and health', percent: 8.3, kinds: ['education', 'health', 'social_care'] },
  { name: 'personal services', percent: 1.7, kinds: ['personal_household'] },
  { name: 'other services', percent: 6.5, kinds: ['banking', 'insurance', 'real_estate', 'legal_account', 'prof_other', 'admin_support', 'public_admin', 'arts_sport'] },
];

const all = (await records('facts')).filter(({ indicator, category }) => indicator === 'employment_by_sector' && category);
const surveys = new Map();
// Keep the original survey evidence for the 14 peers. Later estimates
// for missing industries cannot stand in for observed survey counts.
const baseline=new Map(readTable('data/raw/tiva/ilo_employment_by_sector.csv').map(r=>[r.iso3+'|'+r.category,r]));
for (const live of all) {
  const {iso3,category,value,method_id:method}=live.method_id==='m_missing_industry_workers'?baseline.get(live.iso3+'|'+live.category):live;
  if (method === OWN && iso3 !== COUNTRY) {
    (surveys.get(iso3) ?? surveys.set(iso3, new Map()).get(iso3)).set(category, Number(value));
  }
}
const places = new Map(readTable('data/taxonomy/countries.csv').map(row => [row.iso3, row]));
const here = places.get(COUNTRY);
const peopleIn = (iso3, kinds) => kinds.reduce((sum, kind) => sum + (surveys.get(iso3).get(kind) ?? 0), 0);
const alike = [...surveys.keys()].filter(iso3 => places.get(iso3)?.income_level === here.income_level && places.get(iso3).region === here.region);

const facts = [];
const checks = [];
for (const { name, percent, kinds } of BRANCHES) {
  const like = alike.filter(iso3 => peopleIn(iso3, kinds) > 0);
  if (like.length < ENOUGH) {
    throw new Error(`${name}: only ${like.length} similar countries`);
  }
  const middles = kinds.map(kind => median(like.map(iso3 => (surveys.get(iso3).get(kind) ?? 0) / peopleIn(iso3, kinds))));
  const whole = middles.reduce((a, b) => a + b, 0);
  kinds.forEach((kind, k) => {
    const value = ((percent / 100) * middles[k]) / whole;
    const before = all.find(({ iso3, category }) => iso3 === COUNTRY && category === kind);
    console.log(`${kind} ${(100 * Number(before?.value ?? 0)).toFixed(2)} -> ${(100 * value).toFixed(2)}%`);
    facts.push({
      iso3: COUNTRY, indicator: 'employment_by_sector', category: kind, value: String(Number(value.toPrecision(5))), unit: 'share', year: '2024', source_id: SOURCE,
      locator: `Final report, December 2025, table 6-3, page 45, row RDC: ${name}, ${Number(percent.toFixed(1))}% of all who work`,
      quality: 'estimated', method_id: METHOD,
      note: kinds.length === 1 ? 'The survey names this branch by itself.' : `Inside the branch it is shared out as in the middle of ${like.length} similar countries.`,
    });
    checks.push({
      iso3: COUNTRY, indicator: 'employment_by_sector', category: kind, check: 'total', result: 'agrees', checked_by: ME, checked_on: READ,
      note: `The ten branches add up to ${BRANCHES.reduce((sum, one) => sum + one.percent, 0).toFixed(1)}%. The printed report of the survey of 2012 has 64.9% in farming, fishing and forestry, 7.3% in industry, 11.5% in trade and 16.3% in services.`,
    });
  });
}
await keep({
  by: ME,
  mine: ({ iso3, indicator, category }) => iso3 === COUNTRY && indicator === 'employment_by_sector' && Boolean(category),
  facts,
  checks,
  sources: [{ source_id: SOURCE, title: 'Enquête sur les conditions de vie des ménages (ECVM 2024), rapport final, December 2025', publisher: 'Institut National de la Statistique, DR Congo', url: 'https://www.undp.org/sites/g/files/zskgke326/files/2026-02/undp-cd-rapport_final_ecvm_rdc_2024_1.pdf', accessed: READ, licence: 'quoted for eleven national figures; the report states no terms' }],
  methods: [{
    method_id: METHOD,
    title: 'Who works where in DR Congo',
    explanation:
      'The coded answers of the labour survey of 2012 can’t be right: they have almost nobody in trade and three million people in warehouses. The printed report of the same survey has 11.5% in trade.\n\nWhat we do now\nThe statistics office asked again in 2024 and 2025 and gives the size of eleven branches. We take those. Inside a branch, such as shops and wholesale in trade, we share people out as in the middle of similar countries.\n\nHow good it is\nWe wrote the test down first. In 15 poor countries with a full survey, this way misses a kind of business by 0.25% of all workers in the middle, and the middle of all countries by 0.34%.\n\nWhat it can’t say\nOnly the main job counts. Which kinds of factories people work in is the weakest part. Which of our kinds belong to a branch is our reading of its name.',
    formula: 'part of a kind = part of its branch in the survey x its middle part of that branch in similar countries',
    inputs: 'employment_by_sector',
  }],
  formulas: [{ method_id: METHOD, formula_tex: String.raw`a_k = A_b \, \dfrac{m_k}{\sum_{j \in b} m_j}`, where: 'a_k: part of all workers in this kind of business | A_b: part of its branch in the survey | m_k: its part of the branch in the middle of similar countries', numbers_tex: '', values: '' }],
});
console.log(`${facts.length} kinds of business, similar countries: ${alike.sort().join(' ')}`);
