/**
 * Names every number in model/ that was worked out from other numbers in model/ and no longer follows from them, since one of those has
 * changed. The scripts below read nothing but our own records. Each runs here on the records of today, in a process of its own, and writes nothing.
 *
 *   node scripts/data/stale.mjs                all of them, two to three minutes
 *   node scripts/data/stale.mjs --since main   only those that read or make something that this branch has changed
 *   node scripts/data/stale.mjs migrants_home  only this one
 *
 * To put a table right, run its script, then npm run data. A new script that works only with our own records gets a line here.
 */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { SECTIONS } from '../../model/bridge.ts';
import { compare } from '../world/records.mjs';

/** What each reads and what it makes. Those that follow from each other stand in the order in which they have to run. */
export const DERIVED = {
  temporary_refresh: { reads: 'employment_by_sector group_by_sector temporary_share', makes: 'temporary_share_by_group' },
  economy_shared_again: { reads: 'employment_by_sector sector_value_added', makes: 'sector_value_added' },
  labour_gdp_groups: {
    reads: 'employment employment_by_group pay_by_group gdp sector_value_added employment_by_sector group_by_sector',
    makes: 'pay_share_by_group gdp_share_by_group',
  },
  labour_spending_groups: {
    reads: 'employment_by_group pay_by_group income_share_by_band consumption_share_by_band pay_share_by_group gdp_share_by_group',
    makes: 'consumption_share_by_group investment_share_by_group',
  },
  economy_band_fill: {
    reads: 'income_share_by_band',
    makes: 'wealth_share_by_band tax_share_by_band income_source_by_band',
  },
  labour_income_sources: {
    reads: 'employment pay_by_group income_share_by_band income_source_by_band',
    makes: 'income_source_by_group',
  },
  labour_job_finding: { reads: 'long_term_unemployed_share', makes: 'job_finding_rate' },
  migrants_home: {
    reads: 'population migrant_origin unemployment_rate average_pay gdp gdp_ppp',
    makes: 'origin_pay origin_job_chance',
  },
  capital_cost_fill: { reads: 'investment', makes: 'company_capital_borrowed profit_tax_rate new_capital_tax' },
  owners_wealth: { reads: '', makes: 'equity_price_per_profit' },
  economy_policy_rate_abroad: {
    reads: 'workforce gdp exports imports monetary_regime policy_rate anchor_currency',
    makes: 'policy_rate_abroad',
  },
  economy_trade_scale: { reads: 'exports', makes: 'exports_to' },
  empty_offices: { reads: 'gdp', makes: 'office_vacancy' },
};
const SHOWN = 5;
const SELF = fileURLToPath(import.meta.url);

const git = (...args) => {
  const { stdout, stderr, status } = spawnSync('git', args, { encoding: 'utf8', maxBuffer: 1e9 });
  if (status !== 0) {
    throw new Error(stderr);
  }
  return stdout;
};
/** Where each fact stands in model/: gdp_share_by_group is gdpShare of jobs, so jobs/gdpShare.ts or a line gdpShare in a country. */
const PLACES = new Map(
  Object.entries(SECTIONS).flatMap(([section, facts]) => Object.entries(facts).map(([fact, id]) => [id, { path: `/${section}/${fact}.ts`, fact }])),
);
// What ties two countries and what belongs to a currency stand elsewhere.
PLACES.set('exports_to', { path: '/links/', fact: 'sellsTo' });
for (const [id, fact] of [['monetary_regime', 'kind'], ['policy_rate', 'rate'], ['anchor_currency', 'heldOnTo']]) {
  PLACES.set(id, { path: 'model/money/', fact });
}

/** The scripts that read or make something that differs from another branch, or have changed themselves. Rather one too many. */
function touchedSince(branch) {
  const files = git('diff', '--name-only', branch, '--', 'model', 'scripts/data', 'data/taxonomy').split('\n').filter(Boolean);
  const words = new Set(git('diff', branch, '--', 'model/countries', 'model/series', 'model/world.ts').match(/[A-Za-z]\w*/g));
  const isTouched = id => {
    const place = PLACES.get(id);
    if (!place) {
      throw new Error(`Say in PLACES where ${id} stands in model/`);
    }
    return words.has(place.fact) || files.some(path => path.includes(place.path));
  };
  return Object.keys(DERIVED).filter(
    script =>
      files.some(path => path.startsWith('data/taxonomy/') || path.startsWith('model/kit/taxonomy/') || path === `scripts/data/${script}.mjs`) ||
      Object.values(DERIVED[script]).some(ids => ids.split(' ').filter(Boolean).some(isTouched)),
  );
}

/** These scripts and all that work with what they make, in the order in which they have to run. */
function withFollowers(scripts) {
  const all = new Set(scripts);
  for (const [script, { reads }] of Object.entries(DERIVED)) {
    if ([...all].some(before => DERIVED[before].makes.split(' ').some(id => reads.split(' ').includes(id)))) {
      all.add(script);
    }
  }
  return Object.keys(DERIVED).filter(script => all.has(script));
}

/** What one script would make of the records of today. */
async function look(script) {
  compare.on = true;
  // What a script says about its work isn't wanted here.
  const { log } = console;
  Object.assign(console, { log: () => {}, warn: () => {}, table: () => {} });
  await import(`./${script}.mjs`);
  const { found } = compare;
  log(`${script}: ${found.length === 0 ? 'follows' : `${found.length} numbers are out of date`}`);
  for (const { id, was, is } of found.slice(0, SHOWN)) {
    log(`  ${id} is ${was}, and the records of today make it ${is ?? 'nothing'}`);
  }
  process.exitCode = found.length === 0 ? 0 : 1;
}

if (process.argv[1] === SELF) {
  const [first = '', second] = process.argv.slice(2);
  if (first === '--one') {
    await look(second);
  } else {
    const scripts = first === '--since' ? touchedSince(second) : Object.keys(DERIVED).filter(name => name.includes(first));
    const stale = scripts.filter(script => spawnSync(process.execPath, [SELF, '--one', script], { stdio: 'inherit' }).status !== 0);
    if (stale.length > 0) {
      console.log(`Run in this order, then npm run data: ${withFollowers(stale).map(name => `node scripts/data/${name}.mjs`).join(', ')}`);
      process.exitCode = 1;
    }
  }
}
