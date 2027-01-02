// Read the frozen releases directly. No download or generated export is an input to these comparisons.
import assert from 'node:assert/strict';
import { createReadStream, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { readTable } from './csv.mjs';
import { key, total } from './review-edition.mjs';

const rounded = value => Number(value.toPrecision(4));
const DIRECT = 'owns_companies_in';
const SHARES = 'holds_shares_in';
const BONDS = 'holds_bonds_in';
const STATE = 'holds_state_bonds_in';
export const pairIndicators = [DIRECT, SHARES, BONDS, STATE];

export async function* observations(file, flow) {
  // The text after the observation may contain newlines. The first dimensions and the numeric observation are unquoted.
  for await (const line of createInterface({
    input: createReadStream('data/raw/positions/' + file + '.csv'),
    crlfDelay: Infinity,
  })) {
    if (!line.startsWith(flow + '(')) {
      continue;
    }
    const fields = line.split(',', 18);
    assert(fields.length >= 8 && /^[A-Z0-9_]+$/.test(fields[1]));
    yield fields;
  }
}
function unique(map, k, value) {
  assert(!map.has(k) || map.get(k) === value, 'Conflicting amounts for ' + k);
  map.set(k, value);
}
export function fromReports(iso3, outward, inward, gdp) {
  const years = ['2025', '2024', '2023'];
  const date = years.find(y => outward.has(y + '/G001'));
  const positions = new Map();
  // A published world total fixes one vintage. Only a non-reporter can use a collection of the hosts' own reports.
  for (const [k, value] of date ? outward : inward) {
    const [year, host] = k.split('/');
    if (host === 'G001' || host === iso3 || !years.includes(year) || (date && year !== date)) {
      continue;
    }
    if ((positions.get(host)?.year ?? '') < year) {
      positions.set(host, { value, year });
    }
  }
  const whole = date
    ? outward.get(date + '/G001')
    : total([...positions.values()].map(p => p.value));
  if (!positions.size || (!date && whole <= 0)) {
    return [];
  }
  const named = [];
  const omitted = [];
  for (const [category, p] of positions) {
    if (Math.abs(p.value) < (gdp ?? whole) * 0.001) {
      omitted.push(p.value);
      continue;
    }
    const mirror = date ? inward.get(date + '/' + category) : undefined;
    named.push({
      iso3,
      indicator: DIRECT,
      category,
      ...p,
      mirror,
      note: date
        ? 'DIP outward, same year as the world total. ' +
          (mirror === undefined
            ? 'No matching inward report.'
            : 'Host reports USD ' + rounded(mirror) + '.')
        : 'DIP inward. The host reports this investor with no outward total.',
    });
  }
  const year =
    date ??
    [...positions.values()]
      .map(p => p.year)
      .sort()
      .at(-1);
  // For a non-reporter sum the omitted positions themselves. A reporter's residual also includes confidential partners.
  const remainder = date ? whole - total(named.map(p => p.value)) : total(omitted);
  assert(
    Math.abs(whole - total(named.map(p => p.value)) - remainder) <=
      1e-8 * Math.max(1, Math.abs(whole)),
  );
  return [
    ...named,
    {
      iso3,
      indicator: DIRECT,
      category: 'other',
      year,
      value: remainder,
      note: date
        ? 'DIP outward world total less ' + named.length + ' unrounded named positions.'
        : 'DIP inward sum of ' + omitted.length + ' omitted partners at their latest dates.',
    },
  ];
}

async function direct(codes, gdp) {
  const data = new Map([...codes].map(k => [k, { out: new Map(), in: new Map() }]));
  for await (const fields of observations('dip_all', 'IMF.STA:DIP')) {
    const [, reporter, type, series, partner, freq, year, amount] = fields;
    if (!amount || !codes.has(reporter) || (!codes.has(partner) && partner !== 'G001')) {
      continue;
    }
    const outward = series === 'OTWD_D_NETAL_FALL_ALL';
    assert(outward || series === 'INWD_D_NETLA_FALL_ALL');
    assert(type === 'O' && freq === 'A' && fields[16] === 'USD' && Number.isFinite(+amount));
    if (outward) {
      unique(data.get(reporter).out, year + '/' + partner, +amount);
    } else if (codes.has(partner)) {
      unique(data.get(partner).in, year + '/' + reporter, +amount);
    }
  }
  return [...data].flatMap(([iso3, values]) =>
    fromReports(iso3, values.out, values.in, gdp.get(iso3)),
  );
}

function treasuries(names) {
  const tic = readFileSync('data/raw/crossborder/tic_slt3.txt', 'utf8');
  assert(tic.includes('Millions of dollars'));
  const table = tic.split(/\r?\n/).map(line => line.split('\t'));
  const columns = table.find(row => row[0] === 'country');
  const holders = new Map();
  let world = 0;
  for (const row of table.filter(r => r[2] === '2025-12')) {
    const at = k => Number(row[columns.indexOf(k)]) * 1e6;
    const value = at('for_treas_pos');
    if (row[0] === 'All Countries') {
      world = value;
    }
    const iso3 = names.get(row[0]);
    if (!iso3 || !(value > 0)) {
      continue;
    }
    assert(
      Math.abs(at('for_lt_treas_pos') + at('for_st_treas_pos') - value) <= 1e6,
      row[0] + ' TIC',
    );
    unique(holders, iso3, value);
  }
  const covered = total([...holders.values()]);
  assert(covered > 0.9 * world && covered <= world);
  return holders;
}

export function collapseSecurities(pairs, gdp) {
  const small = new Map();
  const result = [];
  for (const p of pairs) {
    const value = rounded(p.value);
    if (!gdp.has(p.iso3) || Math.abs(value) >= gdp.get(p.iso3) * 0.001) {
      result.push({ ...p, value });
      continue;
    }
    const group = p.iso3 + '/' + p.indicator;
    if (!small.has(group)) {
      small.set(group, { ...p, category: 'other', value: 0, count: 0 });
    }
    const rest = small.get(group);
    assert.equal(p.year, rest.year, group);
    assert.equal(p.source, rest.source, group);
    rest.value += value;
    rest.count++;
  }
  return result.concat(
    [...small.values()].map(p => ({
      ...p,
      note:
        p.source === 'us_tic_holders'
          ? 'TIC December. Below the holder GDP threshold, in dollars.'
          : 'PIP assets. Sum of ' + p.count + ' rounded positions below the holder GDP threshold.',
    })),
  );
}

function portfolio(names, codes, gdp) {
  const treasury = treasuries(names);
  const pairs = [...treasury].map(([iso3, value]) => ({
    iso3,
    indicator: STATE,
    category: 'USA',
    value,
    year: '2025',
    source: 'us_tic_holders',
    note: 'TIC December. Long and short Treasury holdings, millions converted to USD.',
  }));
  const archive = readFileSync('data/raw/crossborder/pip_assets.csv', 'utf8')
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(
    archive.shift(),
    'COUNTRY,INDICATOR,SECTOR,COUNTERPART_SECTOR,COUNTERPART_COUNTRY,TIME_PERIOD,OBS_VALUE,ACCOUNTING_ENTRY',
  );
  const byInvestor = new Map();
  for (const line of archive) {
    const [owner, item, sector, issuer, partner, year, value, entry] = line.split(',');
    if (entry !== 'A' || sector !== 'S1' || !value || !codes.has(owner) || year > '2025') {
      continue;
    }
    if ((byInvestor.get(owner)?.year ?? '') < year) {
      byInvestor.set(owner, { year, assets: new Map() });
    }
    const current = byInvestor.get(owner);
    if (year !== current.year || owner === partner || !codes.has(partner)) {
      continue;
    }
    assert(Number.isFinite(+value));
    if (!current.assets.has(partner)) {
      current.assets.set(partner, new Map());
    }
    unique(current.assets.get(partner), item + '/' + issuer, +value);
  }
  for (const [iso3, { year, assets }] of byInvestor) {
    for (const [category, holdings] of assets) {
      const bonds = holdings.get('P_F3_P_USD/S1');
      const shares = holdings.get('P_F51_P_USD/S1');
      const government = holdings.get('P_F3_P_USD/S13');
      const all = holdings.get('P_TOTINV_P_USD/S1');
      const gap =
        bonds !== undefined &&
        shares !== undefined &&
        all !== undefined &&
        Math.abs(bonds + shares - all) > Math.abs(all) * 0.01;
      const base = { iso3, category, year, source: 'imf_pip' };
      if (bonds !== undefined) {
        pairs.push({
          ...base,
          indicator: BONDS,
          value: bonds,
          note: 'PIP assets. F3 debt securities of all issuers, USD.',
        });
      }
      if (shares !== undefined) {
        pairs.push({
          ...base,
          indicator: SHARES,
          value: shares,
          note:
            'PIP assets. F51 shares of all issuers, USD.' +
            (gap ? ' Shares plus bonds differ from the full portfolio by over 1%.' : ''),
        });
      }
      if (government !== undefined && category !== 'USA') {
        pairs.push({
          ...base,
          indicator: STATE,
          value: government,
          note:
            'PIP assets. F3, government issuer S13.' +
            (bonds === undefined
              ? ' All-issuer figure missing.'
              : government > bonds * 1.001
                ? ' More than all issuers in this report.'
                : ''),
        });
      }
    }
  }
  return collapseSecurities(pairs, gdp);
}

export async function comparePairs(r) {
  // The releases in 6266ab4a4 and c78c91e3d used the same list. Six additions in 882bfd58c must not move old residuals.
  const later = new Set(['GIB', 'GLP', 'GUF', 'MTQ', 'REU', 'TKL', 'WLD']);
  const taxonomy = readTable('data/taxonomy/countries.csv').filter(p => !later.has(p.iso3));
  assert.equal(taxonomy.length, 236);
  const codes = new Set(taxonomy.map(p => p.iso3));
  const names = new Map(taxonomy.map(p => [p.name, p.iso3]));
  for (const [name, iso3] of Object.entries({
    'China, Mainland': 'CHN',
    'Korea, South': 'KOR',
    Russia: 'RUS',
    Taiwan: 'TWN',
    'Hong Kong': 'HKG',
    'United Kingdom': 'GBR',
  })) {
    names.set(name, iso3);
  }
  const gdp = new Map(r.facts.filter(f => f.indicator === 'gdp').map(f => [f.iso3, +f.value]));
  const inputs = [...(await direct(codes, gdp)), ...portfolio(names, codes, gdp)];
  const wanted = new Map(
    r.facts.filter(f => pairIndicators.includes(f.indicator)).map(f => [key(f), f]),
  );
  const missing = [];
  for (const p of inputs) {
    const f = wanted.get(key(p));
    if (
      !f ||
      f.unit !== 'usd' ||
      f.year !== p.year ||
      f.source_id !== (p.source ?? 'imf_dip') ||
      Number(f.value) !== rounded(p.value)
    ) {
      missing.push([key(p), p.year, rounded(p.value), f?.value, f?.year]);
      continue;
    }
    wanted.delete(key(p));
    r.add(f, rounded(p.value), p.note, {
      check: p.category === 'other' ? 'recalculated' : 'source_reread',
    });
  }
  console.log(
    'Reconstructed pairs',
    inputs.length,
    'with dated mirrors',
    inputs.filter(p => p.mirror !== undefined).length,
    'missing',
    missing.length,
    missing.slice(0, 8),
    'unaccounted',
    wanted.size,
    [...wanted.keys()].slice(0, 5),
  );
  assert.equal(missing.length + wanted.size, 0);
}
