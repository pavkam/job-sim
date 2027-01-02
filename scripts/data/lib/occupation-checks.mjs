import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { readXls, readXlsx } from './office.mjs';
import { readTable } from './csv.mjs';
import { total, middle } from './review-edition.mjs';
import manifest from '../../sources/releases.json' with { type: 'json' };

export const occupations = [
  'employment_by_occupation',
  'pay_by_occupation',
  'employment_by_group',
  'employment',
];
const count = 'employment_by_occupation',
  pay = 'pay_by_occupation';
const skills = readTable('data/taxonomy/occupations.csv');
const byCode = new Map(
  skills.filter(r => r.level === '2').flatMap(r => r.isco08.split(';').map(code => [code, r])),
);
const countries = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r]));
const income = iso => countries.get(iso).income_level;
const peers = (iso, observed) => {
  const all = observed.filter(c => c !== iso && countries.has(c));
  const alike = all.filter(c => income(iso) === income(c));
  const near = alike.filter(c => countries.get(c).region === countries.get(iso).region);
  return [near, alike, all].find(pool => pool.length >= 3);
};
const tally = (m, k, v) => m.set(k, (m.get(k) ?? 0) + v);

function surveyShares(facts) {
  const sources = new Map();
  for (const f of facts.filter(
    f => f.indicator === 'employment_by_group' && f.source_id === 'ilostat_lfs_isco2',
  )) {
    const [, survey, year] = f.locator.match(/\(survey ([^,]+), (\d{4})\)/);
    sources.set(f.iso3, survey + '/' + year);
  }
  assert.equal(sources.size, 128);
  const data = new Map();
  for (const r of readTable('data/raw/again-ilostat/EMP_TEMP_SEX_OC2_NB_A.csv')) {
    if (
      r.sex !== 'SEX_T' ||
      sources.get(r.ref_area) !== r.source + '/' + r.time ||
      !/^OC2_ISCO08_[1-9]\d$/.test(r.classif1)
    ) {
      continue;
    }
    const code = r.classif1.slice(-2);
    const occ = byCode.get(code);
    assert(occ, code);
    if (!data.has(r.ref_area)) {
      data.set(r.ref_area, new Map());
    }
    const c = data.get(r.ref_area);
    const jobs = Number(r.obs_value);
    tally(c, 'whole' + code[0], jobs);
    tally(c, code[0] + occ.group, jobs);
    tally(c, occ.id, jobs);
    tally(c, 'group' + occ.group, jobs);
  }
  assert.equal(data.size, 128);
  return data;
}

export function clusterReview({ facts, state, add, known }) {
  const donors = surveyShares(facts);
  const selected = facts.filter(
    f =>
      f.indicator === count &&
      f.method_id === 'm_occupation_split_cluster' &&
      state(f) === 'expired',
  );
  const majorRows = readTable('data/raw/again-ilostat-modelled/EMP_2EMP_SEX_OCU_NB_A.csv').filter(
    r => r.time === '2025' && r.sex === 'SEX_T' && /^OCU_ISCO08_(?:[1234578]|96)$/.test(r.classif1),
  );
  const traps = [];
  assert.equal(selected.length, 96);
  for (const [iso, records] of Map.groupBy(selected, r => r.iso3)) {
    const major = new Map(
      majorRows
        .filter(r => r.ref_area === iso)
        .map(r => [r.classif1.split('_').at(-1), Number(r.obs_value)]),
    );
    assert.equal(major.size, 8, iso);
    const population = total([...major.values()]);
    const within = (key, code) => {
      const pool = peers(
        iso,
        [...donors.keys()].filter(c => donors.get(c).get(key) > 0),
      );
      return middle(pool.map(c => (donors.get(c).get(code) ?? 0) / donors.get(c).get(key)));
    };
    for (const group of ['knowledge', 'care']) {
      let size = 0;
      for (const code of ['2', '3', '5']) {
        const groups = [
          ...new Set([...byCode].filter(([k]) => k.startsWith(code)).map(([, s]) => s.group)),
        ];
        if (!groups.includes(group)) {
          continue;
        }
        const splits = new Map(groups.map(g => [g, within('whole' + code, code + g)]));
        size += (major.get(code) * splits.get(group)) / total([...splits.values()]);
      }
      const weight = size / population;
      const displayed = Number(known(iso, 'employment_by_group', group).value);
      assert.equal(+weight.toFixed(6), displayed, iso + ' ' + group);
      const detail = new Map(
        skills
          .filter(r => r.group === group && r.level === '2' && r.id !== 'armed')
          .map(r => [r.id, within('group' + group, r.id)]),
      );
      const denominator = total([...detail.values()]);
      for (const f of records.filter(r => detail.has(r.category))) {
        assert.equal(f.year, '2025');
        const proportion = detail.get(f.category) / denominator;
        const share = proportion * weight;
        if (+(proportion * displayed).toFixed(6) !== +f.value) {
          traps.push(iso + '/' + f.category);
        }
        add(
          f,
          share,
          'ILOSTAT 2025 major groups and the 128 named two-digit surveys. Rebuilt ' +
            group +
            ' employment before rounding. Normalised the occupation medians within the group, with at least three donors per pool. Compared at six decimals.',
          { rounded: +share.toFixed(6) },
        );
      }
    }
  }
  console.log('Rounded parent would change', traps);
  assert.deepEqual(traps.sort(), ['KOR/bus_pro', 'TWN/bus_pro', 'TWN/teachers']);
}

