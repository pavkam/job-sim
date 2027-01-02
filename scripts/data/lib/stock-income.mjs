// Stocks in the IIP and flows in the balance of payments use different directions and instruments.
import assert from 'node:assert/strict';
import { observations } from './position-pairs.mjs';
import { key } from './review-edition.mjs';

const sides = {
  A_P: 'foreign_assets_share_gdp',
  L_P: 'foreign_liabilities_share_gdp',
  CD_T: 'investment_income_received_share_gdp',
  DB_T: 'investment_income_paid_share_gdp',
};
export const amounts = Object.values(sides);
const holdings = {
  IIP: 'all',
  D: 'direct',
  P_F5_MV: 'shares',
  P_F3_MV: 'bonds',
  O: 'loans',
  R: 'reserves',
  F_F7_T: 'derivatives',
};
const flows = {
  _T_F_D4P: 'all',
  D_F_D4P: 'direct',
  P_F5_D4S: 'shares',
  P_F3_D41: 'bonds',
  O_F_D4P: 'loans',
  R_F_D4P: 'reserves',
};

export function positionYears(years) {
  const best = sides =>
    [...years.keys()]
      .filter(y => {
        const row = years.get(y);
        return (
          y >= '2022' && y <= '2025' && row.gdp > 0 && sides.every(k => row.values.has(k + '/all'))
        );
      })
      .sort()
      .at(-1);
  const both = best(['A_P', 'L_P', 'CD_T', 'DB_T']);
  return { stock: both ?? best(['A_P', 'L_P']), flow: both ?? best(['CD_T', 'DB_T']) };
}

async function current(rows) {
  const data = new Map();
  function account(iso3, year) {
    if (!data.has(iso3)) {
      data.set(iso3, new Map());
    }
    const all = data.get(iso3);
    if (!all.has(year)) {
      all.set(year, { values: new Map() });
    }
    return all.get(year);
  }
  for (const f of rows.filter(f => f.indicator === 'gdp')) {
    Object.assign(account(f.iso3, f.year), { gdp: +f.value, basis: 'country GDP' });
  }
  for await (const [, iso3, code, freq, year, amount] of observations('weo_gdp', 'IMF.RES:WEO')) {
    if (!amount) {
      continue;
    }
    assert(code === 'NGDPD' && freq === 'A');
    if (+amount > 0) {
      Object.assign(account(iso3, year), { gdp: +amount, basis: 'WEO NGDPD' });
    }
  }
  for (const [name, source, series, entries] of [
    ['iip_by_kind', 'IIP', holdings, ['A_P', 'L_P']],
    ['bop_by_kind', 'BOP', flows, ['CD_T', 'DB_T']],
  ]) {
    for await (const [, iso3, entry, code, unit, freq, year, amount] of observations(
      name,
      'IMF.STA:' + source,
    )) {
      if (!amount) {
        continue;
      }
      assert(
        unit === 'USD' &&
          freq === 'A' &&
          entries.includes(entry) &&
          Object.hasOwn(series, code) &&
          Number.isFinite(+amount),
      );
      const row = account(iso3, year);
      const id = entry + '/' + series[code];
      assert(!row.values.has(id), iso3 + year + id);
      row.values.set(id, { code, amount: +amount });
    }
  }
  return data;
}

function kuwait(records) {
  // Recover the two missing positions from credit flows. The original rule takes the lower central observation.
  const excluded = new Set();
  for (const { iso3, category, entry, value } of records.values()) {
    const paired = entry === 'CD_T' ? 'A_P' : entry === 'DB_T' ? 'L_P' : undefined;
    if (!paired) {
      continue;
    }
    const asset = records.get(iso3 + '/' + paired + '/' + category);
    if (asset && value > 0.005 && value > asset.value * 0.25) {
      excluded.add(iso3);
    }
  }
  const whole = records.get('KWT/A_P/all');
  for (const kind of ['shares', 'bonds']) {
    const yields = [];
    for (const stock of records.values()) {
      if (
        stock.entry !== 'A_P' ||
        stock.category !== kind ||
        excluded.has(stock.iso3) ||
        stock.value <= 0.001
      ) {
        continue;
      }
      const receipt = records.get(stock.iso3 + '/CD_T/' + kind);
      if (receipt) {
        yields.push(receipt.value / stock.value);
      }
    }
    const rate = yields.sort((a, b) => a - b)[Math.ceil(yields.length / 2) - 1];
    const stock = records.get('KWT/A_P/' + kind);
    const amount = records.get('KWT/CD_T/' + kind).value / rate;
    whole.value += amount - stock.value;
    stock.value = amount;
    stock.note =
      'Kuwait. Credit income over lower middle yield of ' +
      yields.length +
      ' peers after excluding unusual returns.';
  }
  whole.note =
    'Kuwait. Published total less reported shares and bonds plus both estimates from income.';
}

export async function compareAccounts(r) {
  const data = await current(r.facts);
  const records = new Map();
  const wanted = r.facts.filter(
    f => amounts.includes(f.indicator) && f.source_id !== 'wb_reserves',
  );
  const used = new Set(wanted.map(f => f.iso3));
  for (const iso3 of used) {
    const years = data.get(iso3);
    const { stock, flow } = positionYears(years);
    for (const entry of Object.keys(sides)) {
      const balance = entry.endsWith('_P');
      const year = balance ? stock : flow;
      if (!year) {
        continue;
      }
      const { gdp, basis, values } = years.get(year);
      for (const [id, { code, amount }] of values) {
        if (!id.startsWith(entry + '/')) {
          continue;
        }
        const category = id.split('/')[1];
        const note =
          (balance ? 'IIP ' : 'BOP ') +
          entry +
          ' ' +
          code +
          ' in USD over ' +
          basis +
          ' of the same year.';
        records.set(iso3 + '/' + id, { iso3, year, category, entry, value: amount / gdp, note });
      }
    }
  }
  kuwait(records);
  const differences = [];
  for (const f of wanted) {
    const [entry] = Object.entries(sides).find(([, indicator]) => indicator === f.indicator);
    const id = [f.iso3, entry, f.category].join('/');
    const one = records.get(id);
    assert(one, key(f));
    const value = Number(one.value.toPrecision(4));
    assert(f.unit === 'share_of_gdp' && one.year === f.year, key(f));
    if (+f.value !== value) {
      differences.push([key(f), f.value, value]);
    } else {
      r.add(f, value, one.note);
    }
    records.delete(id);
  }
  console.log(
    'Accounts',
    wanted.length,
    'disagreements',
    differences.length,
    differences.slice(0, 6),
    'extra',
    records.size,
    [...records.keys()].slice(0, 5),
  );
  assert.equal(differences.length + records.size, 0);
}
