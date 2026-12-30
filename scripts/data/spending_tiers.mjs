// Cheap and expensive kinds inside a kind of business, and trading down to the cheap kind in a slump.
// Reads Jaimovich, Rebelo and Wong, "Trading Down and the Business Cycle" (April 2018 author copy), Tables 1 and 2
// (US 2007 and 2012: sales, jobs per million dollars of sales and market share by price tier) and Tables 5-6 (NPD
// restaurant data), and OECD annual national accounts Table 5 for how far US spending fell below its 2004-2007 trend by 2012.
// Writes data/effects/spending_tiers.csv and data/sources/spending_tiers.csv. RESUME=1 uses the saved downloads.
// Needs pdftotext. Downloads are data: they are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/spending';
const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const JRW = 'https://www.kellogg.northwestern.edu/faculty/rebelo/htm/Trading.pdf';
const FILES = {
  'jrw_trading_down.pdf': JRW,
  'oecd_usa_t5.csv': 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE5_T501,/A.USA..........?startPeriod=2000&dimensionAtObservation=AllDimensions&format=csvfilewithlabels',
};
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', RAW + '/' + name, url]);
  }
}
const text = execFileSync('pdftotext', ['-layout', '-q', RAW + '/jrw_trading_down.pdf', '-'], { maxBuffer: 1 << 28 })
  .toString('utf8')
  .replace(/\s+/g, ' ');
const has = pattern => {
  const m = pattern.exec(text);
  if (!m) {
    throw new Error('Jaimovich, Rebelo and Wong: ' + pattern + ' not found');
  }
  return m;
};

