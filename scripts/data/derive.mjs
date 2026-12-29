// npm run derive: every data script that only calculates from files in the repository, in the order they depend on
// each other, without internet (task 385). A second run must change nothing: git diff stays empty.
// Left out, because they download or read data/raw (not in Git): every economy_* reader of a source (among them
// economy_sut, economy_wiod, economy_sector_inputs and economy_sector_households, which must run in that order before
// this), economy_explain, economy_checks, economy_sources, economy_household_debt, society.ts (its gap fills sit among
// downloads), support.ts, and the labour_* readers of sources (labour_facts .. labour_health_pay). Run those by hand when a source changes, then this.
import { execFileSync } from 'node:child_process';

const ORDER = [
  // economy: trade scaled to the national totals, then gap fills; fill reads band_fill only to see what needs no fill
  'economy_trade_scale.mjs',
  'economy_fill.mjs',
  'economy_band_fill.mjs',
  'economy_fill.mjs',
  // labour figures built on the economy
  'labour_gdp_groups.mjs',
  'labour_spending_groups.mjs',
  'labour_income_sources.mjs',
  'labour_explain.mjs',
  'society_explain.mjs',
  // the world rows and Taiwan last: they read all of the above
  'world.ts',
];

for (const script of ORDER) {
  console.log('derive:', script);
  execFileSync('node', ['scripts/data/' + script], {
    stdio: ['ignore', 'ignore', 'inherit'],
    env: { ...process.env, http_proxy: 'http://127.0.0.1:9', https_proxy: 'http://127.0.0.1:9', HTTPS_PROXY: 'http://127.0.0.1:9' },
  });
}
console.log('derive: done. Check with git diff that a second run changes nothing.');
