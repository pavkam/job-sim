// Prices of oil, ores and food when the world buys less.
// (1) How much real prices move with world output: World Bank Pink Sheet, annual real indices (2010 US dollars), against world GDP growth
//     (WDI NY.GDP.MKTP.KD.ZG, WLD), 1971-2025: the slope of the yearly log change of the price on growth. Checked against the World Bank's
//     structural estimate (Commodity Markets, 2022, chapter 4), quoted from its text.
// (2) Who gains and who loses: net exports of fuel, of ores and metals and of food as a share of GDP (WDI shares of merchandise trade times
//     merchandise trade, over GDP, newest year since 2018), and what oil, gas, coal, minerals and forests earn above their cost (NY.GDP.TOTL.RT.ZS).
// Usage: node scripts/data/commodity_prices.mjs. RESUME=1 reuses the downloads in data/raw/commodities.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-29';
const WHO = 'researcher-2';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/commodities/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};
const r4 = (x) => Number(x.toFixed(4));

// ---- the Pink Sheet, read from the xlsx as XML (no code in it runs)
const XLSX = fetchTo('https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Annual.xlsx', 'cmo_annual.xlsx');
const unzip = (part) => execFileSync('unzip', ['-p', XLSX, part], { maxBuffer: 1 << 28 }).toString();
const strings = [...unzip('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => [...m[1].matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((t) => t[1]).join(''));
const book = unzip('xl/workbook.xml');
const rels = unzip('xl/_rels/workbook.xml.rels');
const rid = /<sheet name="Annual Indices \(Real\)"[^>]*r:id="([^"]+)"/.exec(book)[1];
const target = /Target="([^"]+)"/.exec(new RegExp('<Relationship [^>]*Id="' + rid + '"[^>]*>').exec(rels)[0])[1].replace(/^\/?xl\//, '');
const cells = {};
for (const c of unzip('xl/' + target).matchAll(/<c r="([A-Z]+)(\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
  const v = /<v>([^<]*)<\/v>/.exec(c[4] ?? '')?.[1];
  if (v !== undefined) {
    (cells[c[2]] ??= {})[c[1]] = /t="s"/.test(c[3]) ? strings[Number(v)] : v;
  }
}
const header = Object.assign({}, cells[6], cells[7], cells[8]);
const column = (name) => {
  const col = Object.keys(header).find((k) => header[k].replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim() === name);
  if (!col) {
    throw new Error('Pink Sheet has no column ' + name);
  }
  return col;
};
const COLS = { energy: column('Energy'), metals: column('Metals & Minerals'), food: column('Food') };
const price = {};
for (const row of Object.values(cells)) {
  if (/^\d{4}$/.test(row.A ?? '')) {
    price[Number(row.A)] = Object.fromEntries(Object.entries(COLS).map(([k, c]) => [k, Number(row[c])]));
  }
}
const wld = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/WLD/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=200', 'wdi_wld_gdp_growth.json'), 'utf8'));
const growth = Object.fromEntries(wld[1].filter((r) => r.value !== null).map((r) => [Number(r.date), r.value / 100]));
const ols = (xs, ys) => {
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b) / n;
  const my = ys.reduce((a, b) => a + b) / n;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
  }
  const b = sxy / sxx;
  const res = ys.map((y, i) => y - (my - b * mx) - b * xs[i]);
  return { b, se: Math.sqrt(res.reduce((s, e) => s + e * e, 0) / (n - 2) / sxx), n };
};
const slope = {};
for (const k of Object.keys(COLS)) {
  for (const from of [1971, 1990]) {
    const xs = [];
    const ys = [];
    for (let t = from; t <= 2025; t++) {
      if (growth[t] !== undefined && price[t] && price[t - 1]) {
        xs.push(growth[t]);
        ys.push(Math.log(price[t][k] / price[t - 1][k]));
      }
    }
    slope[k + from] = ols(xs, ys);
  }
}
const fall = (t, k) => ((Math.log(price[t][k] / price[t - 1][k])) * 100).toFixed(0) + '%';