// Tables 1 (2007) and 2 (2012): sales ($m), jobs per $m of sales (low, middle, high), market share (low, middle, high).
const INDUSTRIES = ['Home furnishings and appliances', 'Grocery stores', 'Food services and drinking places', 'Clothing stores', 'General merchandise stores'];
function table(title, end) {
  const from = text.indexOf(title);
  const part = text.slice(from, text.indexOf(end, from));
  return Object.fromEntries(INDUSTRIES.map(name => {
    const m = new RegExp(name + " ([\\d']+) ([\\d.]+) ([\\d.]+) ([\\d.]+) (\\d+)% (\\d+)% (\\d+)%").exec(part);
    if (!m) {
      throw new Error(title + ': ' + name + ' not found');
    }
    const n = m.slice(1).map(x => Number(x.replace(/'/g, '')));
    return [name, { sales: n[0], jobs: n.slice(1, 4), share: n.slice(4, 7).map(x => x / 100) }];
  }));
}
const y2007 = table('Table 1: Market shares and Labor Intensity: 2007', 'Note:');
const y2012 = table('Table 2: Market shares and Labor Intensity: 2012', 'Note:');
if (y2007['Food services and drinking places'].jobs[0] !== 15.6 || y2012['Grocery stores'].share[0] !== 0.43) {
  throw new Error('Jaimovich, Rebelo and Wong: not the tables read on 2026-12-29');
}
// Of the employment effect of trading down, the part that was not trend (PDF p. 11): 1.99 of 3 points.
const [, cyc, all] = has(/the part of trading down associated with cyclical factors is: \[(\d) − \(3\.39 − 2\.38\)\] = (1\.99)/).map(Number);
const cyclical = all / cyc;
// NPD: quick-service share of restaurant spending, 2007 and 2012 (Table 6, in the text).
const [, npd07, npd12] = has(/market share of quick-service restaurants rose from (\d+\.\d) percent to (\d+(?:\.\d)?) percent/).map(Number);

// OECD Table 5 in constant prices: real household spending of the United States by 2012 against its 2004-2007 trend.
const [head, ...rows] = readFileSync(RAW + '/oecd_usa_t5.csv', 'utf8').split(/\r?\n/).filter(line => line !== '').map(parseLine);
const col = name => head.indexOf(name);
/** Constant prices, national money, by purpose and year. */
const inVolume = rows.filter(row => row[col('UNIT_MEASURE')] === 'XDC' && ['L', 'LR'].includes(row[col('PRICE_BASE')]));
const pce = Object.fromEntries(inVolume.filter(row => row[col('EXPENDITURE')] === '_T').map(row => [row[col('TIME_PERIOD')], Number(row[col('OBS_VALUE')])]));
const belowTrend = -(Math.log(pce['2012'] / pce['2007']) - (5 / 3) * Math.log(pce['2007'] / pce['2004']));
if (!(belowTrend > 0.05 && belowTrend < 0.2)) {
  throw new Error('OECD: US spending below trend by 2012 = ' + belowTrend);
}

// The basic kind is the low tier; higher-priced is middle and high together.
function tiers(names) {
  const sum = f => names.reduce((s, n) => s + f(n), 0);
  const sales = sum(n => y2007[n].sales);
  const share = (y, k) => sum(n => y[n].sales * y[n].share[k]) / sum(n => y[n].sales);
  const jobs = k => sum(n => y2007[n].sales * y2007[n].share[k] * y2007[n].jobs[k]) / sum(n => y2007[n].sales * y2007[n].share[k]);
  const basic = share(y2007, 0);
  const higherJobs = (jobs(1) * share(y2007, 1) + jobs(2) * share(y2007, 2)) / (share(y2007, 1) + share(y2007, 2));
  const shift = share(y2012, 0) - basic;
  return { sales, basic, jobsRatio: higherJobs / jobs(0), jobsBasic: jobs(0), shift };
}
const r2 = x => Math.round(x * 100) / 100;
const r3 = x => Math.round(x * 1000) / 1000;
const SOURCES = 'jaimovich_rebelo_wong_2018|oecd_household_volumes';
const GROUPS = [
  ['food_service', 'restaurants, cafes and takeaways', ['Food services and drinking places'], 'Table 1 (PDF p. 10), Food services and drinking places'],
  ['retail', 'shops', ['Home furnishings and appliances', 'Grocery stores', 'Clothing stores', 'General merchandise stores'], 'Table 1 (PDF p. 10), home furnishings, grocery, clothing and general merchandise stores weighted by 2007 sales'],
];
const effects = [];
for (const [sector, words, names, where] of GROUPS) {
  const t = tiers(names);
  // Points of share per 1% below trend.
  const perPoint = (t.shift * 100) / (belowTrend * 100);
  const isFood = sector === 'food_service';
  const low = isFood ? (npd12 - npd07) / (belowTrend * 100) : perPoint * cyclical * 0.5;
  effects.push(
    ['tier_basic_share_' + sector, 'price_tier', 'sector_sales', 'share', r3(t.basic), r3(t.basic),
      r3(Math.max(t.basic + t.shift, isFood ? npd07 / 100 : 0)), 'share of sales made by the basic, lower-priced kind', 0, 'WLD', SOURCES,
      where + ': market share of the low price tier, 2007; high: its 2012 share (Table 2)' + (isFood ? '; NPD quick-service share of restaurant spending ' + npd07 + '% (PDF p. 15)' : ''), 'medium',
      'Of what households pay ' + words + ', about ' + Math.round(t.basic * 100) + '% goes to the basic kind (in the US, 2007). Price stands for quality: sellers are grouped by their prices (Yelp\'s $, $ and $$ for restaurants and most shops, producer prices for general merchandise), not by kind of shop.'],
    ['tier_jobs_ratio_' + sector, 'price_tier', 'jobs_per_sales', 'ratio', r2(t.jobsRatio), r2(Math.min(t.jobsRatio, 1)), r2(t.jobsRatio), 'jobs per dollar of sales of the higher-priced kind over the basic kind', 0, 'WLD', SOURCES,
      where + ': employees per million dollars of sales by tier, 2007; basic ' + r2(t.jobsBasic), 'medium',
      'A dollar spent at the higher-priced kind of ' + words + ' pays for about ' + r2(t.jobsRatio) + ' times as many jobs as a dollar at the basic kind. Low 1: no difference.'],
    ['trading_down_' + sector, 'household_spending_below_trend', 'basic_tier_share', 'points', r3(perPoint * cyclical), r3(Math.min(low, perPoint * cyclical)), r3(perPoint), 'points of the sales of the kind of business that move to the basic kind per 1% that buyers spend below trend', 0, 'WLD', SOURCES,
      where + ' against Table 2 (2012, PDF p. 10): low-tier share ' + r3(t.basic) + ' to ' + r3(t.basic + t.shift) + '; PDF p. 11: of the jobs lost through trading down, ' + all + ' of ' + cyc + ' points were not trend; OECD Table 5 in constant prices: US household spending ' + Math.round(belowTrend * 1000) / 10 + '% below its 2004-2007 trend by 2012' + (isFood ? '; NPD quick-service share ' + npd07 + '% to ' + npd12 + '% (PDF p. 15)' : ''), 'low',
      'When buyers spend 1% less than they would have, about ' + r2(perPoint * cyclical) + ' points of the sales of ' + words + ' move from the higher-priced to the basic kind: the basic kind can gain while the higher-priced loses. One US episode, 2007-2012. High: all of the shift, trend included. Low: ' + (isFood ? 'restaurant traffic data, which count chains by their kind of service, show a smaller shift.' : 'half the part that was not trend.')],
  );
}
const header = 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note';
writeFileSync('data/effects/spending_tiers.csv', [header, ...effects.map(r => r.map(quote).join(','))].join('\n') + '\n');
const sources = [
  ['dube_hitsch_rossi_2015', 'Income and Wealth Effects on Private-Label Demand: Evidence from the Great Recession (NBER w21446), Dubé, Hitsch and Rossi, August 2015', 'National Bureau of Economic Research', 'https://www.nber.org/papers/w21446', READ, 'quoted for figures; the authors keep all rights'],
  ['jaimovich_rebelo_wong_2018', 'Trading Down and the Business Cycle, Jaimovich, Rebelo and Wong, April 2018 (published in the Journal of Monetary Economics, 2019)', 'Northwestern University (author copy)', JRW, READ, 'quoted for figures; the authors keep all rights']];
writeFileSync('data/sources/spending_tiers.csv', ['source_id,title,publisher,url,accessed,licence', ...sources.map(r => r.map(quote).join(','))].join('\n') + '\n');
console.log(effects.map(e => e[0] + ' ' + e[4] + ' (' + e[5] + '..' + e[6] + ')').join('\n'));
console.log('US spending below trend by 2012: ' + Math.round(belowTrend * 1000) / 10 + '%; not trend: ' + r2(cyclical));
