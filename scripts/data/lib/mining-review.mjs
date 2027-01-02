import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { createInterface } from 'node:readline';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { parseLine, readTable } from './csv.mjs';
import { accounts } from './figaro-review.mjs';
import { average, middle, total } from './review-edition.mjs';

export const mining = ['sector_export_share', 'sector_inputs', 'sector_value_added', 'exports'];
export function isMined(code) {
  if (!/^\d{6}$/.test(code)) {
    return false;
  }
  const chapter = +code.slice(0, 2),
    heading = +code.slice(2, 4);
  if (chapter === 25) {
    return (heading > 0 && heading < 20) || (heading >= 24 && heading <= 30);
  }
  if (chapter === 26) {
    return heading > 0 && heading <= 17;
  }
  if (chapter === 27) {
    return [1, 2, 3, 9, 11].includes(heading);
  }
  return code.startsWith('7108') || ['710210', '710221', '710231', '710310'].includes(code);
}
/** In the same pass, a caller can inspect each reconciled mining flow in thousands of dollars. */
export async function trade(onMined) {
  const archive = 'data/raw/baci/BACI_HS22_V202601.zip';
  const table = execFileSync('unzip', ['-p', archive, 'country_codes_V202601.csv'], {
    encoding: 'utf8',
  });
  const iso = new Map(
    table
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map(l => parseLine(l))
      .map(p => [p[0], p.at(-1)]),
  );
  const stream = spawn('unzip', ['-p', archive, 'BACI_HS22_Y2024_V202601.csv']);
  const done = once(stream, 'close');
  const totals = new Map();
  for await (const line of createInterface({ input: stream.stdout, crlfDelay: Infinity })) {
    if (line === 't,i,j,k,v,q') {
      continue;
    }
    const [year, seller, buyer, code, amount, weight] = line.split(',');
    assert(year === '2024' && Number.isFinite(+amount));
    const owner = iso.get(seller);
    assert(owner, seller);
    if (!totals.has(owner)) {
      totals.set(owner, { all: 0, mined: 0 });
    }
    const t = totals.get(owner);
    t.all += +amount;
    if (isMined(code.padStart(6, '0'))) {
      t.mined += +amount;
      if (onMined) {
        const to = iso.get(buyer);
        assert(to && amount.trim() && +amount >= 0, line);
        onMined(owner, to, code.padStart(6, '0'), +amount, weight?.trim());
      }
    }
  }
  assert.equal((await done)[0], 0);
  return totals;
}
function earnings() {
  const rents = new Map();
  for (const kind of ['PETR', 'NGAS', 'MINR', 'COAL']) {
    const code = 'NY.GDP.' + kind + '.RT.ZS';
    const [meta, observations] = JSON.parse(
      readFileSync('data/raw/economy_ama/wdi_' + code + '_from2005.json'),
    );
    assert.equal(meta.lastupdated, '2026-12-16');
    for (const r of observations) {
      if (!(r.value > 0)) {
        continue;
      }
      assert.equal(r.indicator.id, code);
      const id = r.countryiso3code;
      if (!rents.has(id)) {
        rents.set(id, {});
      }
      const annual = rents.get(id);
      annual[r.date] = (annual[r.date] ?? 0) + r.value / 100;
    }
  }
  return new Map(
    [...rents].map(([iso, annual]) => [iso, average(Object.values(annual).slice(-3))]),
  );
}
export function miningShare(thousands, gdp, added, inputs) {
  assert(thousands >= 0 && gdp > 0 && added > 0 && inputs >= 0 && inputs < 1);
  const raw = (thousands * 1000 * (1 - inputs)) / (gdp * added);
  return {
    raw,
    limited: +Math.min(0.95, raw).toPrecision(4),
    result: raw > 1.5 ? 'differs_open' : raw > 0.95 ? 'differs_explained' : 'agrees',
  };
}
export async function miningReview({ facts, known, add, state }) {
  const accountsByPlace = accounts(),
    rents = earnings();
  const sales = await trade();
  const inputRows = Map.groupBy(
    facts.filter(f => f.indicator === 'sector_inputs' && f.category.startsWith('mining|')),
    f => f.iso3,
  );
  const input = new Map([...inputRows].map(([iso, rows]) => [iso, total(rows.map(r => +r.value))]));
  const added = iso => Number(known(iso, 'sector_value_added', 'mining')?.value);
  const fallback = middle(
    [...input].filter(([iso]) => iso !== 'WLD' && added(iso) > 0.03).map(([, v]) => v),
  );
  const rows = facts.filter(f => f.indicator === 'sector_export_share' && f.category === 'mining');
  const oecd = new Map(
    rows.filter(r => r.source_id === 'oecd_tiva' && r.iso3 !== 'WLD').map(r => [r.iso3, +r.value]),
  );
  const countries = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r]));
  const levels = ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income'];
  // Values used by the earlier calculation, before the national accounts reconciliation.
  const earlier = {
    DZA: [0.11401, 0.8175],
    AZE: [0.28293, 0.7323],
    OMN: [0.35302, 0.7666],
    ZWE: [0.16424, 0.3972],
  };
  const capped = [],
    open = [];
  let count = 0,
    near = 0,
    named = 0;
  for (const f of rows.filter(r => state(r) === 'expired')) {
    const { iso3 } = f;
    if (f.source_id === 'cepii_baci') {
      const sums = sales.get(iso3);
      const gdp = accountsByPlace.get(iso3)?.['Gross Domestic Product (GDP)'];
      assert(
        f.year === '2024' &&
          gdp > 0 &&
          sums?.all * 1000 >= 0.5 * gdp * Number(known(iso3, 'exports').value),
        iso3 + ' coverage',
      );
      const { raw, limited, result } = miningShare(
        sums.mined,
        gdp,
        added(iso3),
        input.get(iso3) ?? fallback,
      );
      let replacement;
      if (earlier[iso3]) {
        const [va, old] = earlier[iso3];
        assert.equal(
          miningShare(sums.mined, gdp, va, input.get(iso3) ?? fallback).limited,
          old,
          iso3,
        );
        assert(+f.value === limited || +f.value === old);
        const shareOfSales = added(iso3) / (1 - (input.get(iso3) ?? fallback));
        replacement = {
          value: limited,
          locator:
            f.locator.split('sales of mining:')[0] +
            'sales of mining: ' +
            (shareOfSales * 100).toFixed(1) +
            '% of GDP',
          note:
            'Recalculated after updating mining value added from national accounts. The previous share was ' +
            (old * 100).toFixed(2) +
            '%. The numerator and the 2024 GDP series did not change.',
        };
      } else {
        assert.equal(limited, +f.value, iso3);
      }
      if (raw > 0.95) {
        capped.push(iso3);
      }
      if (raw > 1.5) {
        open.push(iso3);
      }
      const ceiling =
        raw > 0.95
          ? ' The model limits this ratio to 95%.'
          : ' Within the 95% limit. Compared at four significant digits.';
      const problem =
        raw > 1.5
          ? ' Customs exports exceed estimated production by more than half. Transit trade and the domestic sales estimate remain unresolved.'
          : '';
      add(
        f,
        raw,
        'BACI HS22 January 2026 edition, 2024. Unrefined goods and rough gems in thousands of dollars converted to dollars over UN GDP and estimated mining sales per dollar of GDP. ' +
          (input.has(iso3) ? 'Domestic input share.' : 'Median input share.') +
          ceiling +
          problem,
        { rounded: limited, result, replacement },
      );
      count++;
      continue;
    }
    let donors, precision, explanation;
    if (f.method_id === 'm_mining_export_share_fill') {
      const rent = rents.get(iso3);
      const distance = c => Math.abs(Math.log(rents.get(c) / rent));
      donors = [...oecd.keys()]
        .filter(c => rents.get(c) >= 0.01 && c !== iso3)
        .sort((a, b) => distance(a) - distance(b))
        .slice(0, 8);
      assert.equal(f.year, '2024');
      assert(f.locator.includes(donors.join(' ')), iso3);
      precision = 4;
      near++;
      explanation =
        'Eight nearest OECD donors by ratio of oil, gas, coal and mineral rents, using the last three positive World Bank observations.';
    } else {
      assert.equal(f.method_id, 'm_fill_median');
      assert.equal(f.year, '2022');
      const place = countries.get(iso3);
      const all = [...oecd.keys()].filter(c => c !== iso3);
      const same = all.filter(c => countries.get(c).income_level === place.income_level);
      const region = same.filter(c => countries.get(c).region === place.region);
      const adjacent = all.filter(
        c =>
          Math.abs(
            levels.indexOf(countries.get(c).income_level) - levels.indexOf(place.income_level),
          ) <= 1,
      );
      donors = iso3 === 'WLD' ? all : [region, same, adjacent, all].find(pool => pool.length >= 4);
      assert.deepEqual(donors.toSorted(), f.locator.match(/\b[A-Z]{3}\b/g).sort(), iso3);
      precision = 5;
      named++;
      explanation =
        'Matched all ' + donors.length + ' named OECD donors by region and income where possible.';
    }
    const estimate = middle(donors.map(c => oecd.get(c)));
    add(
      f,
      estimate,
      explanation +
        ' Median of 2022 TiVA mining export shares. Compared at ' +
        precision +
        ' significant digits.',
      { source: 'oecd_tiva', year: '2022', rounded: +estimate.toPrecision(precision) },
    );
  }
  console.log(
    'Mining',
    count,
    'ratios,',
    near,
    'rent medians,',
    named,
    'income medians. Capped',
    capped.join(' '),
    'of which unresolved',
    open.join(' '),
  );
  assert.deepEqual([count, near, named, capped.length, open.length], [48, 10, 23, 26, 14]);
}
