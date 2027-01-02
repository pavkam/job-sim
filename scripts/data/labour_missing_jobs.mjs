// Conserve the unrounded headcount within a section while admitting
// workers omitted from an industrial breakdown. See docs/research/few_people.md.
// No write unless --apply. Restore the earlier ILO shares as in checking_jobs.md.
import { gunzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
import { records, keepEach } from '../world/records.mjs';
import { fewPeople } from './lib/few-people.mjs';
import { flagFor, withinSection } from './lib/within-section.mjs';
import { readTable } from './lib/csv.mjs';
import { partIn, surveysOf } from './lib/surveys.mjs';

const indicator = 'employment_by_sector';
const valueAdded = 'sector_value_added';
const methodId = 'm_missing_industry_workers';
const id = r => r.iso3 + '/' + r.category;
const all = await records('facts');
const index = rows => new Map(rows.map(r => [id(r), r]));
const live = index(all.filter(r => r.indicator === indicator && r.iso3 !== 'WLD'));
const archive = index(
  readTable('data/raw/tiva/ilo_employment_by_sector.csv').filter(r => r.indicator === indicator),
);
const added = index(all.filter(r => r.indicator === valueAdded));
const income = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r.income_level]));
const definitions = new Map(
  readTable('data/taxonomy/sectors.csv').map(r => [r.id, r.isic4.split(';')]),
);
const sections = [
  'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh',
  'hotels food_service',
  'banking insurance',
  'legal_account prof_other',
  'health social_care',
  'transport logistics',
].map(s => s.split(' '));
const requireMatch = (ok, message) => {
  if (!ok) {
    throw new Error(message);
  }
};
const jobs = new Map(),
  surveyed = new Set();
for (const [key, current] of live) {
  const row = current.method_id === methodId ? archive.get(key) : current;
  requireMatch(row && current.year === row.year, 'Review the earlier employment file in ' + key);
  const group = jobs.get(row.iso3) ?? jobs.set(row.iso3, new Map()).get(row.iso3);
  group.set(row.category, Number(row.value));
  if (row.method_id === 'm_sector_split_own') {
    surveyed.add(row.iso3);
  }
}
const missing = [...live]
  .filter(
    ([key, r]) =>
      !jobs.get(r.iso3).get(r.category) &&
      surveyed.has(r.iso3) &&
      archive.get(key)?.method_id === 'm_sector_split_own',
  )
  .map(([key]) => archive.get(key));
requireMatch(missing.length === 78, 'Expected 78 gaps. Found ' + missing.length);
const totals = new Set();
const detailed = new Map();
for (const line of gunzipSync(readFileSync('data/raw/law_firms/ec2.csv.gz'))
  .toString()
  .split(/\r?\n/)) {
  if (!line.includes(',SEX_T,EC2_ISIC4_')) {
    continue;
  }
  const [iso, source, series, sex, code, year, value, status] = line.split(',');
  if (sex !== 'SEX_T' || series !== 'EMP_TEMP_SEX_EC2_NB') {
    continue;
  }
  const key = [iso, year, source].join('/');
  if (code === 'EC2_ISIC4_TOTAL' && Number(value) > 0) {
    totals.add(key);
  } else {
    detailed.set(key + '/' + code.slice(10), { value, status });
  }
}
const correction = new Map();
const special = new Set([
  'EST/insurance',
  'ISL/mfg_elec_veh',
  'LAO/mfg_elec_veh',
  'CIV/mfg_elec_veh',
  'CIV/social_care',
]);
const observed = new Map();
const summary = [];
for (const r of missing) {
  const { iso3, category, year } = r;
  const key = id(r);
  const survey = /survey ([^,]+),/.exec(r.locator)?.[1];
  const place = [iso3, year, survey].join('/');
  requireMatch(
    totals.has(place) && iso3 !== 'COD' && iso3 !== 'JPN',
    'Missing survey total in ' + place,
  );
  const divisions = definitions
    .get(category)
    .map(code => detailed.get(place + '/' + code))
    .filter(Boolean);
  const reason = flagFor(divisions);
  const section = sections.find(group => group.includes(category));
  requireMatch(section, 'Review group ' + category);
  const size = iso => section.reduce((n, k) => n + (jobs.get(iso).get(k) ?? 0), 0);
  const similar = [...surveyed].filter(
    c => c !== iso3 && income.get(c) === income.get(iso3) && size(c) > 0,
  );
  const estimate = fewPeople({
    surveys: surveysOf(iso3)
      .map(s => ({ year: s.year, part: partIn(s, category, section) }))
      .filter(s => s.part !== undefined),
    similar: similar.map(c => (jobs.get(c).get(category) ?? 0) / size(c)),
    section: size(iso3),
    smallest: Math.min(...[...jobs.get(iso3).values()].filter(v => v > 0)),
  });
  const prior = added.get(key).note;
  const old = prior.match(/We took ([.\d]+) of 1,000 workers/);
  const earlier = old ? Number(old[1]) : undefined;
  const expected = prior.includes('newest survey finds nobody here')
    ? 'own'
    : prior.includes('nearly every country')
      ? 'similar'
      : prior.includes('Nobody is found here')
        ? 'smallest'
        : undefined;
  const matches =
    expected === estimate.by && earlier === Number((estimate.people * 1000).toPrecision(2));
  summary.push({
    iso3,
    category,
    reason,
    prior: expected,
    earlier,
    ...estimate,
    special: special.has(key),
    matches,
  });
  correction.set(key, { ...estimate, reason, section });
  observed.set(iso3 + '/' + section[0], { iso3, section });
}
const distinct = rows => new Set(rows.map(r => r.iso3)).size;
const original = summary.filter(r => !r.special);
const flags = rows =>
  Object.fromEntries([...Map.groupBy(rows, r => r.reason)].map(([key, g]) => [key, g.length]));
