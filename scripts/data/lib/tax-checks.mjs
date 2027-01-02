// Quantify what the recorded, rounded percentages can establish. An optional local WoRLD
// snapshot checks full precision separately. No partial comparison becomes a model sign-off.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { middle, key, total } from './review-edition.mjs';
import { readTable } from './csv.mjs';
export const revenue = ['tax_revenue', 'tax_by_type', 'government_spending', 'government_balance'];
const six = x => Number(x.toPrecision(6));
export function interval(percent) {
  assert(/^\d+\.\d+$/.test(percent));
  const half = 0.5 * 10 ** -percent.split('.')[1].length;
  return [Math.max(0, +percent - half) / 100, (+percent + half) / 100];
}
export function revenueBounds(taxText, receiptsText, income) {
  const [a, b] = interval(taxText),
    [c, d] = interval(receiptsText);
  assert(c > 0 && income > 0);
  return [six(income * Math.min(a / d, 1)), six(income * Math.min(b / c, 1))];
}
const taxItem = 'D2_D5_D91_D61_M_D612_M_D614_M_D995';
function cyprus() {
  const value = (file, unit) => {
    const cube = JSON.parse(
      readFileSync('data/raw/check_state_taxes/cyprus' + file + '.json', 'utf8'),
    );
    const dimensions = {
      na_item: taxItem,
      geo: 'CY',
      sector: 'S13',
      time: '2024',
      unit,
      freq: 'A',
    };
    const index = cube.id.reduce(
      (acc, k, i) => acc * cube.size[i] + cube.dimension[k].category.index[dimensions[k]],
      0,
    );
    assert(Number.isFinite(cube.value[index]));
    return cube.value[index];
  };
  return { tax: value('', 'PC_GDP') / 100, millions: value('_money', 'MIO_NAC') };
}
// The file, if available, must cover all the countries and years in the original extract since
// 2015. Key by sector as well as year so government and central government never mix.
export function revenueRows(rows) {
  const byKey = new Map();
  for (const r of rows) {
    if (r.OBS_VALUE === '' || +r.TIME_PERIOD < 2015 || !r.INDICATOR?.endsWith('_POGDP_PT_R')) {
      continue;
    }
    const { COUNTRY: country, TIME_PERIOD: year, SECTOR: sector } = r;
    const id = [country, year, sector].join('/');
    assert(country && year && sector && Number.isFinite(+r.OBS_VALUE), id);
    if (!byKey.has(id)) {
      byKey.set(id, { sector });
    }
    const item = r.INDICATOR.split('_')[0];
    const bucket = byKey.get(id);
    assert.equal(bucket[item], undefined, id + ' ' + item);
    bucket[item] = +r.OBS_VALUE / 100;
  }
  assert(byKey.size > 0, 'Missing WoRLD levels or GDP units');
  return byKey;
}
export function amountsFromRows(byKey, id, income, reportedTax) {
  const m = byKey.get(id);
  assert(m?.G1 > 0, id + ' missing receipts');
  if (reportedTax !== undefined) {
    return { gross: reportedTax, receipts: m.G1, all: income * Math.min(1, reportedTax / m.G1) };
  }
  assert(m.G11 > 0, id + ' missing taxes');
  let social = m.G121;
  if (social === undefined) {
    if (m.G13 !== undefined && m.G14 !== undefined) {
      social = Math.max(0, m.G1 - m.G11 - m.G13 - m.G14);
    } else {
      const peers = [...byKey.values()].filter(
        r => r.sector === m.sector && r.G11 > 0.005 && r.G121 !== undefined,
      );
      const ratio = middle(peers.map(r => r.G121 / r.G11));
      social = Math.min(Math.max(0, m.G1 - m.G11), m.G11 * ratio);
    }
  }
  const gross = m.G11 + social;
  const all = income * Math.min(1, gross / m.G1);
  const parts = {
    income: m.G1111 ?? 0,
    profit: m.G1112 ?? 0,
    social,
    consumption: m.G114 ?? 0,
    property: m.G113 ?? 0,
    trade: m.G115 ?? 0,
  };
  parts.other = Math.max(0, gross - total(Object.values(parts)));
  const divisor = total(Object.values(parts));
  assert(divisor > 0);
  return {
    gross,
    receipts: m.G1,
    all,
    composition: Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, v / divisor])),
  };
}
export function taxReview({ facts, state, known }) {
  const path = process.argv.find(s => s.startsWith('--world='))?.slice(8);
  const archive = path ? revenueRows(readTable(path)) : undefined;
  const selected = facts.filter(
    f =>
      ['tax_revenue', 'tax_by_type'].includes(f.indicator) &&
      state(f) === 'expired' &&
      f.method_id === 'm_state_tax_coverage',
  );
  const countries = Object.groupBy(selected, f => f.iso3);
  const counts = { totals: 0, types: 0, exact: 0, unresolved: 0 };
  for (const [iso, rows] of Object.entries(countries)) {
    const sum = known(iso, 'tax_revenue');
    const spend = known(iso, 'government_spending');
    const balance = known(iso, 'government_balance');
    const receipts = +spend.value + +balance.value;
    const [, taxText, year, revenueText] = sum.locator.match(
      /([\d.]+)% of GDP; over IMF WoRLD revenue G1 (\d{4}) \(([\d.]+)% of GDP\)/,
    );
    const sector = iso === 'CYP' ? 'S13' : sum.locator.match(/sector (S13(?:11MIXED)?),/)[1];
    const id = [iso, year, sector].join('/');
    const [low, high] = revenueBounds(taxText, revenueText, receipts);
    assert(+sum.value >= low && +sum.value <= high, id + ' outside rounded interval');
    assert.equal(spend.year, sum.year);
    const cy = iso === 'CYP' ? cyprus() : undefined;
    if (cy) {
      assert.equal((cy.tax * 100).toFixed(1), taxText);
      assert.equal(six((receipts * cy.tax) / (Number(revenueText) / 100)), +sum.value);
      console.log(
        'Cyprus reported tax share and amount',
        cy,
        'reproduce the saved calculation using the rounded revenue denominator',
      );
    }
    const exact = archive ? amountsFromRows(archive, id, receipts, cy?.tax) : undefined;
    if (exact) {
      assert.equal((exact.receipts * 100).toFixed(2), revenueText, id);
      assert.equal((exact.gross * 100).toFixed(cy ? 1 : 2), taxText, id);
    }
    for (const f of rows) {
      const part = f.indicator === 'tax_by_type';
      if (part) {
        assert(f.locator.includes('sector ' + sector + ', ' + year + ':'), id);
        const printed = f.locator.match(/this kind is ([\d.]+)%/)[1];
        const [a, b] = interval(printed);
        assert(+f.value >= six(a * low) && +f.value <= six(b * high), key(f));
        counts.types++;
      } else {
        counts.totals++;
      }
      if (exact) {
        const value = part ? exact.all * exact.composition[f.category] : exact.all;
        if (six(value) === +f.value) {
          counts.exact++;
        } else {
          console.warn('Edition differs', key(f), f.value, 'against', value);
        }
      }
    }
  }
  assert.equal(counts.totals, 54);
  assert.equal(counts.types, 330);
  assert.equal(Object.keys(countries).length, 55);
  counts.unresolved = selected.length - counts.exact;
  console.log('Revenue intervals in 55 countries', counts);
  if (!archive) {
    console.log(
      'Full precision unavailable. Supply the complete local 2015 onward extract with --world=FILE when authorised.',
    );
  }
}