// ---- the World Bank's own estimate
const ch4 = execFileSync('pdftotext', ['-q', fetchTo('https://thedocs.worldbank.org/en/doc/b4ff84b2d5dc4d0963a5074102460cc1-0350012022/related/Commodity-Markets-Chapter-4.pdf', 'wb_cm_ch4.pdf'), '-']).toString().replace(/\s+/g, ' ');
const Q1 = must(ch4, 'World Bank chapter 4', 'A demand shock that increased global economic growth by 1 percentage point raised global oil prices by 11 percentage points and global metal prices by between 4 and 10 percentage points, cumulatively, within about half a year');
const Q2 = must(ch4, 'World Bank chapter 4', 'Demand collapses during global recessions were the main drivers of sharp declines in energy and metal prices');
const Q3 = must(ch4, 'World Bank chapter 4', 'global energy prices plunged 61 percent and metal prices fell 16 percent');

const s = (k, f) => slope[k + f].b.toFixed(1) + ' (s.e. ' + slope[k + f].se.toFixed(1) + ', ' + slope[k + f].n + ' years)';
const loc = 'Pink Sheet annual real indices (2010 US dollars), column "' + '#' + '", yearly log change on world GDP growth NY.GDP.MKTP.KD.ZG (WLD), OLS slope; World Bank, Commodity Markets 2022, chapter 4, text on figure 4.7';
const effects = [
  ['energy_price_world_demand', 'world_output_gap', 'energy_price', 'elasticity', 8, 6, 11, 'percent change of the real price of oil, gas and coal per 1% of world output above or below its path', 6, 'WLD', 'wb_pink_sheet|wdi_wld_growth|wb_commodity_markets_2022', loc.replace('#', 'Energy'), 'medium',
    'Our slope 1971-2025: ' + s('energy', 1971) + '; since 1990: ' + s('energy', 1990) + '. World Bank: "' + Q1 + '" (a point of industrial production, which swings more than GDP). Oil fell ' + fall(2009, 'energy') + ' in 2009 and ' + fall(2020, 'energy') + ' in 2020 (real, log). Supply shocks such as 2015 (' + fall(2015, 'energy') + ' with world growth of 3.2%) are not in it.'],
  ['metal_price_world_demand', 'world_output_gap', 'metal_price', 'elasticity', 5, 4, 10, 'percent change of the real price of ores and metals per 1% of world output above or below its path', 6, 'WLD', 'wb_pink_sheet|wdi_wld_growth|wb_commodity_markets_2022', loc.replace('#', 'Metals & Minerals'), 'medium',
    'Our slope 1971-2025: ' + s('metals', 1971) + '; since 1990: ' + s('metals', 1990) + '. World Bank: metals 4 to 10 points per point of industrial production, the peak about a year later. Metals fell ' + fall(2009, 'metals') + ' in 2009 but rose ' + fall(2020, 'metals') + ' in 2020, when mines closed too.'],
  ['food_price_world_demand', 'world_output_gap', 'food_price', 'elasticity', 1.5, 0, 2.2, 'percent change of the real price of food per 1% of world output above or below its path', 6, 'WLD', 'wb_pink_sheet|wdi_wld_growth', loc.replace('#', 'Food'), 'low',
    'Our slope 1971-2025: ' + s('food', 1971) + '; since 1990: ' + s('food', 1990) + ', not different from nothing. People keep eating in a slump; harvests and weather move food prices more.'],
  ['resource_revenue_price_pass', 'energy_price', 'resource_revenue', 'elasticity', 1, 1, 2, 'percent change of what the state earns from oil, gas and mining per 1% change of their price', 0, 'WLD', 'team_model', 'docs/research/commodity_prices.md', 'low',
    'Our judgement, awaiting a study: the state taxes what the resource earns above its cost, which falls at least in proportion to the price and more where costs are high. 1 is the least; 2 fits a resource whose costs are half its price.'],
];

