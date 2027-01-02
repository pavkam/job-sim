// Rebuild the household ratios from the two archived ILO tables by survey and year.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readTable } from './csv.mjs';
import { key, total } from './review-edition.mjs';

const kinds = { O: 'alone', C: 'couple', K: 'couple_children', L: 'parent_alone', E: 'wider' };
const weight = 'household_kind';
const earn = 'other_earner_share';
const folder = 'data/raw/households/';
const sig = x => Number(x.toPrecision(4));
function surveys() {
  const joined = new Map();
  for (const name of ['GED_TWAP_HHT_NB_A', 'GED_PEPR_SEX_HHT_CHL_RT_A']) {
    for (const row of readTable(folder + name + '.csv')) {
      if (!row.obs_value || (row.sex && row.classif2 !== 'CHL_AGET6_TOTAL')) {
        continue;
      }
      const iso3 = row.ref_area === 'KOS' ? 'XKX' : row.ref_area;
      const series = [iso3, row.time, row.source].join('/');
      const country = joined.get(series) ?? {
        iso3,
        year: row.time,
        source: row.source,
        n: {},
        rates: {},
        flagged: new Set(),
      };
      const kind = row.classif1.replace('HHT_AGGREGATE_', '');
      if (!row.sex) {
        country.n[kind] = Number(row.obs_value);
      } else {
        const sex = row.sex.slice(-1);
        country.rates[sex + kind] = Number(row.obs_value) * 0.01;
      }
      if (row.obs_status) {
        country.flagged.add((row.sex ?? '') + kind);
      }
      joined.set(series, country);
    }
  }
  return Map.groupBy(
    [...joined.values()].filter(
      ({ n, rates }) =>
        Object.keys(kinds).every(k => n[k] > 0 && rates['T' + k] !== undefined) &&
        n.O + n.C + n.K > n.TOTAL / 10 &&
        ['FC', 'MC', 'FK', 'MK', 'TO', 'TL', 'TE'].every(k => rates[k] > 0),
    ),
    p => p.iso3,
  );
}
export function earners({ n, rates }) {
  const workers = k => n[k] * rates['T' + k];
  const two = k => (workers(k) * 2) / (1 / rates['F' + k] + 1 / rates['M' + k]);
  return (two('C') + two('K') + workers('E') * rates.TE) / total(Object.keys(kinds).map(workers));
}

export function householdReview(r) {
  const places = readTable('data/taxonomy/countries.csv').filter(
    p => !['WLD', 'TKL'].includes(p.iso3),
  );
  const sources = surveys();
  const measured = new Map();
  const changed = [];
  const migrations = JSON.parse(readFileSync(folder + 'migrants.json', 'utf8'))[1];
  for (const { iso3 } of places) {
    const editions = sources.get(iso3);
    if (!editions) {
      continue;
    }
    const [current] = editions.sort((a, b) =>
      a.year !== b.year ? Number(b.year) - Number(a.year) : b.source.localeCompare(a.source),
    );
    const { year, source, n, flagged } = current;
    const previous = editions.filter(p => p.year < year).sort((a, b) => b.n.TOTAL - a.n.TOTAL)[0];
    const warning = previous && n.TOTAL < previous.n.TOTAL / 2;
    const size = total(Object.keys(kinds).map(k => n[k]));
    const other = earners(current);
    if (warning) {
      changed.push([
        iso3,
        source,
        year,
        Math.round(n.TOTAL * 1000),
        sig(other),
        previous.source,
        previous.year,
        Math.round(previous.n.TOTAL * 1000),
        sig(earners(previous)),
      ]);
    }
    const note = warning ? ' Coverage fell by more than half. Older data kept apart.' : '';
    for (const [k, category] of Object.entries(kinds)) {
      const f = r.known(iso3, weight, category);
      assert(
        f && f.year === year && f.locator.includes(source),
        iso3 + ' ' + source + ' ' + category,
      );
      if (flagged.has(k)) {
        assert(f.note.includes('unreliable'), key(f));
      }
      if (warning) {
        assert(f.note.includes('Handle with care'), key(f));
      }
      r.add(
        f,
        sig(n[k] / size),
        'ILO ' +
          source +
          '. Adults aged 25–54 in this household type over all five types.' +
          (flagged.has(k) ? ' The source flags this count.' : '') +
          note,
      );
    }
    const f = r.known(iso3, earn);
    assert(f.year === year && f.locator.includes(source), key(f));
    r.add(
      f,
      sig(other),
      'ILO ' +
        source +
        '. Weighted by adults at work. Lone adults and single parents contribute zero to the numerator.' +
        note,
    );
    measured.set(iso3, other);
  }
  for (const country of places) {
    const { iso3, income_level, region } = country;
    const f = r.known(iso3, earn);
    if (!f || measured.has(iso3)) {
      continue;
    }
    const foreign =
      r.known(iso3, 'foreign_worker_share') ?? r.known(iso3, 'foreign_born_worker_share');
    assert(
      foreign
        ? +foreign.value <= 0.5
        : !migrations.some(p => p.countryiso3code === iso3 && p.value > 50),
      iso3,
    );
    const all = places.filter(p => p.income_level === income_level && measured.has(p.iso3));
    const nearby = all.filter(p => p.region === region);
    const peers = (nearby.length >= 5 ? nearby : all)
      .map(p => measured.get(p.iso3))
      .sort((a, b) => a - b);
    assert(peers.length >= 5 && f.locator.includes(' ' + peers.length + ' '), key(f));
    r.add(
      f,
      sig(peers[Math.ceil(peers.length / 2) - 1]),
      'Rebuilt the lower middle of ' +
        peers.length +
        ' dated ILO ratios. No filled donor. Checked the migration exclusion.',
    );
  }
  console.log('Households', measured.size, 'survey breaks', changed);
  assert.deepEqual(changed.map(v => v[0]).sort(), [
    'BWA',
    'GTM',
    'GUY',
    'KEN',
    'LTU',
    'MDG',
    'POL',
    'RWA',
    'TUN',
  ]);
}
