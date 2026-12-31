// How much of what a country sells and buys abroad has one world price: fuel, ores and metals other than steel, and food, each as a
// share of all exports or imports of goods and services. World Bank: shares of trade in goods (from customs records), trade in
// goods in dollars, and trade in goods and services in dollars. Mean of the last three years with all figures since 2008.
// The rest of the places: the middle value of similar countries (estimated).
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/world_price';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const WB = 'https://api.worldbank.org/v2/';
mkdirSync(RAW, { recursive: true });
const get = (name, url) => {
  const path = RAW + '/' + name + '.json';
  for (let k = 0; k < 4; k += 1) {
    if (process.env.RESUME !== '1' || !existsSync(path) || k > 0) {
      curl(['-g', '-s', '-L', '--compressed', '-m', '120', '--retry', '3', '-A', UA, '-o', path, url]);
    }
    try {
      const j = JSON.parse(readFileSync(path, 'utf8'));
      if (Array.isArray(j[1])) {
        return j[1];
      }
    } catch {
      // the server sometimes answers with a page of its own; ask again
    }
  }
  throw new Error('World Bank: no answer for ' + name);
};
const series = (id) => {
  const out = new Map();
  for (const r of get(id, WB + 'country/all/indicator/' + id + '?format=json&per_page=20000&date=2008:2025')) {
    if (r.value !== null && r.countryiso3code) {
      out.set(r.countryiso3code + r.date, r.value);
    }
  }
  return out;
};
const GOODS = { fuel: 'FUEL', metals: 'MMTL', food: 'FOOD' };
// What the World Bank counts under each name, so that steel is not among the metals
const SITC = { fuel: /section 3/, metals: /sections 27 .*28 .*68/s, food: /sections 0 .*1 .*4 .*22/s };
for (const [good, code] of Object.entries(GOODS)) {
  const note = get('about_' + code, WB + 'indicator/TX.VAL.' + code + '.ZS.UN?format=json')[0].sourceNote;
  if (!SITC[good].test(note)) {
    throw new Error(good + ': the World Bank describes it differently now: ' + note);
  }
}
const SIDES = {
  world_price_share_exports: { word: 'exports', part: 'TX', goods: 'TX.VAL.MRCH.CD.WT', all: 'BX.GSR.GNFS.CD', check: 'NE.EXP.GNFS.CD' },
  world_price_share_imports: { word: 'imports', part: 'TM', goods: 'TM.VAL.MRCH.CD.WT', all: 'BM.GSR.GNFS.CD', check: 'NE.IMP.GNFS.CD' },
};
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const needed = [...new Set(readdirSync('data/facts').flatMap((f) => readTable('data/facts/' + f).filter((r) => r.indicator === 'workforce').map((r) => r.iso3)))].filter((c) => meta.has(c) || c === 'WLD').sort();
// What oil, gas and coal earn, as a share of GDP: tells which places without figures live from selling fuel
const rents = ['PETR', 'NGAS', 'COAL'].map((x) => series('NY.GDP.' + x + '.RT.ZS'));
const fuelRent = (iso3) => {
  for (let y = 2025; y >= 2008; y -= 1) {
    const v = rents.map((m) => m.get(iso3 + y));
    if (v.some((x) => x !== undefined)) {
      return v.reduce((a, x) => a + (x ?? 0), 0) / 100;
    }
  }
  return 0;
};
const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const r4 = (x) => Number(x.toFixed(4));
const pct = (x) => (100 * x).toFixed(1) + '%';
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const report = {};
for (const [indicator, side] of Object.entries(SIDES)) {
  const share = Object.fromEntries(Object.entries(GOODS).map(([g, c]) => [g, series(side.part + '.VAL.' + c + '.ZS.UN')]));
  const goods = series(side.goods);
  const total = series(side.all);
  const second = series(side.check);
  const own = new Map();
  const at = (iso3, y, whole) => {
    const k = iso3 + y;
    const parts = Object.keys(GOODS).map((g) => share[g].get(k));
    if (parts.some((x) => x === undefined) || !goods.get(k) || !whole.get(k)) {
      return undefined;
    }
    // Goods that only pass through a port count in the trade in goods and not always in the total, so goods can be more than all.
    const part = goods.get(k) / Math.max(goods.get(k), whole.get(k));
    return Object.fromEntries(Object.keys(GOODS).map((g, i) => [g, (parts[i] / 100) * part]));
  };
  for (const iso3 of needed) {
    for (const [whole, code] of [[total, side.all], [second, side.check]]) {
      const years = [];
      for (let y = 2025; y >= 2008 && years.length < 3; y -= 1) {
        const v = at(iso3, y, whole);
        // Bahrain and Yemen stopped listing their oil: a year without it says nothing about a country that lives from it.
        const hides = side.word === 'exports' && fuelRent(iso3) >= 0.05 && (share.fuel.get(iso3 + y) ?? 0) < 1;
        if (v && !hides) {
          years.push([y, v]);
        }
      }
      if (years.length && !own.has(iso3)) {
        own.set(iso3, { years: years.map((x) => x[0]), code, v: Object.fromEntries(Object.keys(GOODS).map((g) => [g, mean(years.map((x) => x[1][g]))])) });
      }
    }
  }
  report[indicator] = own;
  for (const iso3 of needed) {
    const o = own.get(iso3);
    for (const g of Object.keys(GOODS)) {
      const row = { iso3, indicator, category: g, unit: 'share', method_id: 'm_world_price_share' };
      const code = side.part + '.VAL.' + GOODS[g] + '.ZS.UN';
      if (o) {
        facts.push({ ...row, value: r4(o.v[g]), year: o.years[0], source_id: 'wb_world_price_goods', locator: 'World Bank ' + code + ' x ' + side.goods + ' / ' + o.code + ', mean of ' + [...o.years].reverse().join(', '), quality: 'measured',
          note: o.years[0] < 2020 ? 'Old: the country has not reported its trade since ' + o.years[0] + '.' : '' });
      } else {
        const rent = fuelRent(iso3);
        const alike = [...own].filter(([c]) => fuelRent(c) >= rent / 2 && fuelRent(c) <= rent * 2 && c !== 'WLD').map(([c, x]) => ({ c, v: x.v[g] }));
        const oil = rent >= 0.05 && side.word === 'exports' && alike.length >= 4;
        const d = oil ? { d: alike, label: 'fuel earns between half and twice as much of GDP as here (' + pct(rent) + ')' } : donors(iso3, new Map([...own].map(([c, x]) => [c, x.v[g]])), meta);
        facts.push({ ...row, value: r4(median(d.d.map((x) => x.v))), year: '2025', source_id: 'ours_fill', locator: 'median of ' + d.d.length + ' countries: ' + d.label, quality: 'estimated', method_id: 'm_world_price_share_fill', note: 'No figure for this country was found.' });
      }
      const other = o && at(iso3, o.years[0], second);
      const mine = o && at(iso3, o.years[0], o.code === side.all ? total : second);
      if (other && mine && o.code === side.all) {
        const gap = Math.abs(other[g] - mine[g]);
        checks.push({ iso3, indicator, category: g, check: 'second_source', second_source_id: 'wb_trade_accounts', second_value: r4(other[g]), difference_pct: mine[g] ? r4((other[g] / mine[g] - 1) * 100) : '', result: gap <= 0.03 ? 'agrees' : 'differs_open', ...CHK, second_year: o.years[0], compared_value: r4(mine[g]), note: 'With all ' + side.word + ' from the national accounts in place of the balance of payments. Both take what goods they are from the same customs records.' });
      } else {
        checks.push({ iso3, indicator, category: g, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, second_year: '', compared_value: '', note: o ? 'No second figure for all ' + side.word + ' was found.' : 'Our estimate.' });
      }
    }
  }
}
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'];
writeFileSync('data/facts/economy_world_price_share.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_world_price_share.csv', toCsv(CH, checks));
writeFileSync('data/sources/economy_world_price_share.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'wb_world_price_goods', title: 'World Development Indicators: fuel, ores and metals, and food as shares of trade in goods, and all trade in dollars', publisher: 'World Bank', url: 'https://databank.worldbank.org/source/world-development-indicators', accessed: READ, licence: 'CC BY 4.0' },
  { source_id: 'wb_trade_accounts', title: 'World Development Indicators: exports and imports of goods and services, national accounts', publisher: 'World Bank', url: 'https://databank.worldbank.org/source/world-development-indicators', accessed: READ, licence: 'CC BY 4.0' },
]));
writeFileSync('data/methods/economy_world_price_share.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_world_price_share', title: 'Trade in goods with one world price', explanation: 'Oil, copper or wheat cost about the same wherever they are sold. A country that sells them can’t ask for more, and its own costs don’t change the price. So we need to know how much of its trade is in such goods.\n\nWhat counts\nFuel is coal, oil, gas and electricity. Metals are ores, scrap, raw minerals and metals other than steel. Gold is not in it, so the figure is too low for countries that sell much gold, such as Mali or Ghana. Food also holds drinks, tobacco and oil seeds, and food that a factory has worked on, so a part of it does have a price of its own.\n\nHow it is worked out\nThe World Bank gives each group as a share of all goods traded. We multiply by trade in goods and divide by trade in goods and services. We take the mean of the last three years with figures, as prices jump from year to year. Where a country lives from oil and its latest records leave it out, we take the last years that show it.', formula: 'share = group / goods traded * goods traded / goods and services traded', inputs: 'world_price_share_exports|world_price_share_imports' },
  { method_id: 'm_world_price_share_fill', title: 'Trade in goods with one world price, where no figure is known', explanation: 'This is a guess. The country reports no such figures, so it takes the middle value of similar countries that do: the same region and level of income, else the same level of income, else levels next to it, else all. Where oil, gas and coal earn at least 5% of GDP, exports follow countries where they earn between half and twice as much. A country that lives from one ore can be far from the middle.', formula: 'share = median of similar countries', inputs: 'world_price_share_exports|world_price_share_imports' },
]));
for (const [indicator, own] of Object.entries(report)) {
  const s = (c) => { const o = own.get(c); return c + ' ' + (o ? ['fuel', 'metals', 'food'].map((g) => pct(o.v[g])).join('/') + ' ' + o.years[0] : '-'); };
  console.log(indicator, own.size + ' of ' + needed.length, '|', ['WLD', 'SAU', 'NOR', 'CHL', 'IND', 'USA', 'DEU', 'SGP', 'HKG', 'KWT', 'IRQ', 'LBY', 'VEN', 'QAT', 'NGA', 'AUS', 'TWN'].map(s).join(', '));
  console.log('  filled:', needed.filter((c) => !own.has(c)).map((c) => c + ' ' + facts.filter((f) => f.iso3 === c && f.indicator === indicator).map((f) => pct(f.value)).join('/') + ' ' + facts.find((f) => f.iso3 === c && f.indicator === indicator).locator).join('\n    '));
  console.log('  old:', [...own].filter(([, o]) => o.years[0] < 2020).map(([c, o]) => c + ' ' + o.years[0]).join(' '));
}
console.log(facts.length + ' rows; open: ' + checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3 + ' ' + c.indicator.slice(18, 20) + ' ' + c.category + ' ' + c.compared_value + '/' + c.second_value).join(', '));
await save();