const mismatches = original.filter(r => !r.matches && live.get(id(r)).method_id !== methodId);
console.log(
  'Previous',
  original.length,
  distinct(original),
  flags(original),
  'methods',
  Object.entries(Object.groupBy(original, r => r.by)).map(([k, items]) => [k, items.length]),
);
console.log(
  'Other gaps',
  summary.filter(r => r.special).map(r => [r.iso3, r.category, r.by, r.people]),
);
console.log('Review', mismatches.length, mismatches.slice(0, 8));
requireMatch(
  original.length === 73 &&
    distinct(original) === 41 &&
    distinct(summary) === 44 &&
    flags(original).unreliable === 59 &&
    mismatches.length === 0,
  'Review original gaps before writing',
);
if (process.argv.includes('--detail')) {
  console.log(JSON.stringify(summary));
}

const method = {
  method_id: methodId,
  title: 'Jobs in industries without a survey count',
  explanation:
    'An empty survey cell gives no count for this industry. First we look at its share of the section in up to five recent surveys of the country. We use the median, or the average if the median is zero and an earlier survey recorded workers. With one survey and a positive count in at least nine out of ten countries of similar income, we take their median share. Otherwise we use at most half the share of the smallest industry counted in the survey, capped by the peer median when positive.\n\nKeeping the section total\nWe reserve those estimated jobs first. The other industries divide the remaining jobs in proportion to their survey counts. A missing count never changes the employment total of a section.',
  formula:
    'Industry with no count = estimated share of all jobs. Other industry = remaining section share × original industry share / original section share.',
  inputs: 'ilostat_lfs_isco2|ilostat_modelled_2026nov',
};
const maths = {
  method_id: methodId,
  formula_tex: String.raw`r=S-\sum_{k \in M} e_k,\qquad s_i=\begin{cases} e_i & i\in M \\ r\,p_i/S & i\notin M \end{cases}`,
  where:
    's_i: share of all jobs in the industry [employment_by_sector]|S: original section share of jobs|M: industries missing a count|e_k: estimated share for a missing industry|r: share left for the other industries|p_i: original industry share of all jobs',
};
const facts = [],
  checks = [],
  errors = [];
