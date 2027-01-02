// The last holder is a position, not a payment. Test it separately from both sides of earnings in the balance of payments.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readTable } from './csv.mjs';
import { observations } from './position-pairs.mjs';
import { key, middle, total } from './review-edition.mjs';

const owners = 'foreign_profit_owner';
const paid = 'profit_owned_abroad';
const received = 'profit_received_abroad';
export const profitIndicators = [owners, paid, received];
const four = value => Math.round(value * 10000) / 10000;

export function foreignOwners(host, values) {
  const outside = values.get('W') - (values.get(host) ?? 0);
  const known = [...values].filter(([k]) => k !== host && k !== 'W');
  const undisclosed = Math.max(0, outside - total(known.map(([, v]) => v)));
  const base = undisclosed + total(known.map(([, v]) => Math.max(0, v)));
  const amounts = new Map(
    known
      .filter(([, v]) => v > 0 && v / base >= 0.001)
      .map(([k, v]) => [k, Number((v / base).toPrecision(4))]),
  );
  amounts.set(
    'other',
    Number((1 - total([...amounts.keys()].sort().map(k => amounts.get(k)))).toFixed(5)),
  );
  return amounts;
}
function compareOwners(r, codes) {
  const rows = r.facts.filter(f => f.indicator === owners && f.source_id === 'oecd_fdi_last_owner');
  const hosts = new Set(rows.map(f => f.iso3));
  assert.equal(hosts.size, 5);
  const groups = new Map();
  for (const p of readTable('data/raw/last_owner/oecd_ult.csv', s =>
    s.includes(',LE_FA_F,USD_EXC,DI,NET_FDI,ALL,D,S1,'),
  )) {
    const { REF_AREA: host, COUNTERPART_AREA: owner, OBS_VALUE: v, TIME_PERIOD: year } = p;
    if (!hosts.has(host) || !v || (!codes.has(owner) && owner !== 'W')) {
      continue;
    }
    if (
      p.LEVEL_COUNTERPART !== 'ULT' ||
      p.FREQ !== 'A' ||
      p.ACTIVITY !== '_T' ||
      p.FDI_COLLECTION_ID !== 'CTRY_IND'
    ) {
      continue;
    }
    assert.equal(p.UNIT_MULT, '6');
    assert(Number.isFinite(+v));
    const k = host + '/' + year;
    if (!groups.has(k)) {
      groups.set(k, new Map());
    }
    const set = groups.get(k);
    assert(!set.has(owner), k + '/' + owner);
    set.set(owner, +v);
  }
  for (const host of hosts) {
    const latest = [...groups]
      .filter(([name, v]) => name.startsWith(host + '/') && v.size > 10 && v.has('W'))
      .map(([name]) => name)
      .sort()
      .at(-1);
    const year = latest.split('/')[1];
    const expected = foreignOwners(host, groups.get(latest));
    for (const f of rows.filter(row => row.iso3 === host)) {
      assert(f.year === year && f.unit === 'share' && f.quality === 'estimated', key(f));
      r.add(
        f,
        expected.get(f.category),
        'OECD ultimate positions. Removed home ownership, separated negative and undisclosed amounts, then checked the small-holder residual.',
      );
      expected.delete(f.category);
    }
    assert.equal(expected.size, 0);
  }
}

function donorMedians(r, levels) {
  const missed = [];
  for (const indicator of [paid, received]) {
    const all = r.facts.filter(f => f.indicator === indicator);
    const measured = all.filter(f => f.quality === 'measured');
    for (const f of all.filter(f => f.method_id.endsWith('_fill'))) {
      if (f.iso3 === 'WLD' && indicator === received) {
        continue;
      }
      const pool = measured.filter(p => levels.get(p.iso3) === levels.get(f.iso3));
      const donors = pool.length < (indicator === received ? 5 : 1) ? measured : pool;
      const calculated = middle(donors.map(p => Number(p.value)));
      const compared = four(calculated);
      if (!f.locator.includes(' ' + donors.length + ' ') || compared !== +f.value) {
        missed.push([key(f), f.value, calculated, donors.length, f.locator]);
        continue;
      }
      r.add(
        f,
        compared,
        'Median of ' +
          donors.length +
          ' published donor ratios. Excluded income proxies and other fills. Recalculation at table precision.',
      );
    }
  }
  console.log('Donor medians needing unrounded returns', missed.length, missed.slice(0, 4));
}