// Re-read only the copies behind the December calculation. This cannot authorise a
// new release. No values, reading dates or fingerprints are updated by this reader.
function archived(key) {
  const { file, previousCopy } = manifest[key];
  const path = 'data/raw/releases/' + file;
  assert.equal(
    createHash('sha256').update(readFileSync(path)).digest('hex'),
    previousCopy,
    'Unexpected earlier copy ' + key,
  );
  return path;
}
function mappedJobs() {
  const [headers, ...book] = readXlsx(archived('oews'));
  const col = name => headers.indexOf(name);
  assert(['O_GROUP', 'OCC_CODE', 'TOT_EMP'].every(k => col(k) >= 0));
  const earlier = readXls(archived('isco')).filter(
    r => /^\d{4}$/.test(r[0].trim()) && /^\d{2}-\d{4}$/.test(r[3].trim()),
  );
  const pairs = readXlsx(archived('soc')).filter(
    r => /^\d{2}-\d{4}$/.test(r[0].trim()) && /^\d{2}-\d{4}$/.test(r[2].trim()),
  );
  const links = Map.groupBy(earlier, r => r[3].trim());
  const direct = new Map();
  for (const pair of pairs) {
    const to = pair[2].trim();
    if (!direct.has(to)) {
      direct.set(to, new Set());
    }
    for (const [isco] of links.get(pair[0].trim()) ?? []) {
      direct.get(to).add(isco.trim());
    }
  }
  const allocations = new Map();
  for (const row of book.filter(r => r[col('O_GROUP')] === 'detailed')) {
    const soc = row[col('OCC_CODE')].trim(),
      n = Number(row[col('TOT_EMP')]);
    const codes = new Set(direct.get(soc));
    for (const width of [6, 5]) {
      if (codes.size) {
        break;
      }
      for (const [nearby, list] of direct) {
        if (nearby.startsWith(soc.slice(0, width))) {
          for (const code of list) {
            codes.add(code);
          }
        }
      }
    }
    for (const code of codes) {
      tally(allocations, code, n / codes.size);
    }
  }
  return new Map(
    skills.map(r => [
      r.id,
      total(
        [...allocations]
          .filter(([code]) => r.isco08.split(';').some(prefix => code.startsWith(prefix)))
          .map(([, v]) => v),
      ),
    ]),
  );
}
let mapped;
export function detailReview({ facts, state, known, add }) {
  const us = (mapped ??= mappedJobs());
  const selected = facts.filter(
    f => f.indicator === count && f.method_id === 'm_detail_split_us' && state(f) === 'expired',
  );
  assert.equal(selected.length, 37);
  for (const f of selected) {
    const parent = skills.find(r => r.id === f.category).parent;
    const local = known(f.iso3, count, parent);
    const usFraction = us.get(f.category) / us.get(parent);
    assert(usFraction > 0 && usFraction <= 1);
    const value = +local.value * usFraction;
    add(
      f,
      value,
      'May 2025 US occupational employment. Rebuilt job counts from the previously used copies, converting SOC 2018 through SOC 2010 to ISCO-08. Split each code equally among matches. Applied the US ratio within ' +
        parent +
        ' to the local group. Compared at six decimals.',
      { year: '2025', source: 'bls_oews_2025', rounded: +value.toFixed(6) },
    );
  }
}