const today = '2027-01-02';
const check = (row, note) => ({
  iso3: row.iso3,
  indicator: row.indicator,
  category: row.category,
  check: 'total',
  checked_by: 'lead',
  checked_on: today,
  result: 'agrees',
  note,
  seen_value: row.value,
});
const pct = v => (100 * Number(v)).toFixed(5) + '%';
const labels = Object.fromEntries(
  readTable('data/taxonomy/sectors.csv').map(r => [r.id, r.name || r.id.replaceAll('_', ' ')]),
);
for (const { iso3, section } of observed.values()) {
  const weights = section.map(key => ({
    key,
    share: jobs.get(iso3).get(key),
    estimate: correction.get(iso3 + '/' + key)?.people,
  }));
  const { total, left, shares } = withinSection(weights);
  const changes = weights
    .filter(r => r.share === 0)
    .map(r => labels[r.key])
    .join(', ');
  let after = 0;
  for (const [category, value] of shares) {
    const key = iso3 + '/' + category;
    const earlier = archive.get(key);
    const from = correction.get(key);
    const before = live.get(key);
    requireMatch(
      earlier?.method_id === 'm_sector_split_own' &&
        earlier.locator === before.locator &&
        [Number(earlier.value), value].includes(Number(before.value)),
      'Review the starting industry ' + key,
    );
    const words = [];
    if (from) {
      words.push(
        from.reason === 'absent'
          ? 'The survey has no row for these activities.'
          : 'The survey leaves the count blank with the ILO flag U for unreliable.',
      );
      const years = from.years.join(', ');
      words.push(
        {
          own:
            'Earlier counts are available. We used the section shares in the surveys for ' +
            years +
            '.',
          similar:
            'Only one survey is available. The split uses the median in countries with similar incomes.',
          smallest:
            'We used at most half the share of the smallest industry counted here, with a further limit from countries with similar incomes.',
        }[from.by],
      );
      words.push(
        'This gives an estimated ' +
          pct(value) +
          ' of all jobs. The range allows any division of the section. It is not a confidence interval.',
      );
      errors.push({
        iso3,
        indicator,
        category,
        low: 0,
        high: total,
        locator:
          'Possible shares of jobs when the section total is fixed and its split is unknown.',
      });
    } else {
      words.push(
        'We reserved ' +
          pct(total - left) +
          ' of all jobs for the missing counts in ' +
          changes +
          '. This industry keeps its proportion of the remaining jobs.',
      );
    }
    words.push('The whole section still represents ' + pct(total) + ' of employment.');
    const row = {
      ...earlier,
      quality: 'estimated',
      method_id: methodId,
      value,
      note: words.join(' '),
    };
    facts.push(row);
    checks.push(
      check(
        row,
        'The ' +
          section.length +
          ' industry shares still sum to ' +
          pct(total) +
          ' of all jobs. The survey does not show the exact division.',
      ),
    );
    after += value;
  }
  requireMatch(Math.abs(total - after) < 1e-12, 'Section total moved in ' + iso3);
}
const ids = new Set(facts.map(id));
requireMatch(
  !facts.some(r => ['JPN', 'COD'].includes(r.iso3)) &&
    ids.size === facts.length &&
    errors.length === 78,
  'Check the survey selection',
);
// OECD publishes the two health industries of Côte d’Ivoire as a single
// amount. Keep it and split by the same employment shares as the loader.
const health = ['health', 'social_care'].map(kind => added.get('CIV/' + kind));
const groupJobs = health.map(r => facts.find(f => id(f) === id(r)).value);
const combined = Number(health[0].value) + Number(health[1].value);
requireMatch(
  health.every(r => r.method_id === 'm_tiva_split' && r.locator.includes('ACTIVITY Q,')) &&
    Math.abs(combined - 0.0086812) < 1e-12,
  'Review the OECD health group',
);
const care = Number(((combined * groupJobs[1]) / (groupJobs[0] + groupJobs[1])).toPrecision(5));
const split = health.map((r, i) => ({
  ...r,
  value: i ? care : Number((combined - care).toFixed(12)),
  note: 'The OECD reports health and social care together. The split uses employment in both, including an estimate for the missing social care count.',
}));
console.log(
  facts.length,
  'employment shares in',
  observed.size,
  'sections.',
  errors.length,
  'missing counts. Social care',
  care,
);
if (process.argv.includes('--apply')) {
  await keepEach([
    {
      by: 'lead',
      mine: r => r.indicator === indicator && ids.has(id(r)),
      facts,
      checks,
      errors,
      methods: [method],
      formulas: [maths],
    },
    {
      by: 'lead',
      mine: r =>
        r.indicator === valueAdded &&
        r.iso3 === 'CIV' &&
        ['health', 'social_care'].includes(r.category),
      facts: split,
      checks: split.map(r =>
        check(
          r,
          'The two estimates still add up to the OECD share for Q, ' + pct(combined) + ' of GDP.',
        ),
      ),
    },
  ]);
}
