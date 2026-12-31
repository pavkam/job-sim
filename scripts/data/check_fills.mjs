// Our guesses for countries without a number, worked out again by somebody who had not made them. A guess follows a rule that the app shows, such as
// the middle of similar countries. This asks one thing only: does the rule, applied to the numbers that stand in the model today, give the number that
// stands there? It finds slips, and guesses that stayed behind when the numbers under them changed. It can't say whether the guess is a good one.
// It shares no code with the scripts that made them (scripts/data/lib/fill.mjs and others). Writes checks, no facts.
// Run: node scripts/data/check_fills.mjs (DRY=1 writes nothing)
import { keep, records } from '../world/records.mjs';
import { readTable } from './lib/tables.mjs';

const WHO = 'researcher-2';
const READ = '2026-12-31';
const NOTE = 'Worked out again by its own rule from the numbers of today, with other code. This says that the sum is right, not that the guess is';
const WORLD = 'WLD';
const LEVELS = ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income'];
const places = new Map(readTable('data/taxonomy/countries.csv').map((row) => [row.iso3, { region: row.region, level: LEVELS.indexOf(row.income_level) }]));

const facts = await records('facts');
const group = (rows, idOf) => {
  const groups = new Map();
  for (const row of rows) {
    const id = idOf(row);
    (groups.get(id) ?? groups.set(id, []).get(id)).push(row);
  }
  return groups;
};
const byKind = group(facts, (f) => f.indicator + '|' + f.category);
const byFact = new Map(facts.map((f) => [[f.iso3, f.indicator, f.category].join('|'), Number(f.value)]));

const middle = (rows) => {
  const values = rows.map((f) => Number(f.value)).sort((a, b) => a - b);
  return (values[Math.floor((values.length - 1) / 2)] + values[Math.ceil((values.length - 1) / 2)]) / 2;
};
/** The other countries that have a number of their own. */
const others = ({ iso3, indicator, category }, isOwn) => byKind.get(indicator + '|' + category).filter((f) => f.iso3 !== iso3 && f.iso3 !== WORLD && isOwn(f));
const isPublished = (f) => f.quality !== 'estimated';
const sameLevel = (iso3) => (f) => places.get(f.iso3).level === places.get(iso3).level;

/** Guesses from other countries. A rule of our own that isn't one of these counts as a number of the country, for example pay from its accounts. */
const FROM_OTHERS = new Set(['m_fill_median', 'm_highest_of_similar', 'm_kind_pay_world']);
/** Two tables are filled from fewer numbers than the country rule would allow. The place of each record says so. */
const NARROWER = { consumption_import_share: (f) => f.method_id === 'm_consumption_import_figaro' };
/** Same region and income, else same income, else the incomes next to it, else all: the first that has four countries. */
function similar(fact) {
  const own = NARROWER[fact.indicator] ?? ((f) => !FROM_OTHERS.has(f.method_id));
  const pool = others(fact, own);
  const here = places.get(fact.iso3);
  if (fact.iso3 === WORLD || here.level < 0) {
    return pool;
  }
  const steps = [(there) => there.level === here.level && there.region === here.region, (there) => there.level === here.level, (there) => there.level >= 0 && Math.abs(there.level - here.level) <= 1];
  return steps.map((isNear) => pool.filter((f) => isNear(places.get(f.iso3)))).find((near) => near.length >= 4) ?? pool;
}
const BUYERS = ['homes_new', 'homes_renovation', 'business', 'state'];
/** Who pays for building: the middle of the same income level, or of the upper-middle one where fewer than three were read. */
function buyer(fact) {
  const pool = others(fact, (f) => f.method_id !== fact.method_id);
  const near = pool.filter(sameLevel(fact.iso3));
  if (fact.iso3 === WORLD) {
    return middle(pool);
  }
  return middle(near.length >= 3 ? near : pool.filter((f) => places.get(f.iso3).level === LEVELS.indexOf('Upper-middle income')));
}
const RULES = {
  m_fill_median: (fact) => middle(similar(fact)),
  m_capital_fill: (fact) => middle(others(fact, isPublished)),
  m_banks_fill: (fact) => {
    const pool = others(fact, fact.indicator === 'bank_loans_companies' ? (f) => f.method_id !== fact.method_id : isPublished);
    const near = fact.iso3 === WORLD ? pool : pool.filter(sameLevel(fact.iso3));
    return middle(near.length >= 3 ? near : pool);
  },
  m_eating_out_cheap_fill: ({ indicator, category }) => (byFact.get('USA|' + indicator + '|' + category) + byFact.get('GBR|' + indicator + '|' + category)) / 2,
  m_construction_share_fill: (fact) => buyer(fact) / BUYERS.reduce((sum, category) => sum + buyer({ ...fact, category }), 0),
  m_investment_share_by_group: ({ iso3, category }) => byFact.get([iso3, 'gdp_share_by_group', category].join('|')),
};

