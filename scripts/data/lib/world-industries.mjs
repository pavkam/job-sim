// The UN main aggregates use ISIC Rev. 3. Detailed domestic accounts use Rev. 4.
import assert from 'node:assert/strict';
export const BRANCH = {
  A: { sectors: ['agri'], un: 'farming, forestry and fishing', isic: 'A-B' },
  BE: { sectors: ['mining', 'utilities'], un: 'mining and utilities', isic: 'C-E less D' },
  D: {
    sectors: ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'],
    un: 'manufacturing',
    isic: 'D',
  },
  F: { sectors: ['construction'], un: 'construction', isic: 'F' },
  GH: {
    sectors: ['wholesale', 'retail', 'hotels', 'food_service'],
    un: 'trade, hotels and restaurants',
    isic: 'G-H',
  },
  I: {
    sectors: ['transport', 'logistics', 'info_comms'],
    un: 'transport and communication',
    isic: 'I',
  },
  JP: {
    sectors: [
      'banking',
      'insurance',
      'real_estate',
      'legal_account',
      'prof_other',
      'admin_support',
      'public_admin',
      'education',
      'health',
      'social_care',
      'arts_sport',
      'personal_household',
    ],
    un: 'all other services',
    isic: 'J-P',
  },
};
export const sectors = Object.values(BRANCH).flatMap(b => b.sectors);
const sum = list => list.reduce((a, b) => a + b, 0);

export function branchAmounts(v) {
  const amount = {
    A: v.va_agri,
    BE: v.va_mining_mfg_utilities - v.va_manufacturing,
    D: v.va_manufacturing,
    F: v.va_construction,
    GH: v.va_trade_hotels,
    I: v.va_transport_comms,
    JP: v.va_other,
  };
  assert(
    Object.values(amount).every(x => Number.isFinite(x) && x >= 0),
    'Check missing or negative UN branch',
  );
  return amount;
}

// The same complete-country pool for all the industries, excluding the world.
// A reported zero or loss is still data. An omitted share is not.
export function withinBranches(totals, countries) {
  assert(totals.gdp > 0 && Number.isFinite(totals.gdp));
  const branch = branchAmounts(totals);
  const used = [],
    noIncome = [],
    incomplete = [];
  for (const c of countries) {
    if (c.iso3 === 'WLD') {continue;}
    if (!Number.isFinite(c.gdp) || c.gdp <= 0) {
      noIncome.push(c.iso3);
      continue;
    }
    if (sectors.some(k => !Number.isFinite(c.shares[k]))) {
      incomplete.push(c.iso3);
      continue;
    }
    used.push(c);
  }
  assert(
    used.length && used.length === new Set(used.map(c => c.iso3)).size,
    'Empty or duplicate country pool',
  );
  const gdp = sum(used.map(r => r.gdp));
  const weights = Object.fromEntries(
    sectors.map(s => [s, sum(used.map(c => c.gdp * c.shares[s]))]),
  );
  const results = [];
  for (const [key, { sectors: kinds, un, isic }] of Object.entries(BRANCH)) {
    const denominator = sum(kinds.map(s => weights[s]));
    const target = branch[key] / totals.gdp;
    assert(denominator > 0 && Number.isFinite(denominator), 'No allocation base for ' + un);
    const part = kinds.map(category => {
      const relative = weights[category] / denominator;
      assert(relative >= 0 && relative <= 1, category + ' cannot be allocated');
      return {
        category,
        un,
        isic,
        alone: kinds.length === 1,
        target,
        domestic: weights[category] / gdp,
        relative,
        value: target * relative,
      };
    });
    assert(Math.abs(sum(part.map(r => r.value)) - target) < 1e-12, un + ' failed reconciliation');
    results.push(...part);
  }
  assert(results.length === 28 && new Set(results.map(r => r.category)).size === 28);
  return { results, used, noIncome, incomplete, gdp };
}

/** Country ratios are only comparable with the right denominator for each series.
 * Empty or zero denominators do not count toward the stated sample. */
export function combine(ratios, digits) {
  const included = ratios.filter(
    r => Number.isFinite(r.value) && Number.isFinite(r.weight) && r.weight > 0,
  );
  const total = sum(included.map(r => r.weight));
  assert(total > 0 && Number.isFinite(total), 'Missing weights');
  const value = sum(included.map(r => r.value * r.weight)) / total;
  assert(Number.isFinite(value));
  return { value: Number(value.toPrecision(digits)), count: included.length, total };
}