function professionals(code) {
  const read = name =>
    JSON.parse(readFileSync('data/raw/wb/' + name + '.json')).filter(
      r => r.value > 0 && +r.date >= 2010,
    );
  const population = new Map(read('SP.POP.TOTL').map(r => [r.countryiso3code + r.date, r.value]));
  const result = new Map();
  for (const r of read(code)) {
    const iso = r.countryiso3code;
    const people = population.get(iso + r.date);
    if (!people || result.get(iso)?.year >= r.date) {
      continue;
    }
    result.set(iso, { n: (r.value * people) / 1000, year: r.date });
  }
  return result;
}
export function nursesReview({ facts, state, known, add }) {
  const nurses = professionals('SH.MED.NUMW.P3'),
    doctors = professionals('SH.MED.PHYS.ZS');
  const us = (mapped ??= mappedJobs());
  const factor = us.get('nurses') / nurses.get('USA').n;
  assert.equal(+factor.toFixed(5), 0.84194);
  const selected = facts.filter(
    f =>
      f.indicator === count &&
      f.method_id === 'm_detail_published_nurses' &&
      state(f) === 'expired',
  );
  assert.equal(selected.length, 21);
  for (const f of selected) {
    const n = nurses.get(f.iso3),
      d = doctors.get(f.iso3);
    assert.equal(f.year, n.year, f.iso3);
    const qualified = n.n * factor;
    const jobs = +known(f.iso3, 'employment').value;
    const limit = 0.9 * Number(known(f.iso3, count, 'health_pro').value);
    assert((qualified + d.n) / jobs > limit * 1.0001);
    const share = (limit * qualified) / (qualified + d.n);
    assert.equal(+(limit - share).toFixed(6), +known(f.iso3, count, 'doctors').value);
    add(
      f,
      share,
      'WDI nurses in ' +
        n.year +
        ' and physicians in ' +
        d.year +
        ', each with SP.POP.TOTL in that year. Used the unrounded US professional fraction (about 0.84194). Limited both together to 90% of health professionals before rounding to six decimals.',
      { rounded: +share.toFixed(6) },
    );
  }
}
export function payReview({ facts, state, known, add }) {
  const values = facts.filter(f => f.indicator === pay);
  const targets = values.filter(
    f => f.method_id === 'm_health_pay_relation' && state(f) === 'expired',
  );
  assert.equal(targets.length, 18);
  for (const f of targets) {
    const base = iso => Number(known(iso, pay, 'health_pro')?.value);
    const observed = values.filter(
      r =>
        r.category === f.category &&
        r.method_id === 'm_health_pay_oecd' &&
        base(r.iso3) > 0 &&
        +r.value > 0,
    );
    const similar = observed.filter(r => income(r.iso3) === income(f.iso3));
    const pool = similar.length >= 3 ? similar : observed;
    assert(f.locator.includes('over ' + pool.length + ' measured'), f.iso3);
    const value = middle(pool.map(r => +r.value / base(r.iso3))) * base(f.iso3);
    add(
      f,
      value,
      'OECD health remuneration. Median of ' +
        pool.length +
        ' measured ' +
        f.category +
        ' pay ratios relative to each local health professional group. Applied to the recipient group before rounding to four decimals. The estimate year differs from some donor years.',
      { rounded: +value.toFixed(4) },
    );
  }
}