const readYears = (table, iso, entry, item, years) =>
  years.map(y => table.get([iso, entry, item, y].join('/')));
async function compareIncome(r) {
  const data = new Map();
  const gdp = new Map();
  for (const row of JSON.parse(readFileSync('data/raw/tourism/NY.GDP.MKTP.CD.json', 'utf8'))[1]) {
    assert.equal(row.indicator.id, 'NY.GDP.MKTP.CD');
    if (row.value > 0) {
      gdp.set(row.countryiso3code + '/' + row.date, row.value);
    }
  }
  // The by-instrument file includes 2022 and 2023. The additional return covers Kuwait and Eswatini back to 2021.
  for (const file of ['bop_kinds', '../next_facts/kwbop']) {
    for await (const [, host, entry, series, unit, freq, year, amount] of observations(
      file,
      'IMF.STA:BOP',
    )) {
      if (
        !amount ||
        !['2021', '2022', '2023'].includes(year) ||
        !['CD_T', 'DB_T'].includes(entry)
      ) {
        continue;
      }
      if (!['D_F5_D4S', 'P_F5_D4S', 'D_F5_D42S', 'D_F5_D43S'].includes(series)) {
        continue;
      }
      assert(unit === 'USD' && freq === 'A' && Number.isFinite(+amount));
      const id = [host, entry, series, year].join('/');
      if (data.has(id)) {
        assert(Math.abs(data.get(id) - Number(amount)) < 0.01, id);
      }
      data.set(id, +amount);
    }
  }
  for (const entry of ['CD_T', 'DB_T']) {
    const years = ['2021', '2022', '2023'];
    const amounts = code => total(readYears(data, 'KWT', entry, code, years));
    const income = amounts('D_F5_D4S');
    const dividend = amounts('D_F5_D42S');
    const retained = amounts('D_F5_D43S');
    console.log('KWT', entry, { income, dividend, retained });
    assert(Math.abs(income - dividend - retained) < 0.01);
  }
  const short = [];
  for (const f of r.facts.filter(
    f => [paid, received].includes(f.indicator) && f.quality === 'measured',
  )) {
    const entry = f.indicator === paid ? 'DB_T' : 'CD_T';
    const years = f.locator.match(/\b202[123]\b/g);
    assert(years.length >= 2 && years.at(-1) === f.year, key(f));
    const available = years.filter(
      y => gdp.has(f.iso3 + '/' + y) && data.has([f.iso3, entry, 'D_F5_D4S', y].join('/')),
    );
    if (available.length < 2) {
      continue;
    }
    const amounts = id => total(readYears(data, f.iso3, entry, id, available));
    const direct = amounts('D_F5_D4S');
    const portfolio = amounts('P_F5_D4S');
    const income = direct + (Number.isFinite(portfolio) ? portfolio : 0);
    const basis = total(available.map(y => gdp.get(f.iso3 + '/' + y)));
    const labour = r.known(f.iso3, 'labour_share');
    const ratio =
      f.indicator === paid
        ? Math.min(1, income / basis / (1 - Number(labour.value)))
        : income / basis;
    const value = four(Math.max(0, ratio));
    if (available.length !== years.length) {
      short.push([f.indicator, Math.abs(value - Number(f.value))]);
      continue;
    }
    if (entry === 'CD_T') {
      assert(f.locator.includes('P_F5_D4S') === Number.isFinite(portfolio), key(f));
    }
    console.log(
      'Complete',
      key(f),
      f.value,
      value,
      Number.isFinite(portfolio) ? 'both' : 'direct only',
    );
    r.add(
      f,
      value,
      'IMF ' +
        entry +
        (Number.isFinite(portfolio) ? ' direct and portfolio equity' : ' direct equity only') +
        ', including retained earnings, over World Bank GDP of ' +
        years.join('–') +
        (f.indicator === paid ? ' times the non-labour share.' : '.'),
    );
  }
  for (const indicator of [paid, received]) {
    const gaps = short.filter(([id]) => id === indicator).map(([, gap]) => gap);
    console.log('Partial dates only', indicator, gaps.length, 'median difference', middle(gaps));
  }
}
export async function compareProfits(r) {
  const levels = new Map(
    readTable('data/taxonomy/countries.csv').map(p => [p.iso3, p.income_level]),
  );
  compareOwners(r, new Set(levels.keys()));
  donorMedians(r, levels);
  await compareIncome(r);
}
