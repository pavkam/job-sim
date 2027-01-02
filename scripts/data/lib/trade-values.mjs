import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readTable } from './csv.mjs';
import { total, middle } from './review-edition.mjs';
import { measuresByYear } from './partner-exports.mjs';

export const travel = ['tourism_receipts_share_gdp', 'tourism_spending_abroad_share_gdp'];
export const commodities = ['world_price_share_exports', 'world_price_share_imports'];

export function series(folder) {
  const maps = new Map();
  return (code, iso) => {
    if (!maps.has(code)) {
      const [m, rows] = JSON.parse(readFileSync('data/raw/' + folder + '/' + code + '.json'));
      assert.equal(m.pages, 1);
      assert.equal(m.lastupdated, '2026-12-16');
      assert(rows.every(r => r.indicator.id === code));
      maps.set(
        code,
        new Map(
          rows
            .filter(r => Number.isFinite(r.value))
            .map(r => [r.countryiso3code + r.date, r.value]),
        ),
      );
    }
    return y => maps.get(code).get(iso + y);
  };
}

export function travelReview({ facts, add }) {
  const wdi = series('tourism'),
    absent = [],
    off = [];
  let exact = 0;
  for (const f of facts.filter(f => travel.includes(f.indicator))) {
    const { iso3, year } = f;
    const credit = f.indicator === travel[0],
      prefix = credit ? 'BX' : 'BM';
    assert(f.locator.includes(credit ? 'CD_T' : 'DB_T'));
    const services = wdi(prefix + '.GSR.NFSV.CD', iso3)(year);
    const pct = wdi(prefix + '.GSR.TRVL.ZS', iso3)(year);
    const gdp = wdi('NY.GDP.MKTP.CD', iso3)(year);
    if (![services, pct, gdp].every(Number.isFinite)) {
      absent.push(iso3 + prefix + year);
      continue;
    }
    assert(gdp > 0 && pct >= 0 && pct <= 100 && services > 0);
    const second = (services * pct) / (100 * gdp);
    const measured = Number(f.value);
    const matches = Number(second.toPrecision(6)) === measured;
    const within = Math.abs(second - measured) <= 0.005 * Math.max(measured, second);
    if (matches) {
      exact++;
    }
    if (!within) {
      off.push(iso3 + prefix + year);
    }
    const flow = credit ? 'Visitors spending here (credit)' : 'Residents spending abroad (debit)';
    const note =
      flow +
      '. WDI, 16 December 2026. ' +
      year +
      ' travel share of services (' +
      prefix +
      '.GSR.TRVL.ZS) times ' +
      prefix +
      '.GSR.NFSV.CD divided by GDP in dollars. The balance of payments also feeds WDI. ' +
      (matches
        ? 'Agrees at six significant digits.'
        : within
          ? 'The difference is under half a percent.'
          : 'The difference exceeds half a percent and remains unexplained.');
    add(f, second, note, { source: 'wb_wdi_2', result: within ? 'agrees' : 'differs_open' });
  }
  console.log('Travel exact', exact, 'open differences', off, 'without same-year inputs', absent);
  assert.deepEqual(absent.sort(), [
    'CUWBM2025',
    'CUWBX2025',
    'LBYBX2023',
    'SXMBM2025',
    'SXMBX2025',
  ]);
  assert.deepEqual(off.sort(), ['CANBX2025', 'MDVBM2025']);
  assert.equal(exact, 368);
}

export function commodityReview({ facts, add }) {
  const wdi = series('world_price');
  const countries = new Map(readTable('data/taxonomy/countries.csv').map(r => [r.iso3, r]));
  const rents = new Map();
  function rent(c) {
    if (!rents.has(c)) {
      const series = ['PETR', 'NGAS', 'COAL'].map(code => wdi('NY.GDP.' + code + '.RT.ZS', c));
      for (let y = 2025; y >= 2008; y--) {
        const values = series.map(fn => fn(y)).filter(Number.isFinite);
        if (values.length) {
          rents.set(c, total(values) / 100);
          break;
        }
      }
    }
    return rents.get(c) ?? 0;
  }
  const keys = { food: 'FOOD', fuel: 'FUEL', metals: 'MMTL' };
  const levels = ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income'];
  for (const indicator of commodities) {
    const selling = indicator === commodities[0];
    const trade = selling ? 'TX' : 'TM';
    for (const [category, code] of Object.entries(keys)) {
      const rows = facts.filter(f => f.indicator === indicator && f.category === category);
      const raw = new Map();
      for (const f of rows.filter(
        r => r.source_id === 'wb_world_price_goods' && r.iso3 !== 'WLD',
      )) {
        const years = f.locator.match(/20\d\d/g);
        assert(years.includes(f.year) && years.length <= 3);
        const all = f.locator.match(/(?:BX|BM)\.GSR\.GNFS\.CD|NE\.(?:EXP|IMP)\.GNFS\.CD/)?.[0];
        assert(
          [
            selling ? 'BX.GSR.GNFS.CD' : 'BM.GSR.GNFS.CD',
            selling ? 'NE.EXP.GNFS.CD' : 'NE.IMP.GNFS.CD',
          ].includes(all),
        );
        const goods = trade + '.VAL.' + code + '.ZS.UN';
        assert(f.locator.includes(goods));
        raw.set(
          f.iso3,
          measuresByYear(
            years,
            wdi(goods, f.iso3),
            wdi(trade + '.VAL.MRCH.CD.WT', f.iso3),
            wdi(all, f.iso3),
          ),
        );
      }
      for (const f of rows.filter(r => r.method_id === 'm_world_price_share_fill')) {
        const here = countries.get(f.iso3),
          income = here.income_level;
        const all = [...raw.keys()].filter(c => c !== f.iso3);
        const cost = rent(f.iso3);
        const comparable =
          selling && cost >= 0.05
            ? all.filter(c => rent(c) >= cost / 2 && rent(c) <= cost * 2)
            : [];
        const same = all.filter(c => countries.get(c).income_level === income);
        const within = same.filter(c => countries.get(c).region === here.region);
        const near = all.filter(
          c =>
            Math.abs(levels.indexOf(income) - levels.indexOf(countries.get(c).income_level)) <= 1,
        );
        const donors = (income ? [comparable, within, same, near, all] : [comparable, all]).find(
          a => a.length >= 4,
        );
        assert(
          f.locator.includes('median of ' + donors.length + ' countries'),
          f.iso3 + ' ' + f.locator,
        );
        const second = middle(donors.map(c => raw.get(c)));
        add(
          f,
          second,
          'WDI, 16 December 2026. Median of ' +
            donors.length +
            ' estimates for ' +
            category +
            ' using ' +
            trade +
            '.VAL.' +
            code +
            '.ZS.UN. Applied the merchandise fraction separately in each selected year before averaging the donor shares. ' +
            (donors === comparable
              ? 'Matched resource rents.'
              : 'Matched region and income where possible.') +
            ' Compared at four decimals.',
          { source: 'wb_world_price_goods', rounded: Number(second.toFixed(4)) },
        );
      }
    }
  }
}
