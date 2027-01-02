import assert from 'node:assert/strict';
import { readTable } from './csv.mjs';
import { readXlsx } from './office.mjs';
import { middle, total } from './review-edition.mjs';

export const currencies = ['exports_billed_in', 'imports_billed_in', 'monetary_regime'];
export function invoiceReview({ facts, add }) {
  const currenciesAtHome = new Map('USA PRI GUM VIR ASM MNP'.split(' ').map(iso => [iso, 'USD']));
  for (const r of facts.filter(f => f.indicator === 'monetary_regime')) {
    const [kind, anchor, union] = r.category.split('|');
    if (union === 'EMU' || (kind === 'dollarised' && anchor === 'EUR')) {
      currenciesAtHome.set(r.iso3, 'EUR');
    }
    if (kind === 'dollarised' && anchor === 'USD') {
      currenciesAtHome.set(r.iso3, 'USD');
    }
  }
  const meta = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r]));
  const [header, ...body] = readXlsx(
    'data/raw/invoicing/invoicing_2025.xlsx',
    'xl/worksheets/sheet2.xml',
  );
  const column = name => {
    const index = header.indexOf(name);
    assert(index >= 0, name);
    return row => row[index];
  };
  const year = column('year'),
    place = column('ISO3C');
  const before = 0.248,
    change = 0.024;
  assert.equal(before + change, 0.272);
  let compared = 0;
  for (const side of ['Export', 'Import']) {
    const indicator = side.toLowerCase() + 's_billed_in';
    const usd = column(side + 'USD_20'),
      eur = column(side + 'EUR_20'),
      home = column(side + 'Home_20');
    const current = new Map();
    for (const row of body) {
      const iso = place(row) === 'UVK' ? 'XKX' : place(row);
      if (!meta.has(iso) || usd(row) === '' || usd(row) === undefined) {
        continue;
      }
      if (current.has(iso) && +year(row) < +year(current.get(iso).row)) {
        continue;
      }
      const code = currenciesAtHome.get(iso);
      const amounts = { USD: Number(usd(row)), EUR: Number(eur(row) || 0) };
      if (code) {
        amounts[code] += Number(home(row) || 0);
      } else if (home(row) !== '' && home(row) !== undefined) {
        amounts.own = Number(home(row));
      }
      amounts.other = Math.max(0, 100 - total(Object.values(amounts)));
      assert(Object.values(amounts).every(Number.isFinite));
      current.set(iso, { row, amounts });
    }
    const eligible = [...current].filter(
      ([iso, { amounts }]) => iso !== 'WLD' && iso !== 'CHN' && 'own' in amounts,
    );
    function typical(iso) {
      const target = meta.get(iso);
      const income = eligible.filter(([c]) => meta.get(c).income_level === target.income_level);
      const similar = income.filter(([c]) => meta.get(c).region === target.region);
      const pool =
        target.income_level && similar.length >= 4
          ? similar
          : target.income_level && income.length >= 4
            ? income
            : eligible;
      const m = Object.fromEntries(
        ['USD', 'EUR', 'other', 'own'].map(k => [k, middle(pool.map(([, r]) => r.amounts[k]))]),
      );
      return { m, n: pool.length };
    }
    const direction = side === 'Export' ? 'exports' : 'imports';
    for (const [iso, group] of Map.groupBy(
      facts.filter(
        f => f.indicator === indicator && (f.method_id !== 'm_billed_fill' || f.iso3 === 'WLD'),
      ),
      r => r.iso3,
    )) {
      const published = current.get(iso);
      const from = published ? year(published.row) : iso === 'CHN' ? '2024' : '2023';
      let shares, note;
      if (published) {
        shares = Object.fromEntries(
          Object.entries(published.amounts).map(([k, v]) => [k, v / 100]),
        );
        note =
          'Global Currencies Database, 29 August 2025, sheet 2. Latest ' +
          side +
          'USD_20 entry for ' +
          iso +
          ' in ' +
          from +
          ' and its ' +
          direction +
          ' columns. Group home currency with the dollar or euro where used. Other is the rest. Compared at four significant digits.';
      } else {
        assert(['WLD', 'CHN'].includes(iso));
        const { m, n } = typical(iso);
        if (iso === 'CHN') {
          delete m.own;
          const base = total(Object.values(m));
          shares = {
            own: 0.272,
            ...Object.fromEntries(Object.entries(m).map(([k, v]) => [k, (0.728 * v) / base])),
          };
          note =
            'Calculation only. The reported 2024 share of goods payments in yuan is 27.2%, up 2.4 points from 2023. Both reports describe the same payments. Applied to ' +
            direction +
            ' as an assumption, with the other 72.8% divided using ' +
            n +
            ' Global Currencies Database peers. It gives no separate observation of invoice currencies.';
        } else {
          const base = total(Object.values(m));
          shares = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v / base]));
          note =
            'Global Currencies Database, 29 August 2025. Normalised medians of the latest ' +
            direction +
            ' shares of ' +
            n +
            ' economies with their own currency and full shares. The year labels the estimate. The donor years vary.';
        }
      }
      assert.deepEqual(
        group.map(r => r.category).sort(),
        Object.keys(shares).sort(),
        iso + ' ' + side,
      );
      for (const f of group) {
        assert.equal(f.year, from, iso + ' ' + side);
        const second = shares[f.category];
        const rounded = Number(second.toPrecision(4));
        assert.equal(f.source_id, iso === 'CHN' ? 'pboc_rmb_2025' : 'invoicing_2025');
        add(f, second, note, { rounded });
        compared++;
      }
    }
    console.log(
      side,
      'verified',
      current.size,
      'published profiles. Median donors for world and China',
      typical('WLD').n,
      typical('CHN').n,
    );
  }
  assert.equal(compared, 926);
}