/** What others entered, by the scripts that did. The tables by income band and what each kind of business adds are left out: some are our own work. */
const LOOKED_AT = new Set([
  'temporary_share', 'temporary_months', 'notice_months', 'severance_months', 'slump_months', 'sector_pay_share', 'sector_self_employed_share', 'capital_per_value_added', 'business_capital_to_gdp',
  'eating_out_cheap_share_by_band', 'dwellings_stock', 'dwellings_wear', 'company_cash', 'bank_capital_to_assets', 'bank_capital_to_risk_assets', 'bank_loans_companies', 'lending_rate_companies',
  'equity_price_per_profit', 'owners_ask_for_risk', 'company_capital_borrowed', 'profit_tax_rate', 'consumption_import_share', 'construction_share_by_buyer', 'investment_share_by_group',
  'state_investment_share_gdp', 'wear_without_homes', 'households_short_of_money',
]);
// Nobody looks a second time at a number that they entered. Where we are named on a record for another reason, we leave it out too.
const entered = new Set((await records('checks')).filter((c) => c.checked_by === WHO && !c.note.startsWith(NOTE.slice(0, 40))).map((c) => [c.iso3, c.indicator, c.category].join('|')));
const checks = [];
const tally = {};
for (const fact of facts) {
  const rule = RULES[fact.method_id];
  if (!rule || !LOOKED_AT.has(fact.indicator) || fact.quality !== 'estimated' || entered.has([fact.iso3, fact.indicator, fact.category].join('|'))) {
    continue;
  }
  const value = Number(fact.value);
  const again = rule(fact);
  // Room for the rounding of the numbers that it was made from
  const agrees = Math.abs(again - value) <= Math.max(0.0006, 0.006 * Math.abs(value));
  const row = (tally[fact.method_id + ' ' + fact.indicator] ??= { all: 0, apart: [] });
  row.all += 1;
  if (!agrees) {
    row.apart.push([fact.iso3, fact.category, value, 'again', Number(again.toPrecision(4)), '[' + fact.locator.slice(0, 80) + ']'].join(' '));
  }
  checks.push({
    iso3: fact.iso3, indicator: fact.indicator, category: fact.category, check: 'recalculated', second_source_id: '', second_value: Number.isFinite(again) ? String(Number(again.toPrecision(4))) : '', second_year: '', compared_value: '',
    difference_pct: value === 0 ? '' : ((100 * (again - value)) / value).toFixed(1), result: agrees ? 'agrees' : 'differs_open', checked_by: WHO, checked_on: READ, note: agrees ? NOTE : 'Its own rule gives another number from the numbers of today',
  });
}
for (const [name, { all, apart }] of Object.entries(tally)) {
  console.log(name + ': ' + (all - apart.length) + ' of ' + all + ' the same' + (apart.length > 0 ? '\n  ' + apart.slice(0, 5).join('\n  ') : ''));
}
console.log(checks.length + ' guesses, ' + checks.filter(({ result }) => result === 'agrees').length + ' come out the same');
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
