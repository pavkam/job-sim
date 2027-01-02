// Compare tenancy, actual rent and imputed profiles. Empty spending cells cannot support a cap.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseLine, readTable } from './csv.mjs';
import { total, middle } from './review-edition.mjs';

const rent = 'actual_rent_share_by_income';
const byGroup = 'home_tenure_by_income',
  owners = 'home_tenure_share';
const moving = 'tenants_moved_share',
  rule = 'rent_running_rule';
const share = v => Number(v.toFixed(4));
const fifths = ['q1', 'q2', 'q3', 'q4', 'q5'];
// Match the country list used by the 2026-12-30 UN import.
const later = new Set(['GIB', 'GLP', 'GUF', 'MTQ', 'REU', 'TKL']);
const countries = readTable('data/taxonomy/countries.csv').filter(p => !later.has(p.iso3));
const income = new Map(countries.map(p => [p.iso3, p.income_level]));
const rich = iso => income.get(iso) === 'High income';
const tag = name =>
  name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/\(.*?\)/g, '')
    .replace(/^(the )/i, '')
    .replace(/&#39;|’/g, "'")
    .trim()
    .toLowerCase();
const labels = new Map(countries.map(p => [tag(p.name), p.iso3]));
for (const [name, code] of Object.entries({
  'China, Hong Kong SAR': 'HKG',
  'China, Macao SAR': 'MAC',
  Czechia: 'CZE',
  Eswatini: 'SWZ',
  'Viet Nam': 'VNM',
  'Cabo Verde': 'CPV',
  "Democratic People's Republic of Korea": 'PRK',
  'United Republic of Tanzania': 'TZA',
  'United Kingdom of Great Britain and Northern Ireland': 'GBR',
  'State of Palestine': 'PSE',
  'Republic of Moldova': 'MDA',
  Türkiye: 'TUR',
})) {
  labels.set(tag(name), code);
}
const root = 'data/raw/undata/';
export function fromCensus(totals) {
  const n = totals.Total,
    owners = totals['Member of household owns the housing unit'];
  const paid = totals['Member of household rents all or a part of the housing unit'];
  const unknown = totals.Unknown ?? 0;
  if (n > 0 && owners > 0 && paid >= 0 && owners + paid <= n * 1.01 && unknown < 0.15 * n) {
    return paid / (n - unknown);
  }
}
function series(r) {
  const text = execFileSync('unzip', ['-p', root + 'pop304.zip'], {
    maxBuffer: 30000000,
    encoding: 'utf8',
  });
  const data = new Map();
  for (const line of text.split(/\r?\n/).slice(1)) {
    if (!line.startsWith('"')) {
      continue;
    }
    const [country, year, area, type, tenure, , , , amount] = parseLine(line);
    const iso = labels.get(tag(country));
    if (!iso || !Number.isFinite(+amount)) {
      continue;
    }
    const key = iso + year;
    const sample = data.get(key) ?? { iso, year, groups: new Map() };
    const areaKey = area + '/' + tenure;
    const group = sample.groups.get(areaKey) ?? {};
    group[type] = +amount;
    sample.groups.set(areaKey, group);
    data.set(key, sample);
  }
  const sources = new Map();
  for (const { iso, year, groups } of [...data.values()].sort((a, b) => +b.year - Number(a.year))) {
    if (sources.has(iso)) {
      continue;
    }
    const categories = {};
    for (const [id, byType] of groups) {
      const [area, category] = id.split('/');
      const parts = [
        'Conventional dwellings',
        'Other housing units',
        'Unknown (type of housing unit)',
      ]
        .map(t => byType[t])
        .filter(Number.isFinite);
      (categories[category] ??= {})[area] =
        byType.Total ?? (parts.length ? total(parts) : undefined);
    }
    const ratio = fromCensus(
      Object.fromEntries(
        Object.entries(categories).map(([k, a]) => [k, a.Total ?? a.Urban + a.Rural]),
      ),
    );
    if (Number.isFinite(ratio)) {
      sources.set(iso, { year, value: ratio });
    }
  }
  const br = JSON.parse(readFileSync(root + 'pnad_6821.json', 'utf8'))[0].resultados.find(a =>
    a.classificacoes.some(b => b.categoria['1055'] === 'Alugado'),
  );
  sources.set('BRA', { year: '2025', value: Number(br.series[0].serie['2025']) / 100 });
  const india = r.known('IND', owners, 'rent_market');
  assert.equal(india.source_id, 'nss76_report_584');
  sources.set('IND', { year: india.year, value: Number(india.value) });
  return sources;
}

function readRenters(r, indicator) {
  const result = new Map();
  for (const f of r.facts.filter(
    f => f.indicator === indicator && f.source_id === 'oecd_hm13' && f.category.includes('rent_'),
  )) {
    const vector = result.get(f.iso3) ?? [0, 0, 0, 0, 0];
    const index = indicator === owners ? 0 : fifths.indexOf(f.category.split('|')[0]);
    assert(index >= 0);
    vector[index] += Number(f.value);
    result.set(f.iso3, vector);
  }
  return result;
}

export function fitted(census, coefficients) {
  assert(census >= 0 && census <= 1);
  return coefficients.map(p => Math.min(0.95, p * census));
}
export function tenureReview(r) {
  const measured = series(r);
  const observed = readRenters(r, byGroup);
  const national = readRenters(r, owners);
  const shape = group => {
    const donors = [...observed]
      .filter(([iso]) => rich(iso) === group)
      .map(([, v]) => v.map(n => n / total(v)));
    const shape = fifths.map((_, k) => middle(donors.map(p => p[k])));
    return shape.map(p => (p * 5) / total(shape));
  };
  const profiles = [shape(false), shape(true)];
  const costs = [...observed].filter(([iso]) => r.known(iso, rent, 'q1')?.quality === 'measured');
  assert.equal(costs.length, 30);
  const ratios = fifths.map((q, i) =>
    middle(costs.map(([iso, shares]) => +r.known(iso, rent, q).value / shares[i])),
  );
  const mobility = r.facts.filter(f => f.indicator === moving && f.source_id !== 'ours_fill');
  const moved = middle(mobility.map(p => +p.value));
  const types = r.facts.filter(p => p.indicator === rule && p.source_id !== 'ours_fill');
  const ranked = Object.entries(Object.groupBy(types, p => p.category)).sort(
    (a, b) => b[1].length - a[1].length,
  );
  assert(ranked[0][1].length > ranked[1][1].length);
  console.log(
    'Census donors',
    measured.size,
    Object.fromEntries(
      Object.entries(Object.groupBy([...measured.keys()], c => income.get(c))).map(([k, v]) => [
        k,
        v.length,
      ]),
    ),
  );
  const ownersByCountry = r.facts.filter(
    f => f.indicator === owners && f.source_id !== 'oecd_hm13',
  );
  for (const f of ownersByCountry) {
    if (f.iso3 === 'IND') {
      continue;
    }
    if (f.source_id === 'ours_fill') {
      continue;
    }
    const matched = measured.get(f.iso3);
    assert.equal(matched?.year, f.year, f.iso3);
    r.add(
      f,
      share(matched.value),
      f.iso3 === 'BRA'
        ? 'PNAD 6821. All rented homes, 2025, percentage divided by 100.'
        : 'UN table 304. Last complete national group with owners and renters. Removed unknown tenure from the denominator, checked the 15% threshold.',
    );
  }
  const places = new Set(
    r.facts
      .filter(
        f =>
          [owners, byGroup, rent, rule, moving].includes(f.indicator) &&
          f.source_id === 'ours_fill',
      )
      .map(p => p.iso3),
  );
  let capped = 0;
  for (const iso of places) {
    const regional = [...measured].filter(([code]) => income.get(code) === income.get(iso));
    const pool = regional.length >= 7 ? regional : [...measured];
    const average =
      national.get(iso)?.[0] ?? measured.get(iso)?.value ?? middle(pool.map(([, p]) => p.value));
    const own = r.known(iso, owners, 'rent_market');
    if (own?.source_id === 'ours_fill') {
      r.add(
        own,
        share(average),
        'Median of ' +
          pool.length +
          ' census or national survey shares, with seven required for an income group.',
      );
    }
    const tenants = observed.get(iso) ?? fitted(average, profiles[Number(rich(iso))]);
    for (const [i, q] of fifths.entries()) {
      const f = r.known(iso, byGroup, q + '|rent_market');
      if (f?.source_id === 'ours_fill') {
        r.add(
          f,
          share(tenants[i]),
          'Rebuilt the income profile from directly reported fifths, scaled to the national tenant share and capped each fifth separately.',
        );
      }
      const cost = r.known(iso, rent, q);
      if (cost?.source_id !== 'ours_fill') {
        continue;
      }
      const limits = [1, 2].map(n =>
        Number(r.known(iso, 'spending_share_by_band', 'd' + (i * 2 + n) + '|rent')?.value),
      );
      assert(
        limits.every(v => v >= 0 && v <= 1),
        iso,
      );
      const wanted = tenants[i] * ratios[i];
      if (wanted > limits[1]) {
        capped++;
      }
      r.add(
        cost,
        share(Math.min(limits[1], wanted)),
        'Recalculated from the ' +
          costs.length +
          ' paired surveys. Matched both spending tenths and capped at the upper tenth’s rent including imputation.',
      );
    }
    const turn = r.known(iso, moving);
    if (turn?.source_id === 'ours_fill') {
      r.add(
        turn,
        share(moved),
        'Median across the ' +
          mobility.length +
          ' observed annual tenant move shares. No estimated donor.',
      );
    }
    const link = r.known(iso, rule, ranked[0][0]);
    if (link?.source_id === 'ours_fill') {
      r.add(
        link,
        1,
        'Confirmed the unique most frequent rule on the observed countries. Only the default category is inferred.',
      );
    }
  }
  console.log('Tenure controls', measured.size, observed.size, mobility.length, 'capped', capped);
}