// ---- countries
const meta = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country?format=json&per_page=400', 'wdi_countries.json'), 'utf8'))[1];
const COUNTRIES = new Set(meta.filter((c) => c.region.id !== 'NA').map((c) => c.id));
const CODES = ['TX.VAL.FUEL.ZS.UN', 'TM.VAL.FUEL.ZS.UN', 'TX.VAL.MMTL.ZS.UN', 'TM.VAL.MMTL.ZS.UN', 'TX.VAL.FOOD.ZS.UN', 'TM.VAL.FOOD.ZS.UN', 'TX.VAL.MRCH.CD.WT', 'TM.VAL.MRCH.CD.WT', 'NY.GDP.MKTP.CD', 'NY.GDP.TOTL.RT.ZS', 'NY.GDP.PETR.RT.ZS', 'NY.GDP.NGAS.RT.ZS', 'NY.GDP.COAL.RT.ZS', 'NY.GDP.MINR.RT.ZS', 'NY.GDP.FRST.RT.ZS'];
const wdi = {};
for (const code of CODES) {
  const j = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&date=2018:2025', 'wdi_' + code + '.json'), 'utf8'));
  for (const r of j[1] ?? []) {
    if (r.value !== null && COUNTRIES.has(r.countryiso3code)) {
      ((wdi[r.countryiso3code] ??= {})[code] ??= {})[Number(r.date)] = r.value;
    }
  }
}
const facts = [];
const checks = [];
const KINDS = [['net_fuel_exports_gdp', 'FUEL', 'fuel'], ['net_metal_exports_gdp', 'MMTL', 'ores and metals'], ['net_food_exports_gdp', 'FOOD', 'food']];
for (const iso of Object.keys(wdi).sort()) {
  const d = wdi[iso];
  for (const [ind, code, label] of KINDS) {
    const need = ['TX.VAL.' + code + '.ZS.UN', 'TM.VAL.' + code + '.ZS.UN', 'TX.VAL.MRCH.CD.WT', 'TM.VAL.MRCH.CD.WT', 'NY.GDP.MKTP.CD'];
    const years = Object.keys(d[need[0]] ?? {}).map(Number).filter((y) => need.every((n) => d[n]?.[y] !== undefined)).sort((a, b) => b - a);
    if (!years.length) {
      continue;
    }
    const y = years[0];
    const ex = (d[need[0]][y] / 100) * d['TX.VAL.MRCH.CD.WT'][y];
    const im = (d[need[1]][y] / 100) * d['TM.VAL.MRCH.CD.WT'][y];
    const v = (ex - im) / d['NY.GDP.MKTP.CD'][y];
    facts.push([iso, ind, '', r4(v), 'share_of_gdp', y, 'wb_wdi_trade', 'WDI ' + need.join(', ') + ', ' + y, 'measured', 'm_net_commodity_exports',
      'Exports of ' + label + ' ' + ((ex / d['NY.GDP.MKTP.CD'][y]) * 100).toFixed(1) + '% of GDP, imports ' + ((im / d['NY.GDP.MKTP.CD'][y]) * 100).toFixed(1) + '%. Positive: the country loses when the price falls.']);
    checks.push([iso, ind, '', 'range', '', '', '', Math.abs(v) <= 1 ? 'agrees' : 'differs_open', WHO, READ, 'Between -100% and 100% of GDP. No second source we may read without a key (UN Comtrade needs one).']);
  }
  const tot = d['NY.GDP.TOTL.RT.ZS'];
  const ys = Object.keys(tot ?? {}).map(Number).sort((a, b) => b - a);
  if (ys.length) {
    const y = ys[0];
    const v = tot[y] / 100;
    facts.push([iso, 'resource_rents_share_gdp', '', r4(v), 'share_of_gdp', y, 'wb_wdi_rents', 'WDI NY.GDP.TOTL.RT.ZS, ' + y, 'modelled', '', 'The World Bank\'s estimate of what oil, gas, coal, minerals and forests earn above their cost']);
    const parts = ['NY.GDP.PETR.RT.ZS', 'NY.GDP.NGAS.RT.ZS', 'NY.GDP.COAL.RT.ZS', 'NY.GDP.MINR.RT.ZS', 'NY.GDP.FRST.RT.ZS'].map((p) => d[p]?.[y]);
    if (parts.every((p) => p !== undefined)) {
      const sum = parts.reduce((a, b) => a + b, 0) / 100;
      const diff = v > 0 ? ((sum - v) / v) * 100 : 0;
      checks.push([iso, 'resource_rents_share_gdp', '', 'total', 'wb_wdi_rents', r4(sum), diff.toFixed(1), Math.abs(sum - v) <= 0.002 ? 'agrees' : 'differs_open', WHO, READ, 'Against the sum of the five parts: oil, gas, coal, minerals, forests']);
    } else {
      checks.push([iso, 'resource_rents_share_gdp', '', 'range', '', '', '', v >= 0 && v <= 1 ? 'agrees' : 'differs_open', WHO, READ, 'Between 0 and 100% of GDP; not all five parts are published for this year']);
    }
  }
}
const METHOD = [
  ['m_net_commodity_exports', 'What a country sells abroad of fuel, ores or food, less what it buys',
    'The World Bank publishes how much of a country\'s goods sold abroad are fuel, ores and metals or food, and the same for what it buys. We multiply each share by the value of goods sold and bought and divide the difference by GDP. A country that sells more than it buys loses when the price falls; one that buys more gains.',
    'net_commodity_exports_gdp = (export_share x goods_exports - import_share x goods_imports) / gdp', 'TX.VAL.FUEL.ZS.UN|TM.VAL.FUEL.ZS.UN|TX.VAL.MMTL.ZS.UN|TM.VAL.MMTL.ZS.UN|TX.VAL.FOOD.ZS.UN|TM.VAL.FOOD.ZS.UN|TX.VAL.MRCH.CD.WT|TM.VAL.MRCH.CD.WT|NY.GDP.MKTP.CD'],
  ['m_commodity_price_income', 'What a fall in world prices of fuel, ores and food does to a country',
    'When the world makes less than it would have, oil, gas and coal get cheaper by about 8 times as much in percent, ores and metals by about 5 times and food by about 1.5 times. A country gains or loses that change in price on what it sells abroad less what it buys, at the amounts it still trades. What it sells less is already counted with its exports, so only the price is added here.\n\nThe state\nWhere the state lives from oil, gas or mining, its income from them falls at least as much as the price.',
    'income_change_gdp = sum over kinds of net_commodity_exports_gdp x price_elasticity x world_output_gap; state_resource_income_change = resource_revenue_price_pass x energy_price_change',
    'energy_price_world_demand|metal_price_world_demand|food_price_world_demand|resource_revenue_price_pass|net_fuel_exports_gdp|net_metal_exports_gdp|net_food_exports_gdp|resource_share_revenue'],
];
const TEX = [
  ['m_net_commodity_exports', '\\text{net commodity exports gdp} = \\frac{\\text{export share} \\times \\text{goods exports} - \\text{import share} \\times \\text{goods imports}}{\\text{gdp}}', 'export share and import share: fuel, ores and metals, or food, as a share of goods trade'],
  ['m_commodity_price_income', '\\text{income change gdp} = \\sum_{\\text{kinds}} \\text{net commodity exports gdp} \\times \\text{price elasticity} \\times \\text{world output gap}; \\quad \\text{state resource income change} = \\text{resource revenue price pass} \\times \\text{energy price change}', 'kinds: fuel, ores and metals, food; price elasticity: energy_price_world_demand, metal_price_world_demand or food_price_world_demand'],
];
const SOURCES = [
  ['wb_pink_sheet', 'Commodity Price Data (The Pink Sheet), annual indices in real 2010 US dollars, CMO-Historical-Data-Annual', 'World Bank', 'https://www.worldbank.org/en/research/commodity-markets', 'CC BY 4.0'],
  ['wdi_wld_growth', 'World Development Indicators: GDP growth, world (NY.GDP.MKTP.KD.ZG, WLD)', 'World Bank', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG', 'CC BY 4.0'],
  ['wb_commodity_markets_2022', 'Commodity Markets: Evolution, Challenges, and Policies (2022), chapter 4: Causes and consequences of industrial commodity price shocks. A. Kabundi, P. Nagle, F. Ohnsorge and T. Yamazaki', 'World Bank', 'https://thedocs.worldbank.org/en/doc/b4ff84b2d5dc4d0963a5074102460cc1-0350012022/related/Commodity-Markets-Chapter-4.pdf', 'CC BY 3.0 IGO'],
  ['wb_wdi_trade', 'World Development Indicators: fuel, ores and metals and food exports and imports (% of merchandise trade), merchandise trade and GDP in US dollars', 'World Bank', 'https://data.worldbank.org/', 'CC BY 4.0'],
  ['wb_wdi_rents', 'World Development Indicators: total natural resources rents (% of GDP) and its five parts', 'World Bank', 'https://data.worldbank.org/indicator/NY.GDP.TOTL.RT.ZS', 'CC BY 4.0'],
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/commodity_prices.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/facts/economy_commodity_prices.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/economy_commodity_prices.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', checks));
writeFileSync('data/methods/commodity_prices.csv', csv('method_id,title,explanation,formula,inputs', METHOD));
writeFileSync('data/sources/commodity_prices.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
// A formula that someone has since written in symbols stays as it is: only a missing one is added.
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
console.log(JSON.stringify({ slope, Q2: Q2.length, Q3: Q3.length, facts: facts.length }));
await save();
