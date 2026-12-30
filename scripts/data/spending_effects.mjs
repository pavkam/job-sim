// What households cut first: how spending on each kind of business moves when total household spending moves.
// Reads three downloads in data/raw/spending (fetched again unless RESUME=1):
//   USDA ERS TB-1971 (2025), Table 1a budget shares and Table 3b income elasticities by income group (2017 ICP, 176 economies);
//   Eurostat nama_10_co3_p3, household spending by purpose (COICOP) in chain-linked volumes, 2006-2014;
//   OECD annual national accounts, Table 5 (COICOP), household consumption of the United States in constant prices.
// Measures each slump: from the year total spending peaked to its lowest year after, the change in each purpose
// divided by the change in the total (log changes). Slumps with a fall of less than 5% are left out as too noisy.
// The United States: 2007 to 2009 against the 2004-2007 trend, as its total barely fell.
// Writes data/effects/spending.csv, data/methods/spending.csv and data/sources/spending.csv.
// Run: node scripts/data/spending_effects.mjs   (RESUME=1 to use the saved downloads). Needs pdftotext.
// Downloads are data: they are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/spending';
const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_co3_p3?format=JSON&unit=CLV10_MEUR&sinceTimePeriod=2006&untilTimePeriod=2014&lang=EN';
const RICH_SLUMPS = ['EE', 'IE', 'EL', 'ES', 'IT', 'CY', 'LV', 'LT', 'PT', 'SI'];
const EAST_SLUMPS = ['RO', 'HR', 'HU', 'RS'];
// With four slumps only the large kinds of spending are steady enough to use; the others take the cross-country figure alone.
// Restaurants are left out too: in Croatia and Hungary foreign visitors held them up.
const EAST_CODES = ['CP011', 'CP02', 'CP03', 'CP05', 'CP06', 'CP071', 'CP08', 'CP10'];
const FILES = {
  'tb1971.pdf': 'https://ageconsearch.umn.edu/record/358604/files/TB-1971.pdf',
  'eurostat_co3.json': EUROSTAT + [...RICH_SLUMPS, 'DE'].map(g => '&geo=' + g).join(''),
  'eurostat_co3_b.json': EUROSTAT + [...EAST_SLUMPS, 'BG', 'SK'].map(g => '&geo=' + g).join(''),
  'oecd_usa_t5.csv': 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE5_T501,/A.USA..........?startPeriod=2000&dimensionAtObservation=AllDimensions&format=csvfilewithlabels',
};

mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  const path = RAW + '/' + name;
  if (process.env.RESUME === '1' && existsSync(path)) {
    continue;
  }
  curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', path, url]);
}

const median = a => {
  const s = [...a].sort((x, y) => x - y);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
const quantile = (a, p) => {
  const s = [...a].sort((x, y) => x - y);
  const h = (s.length - 1) * p;
  const l = Math.floor(h);
  return s[l] + (s[Math.ceil(h)] - s[l]) * (h - l);
};
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const r2 = x => Math.round(x * 100) / 100;
const known = x => x !== null && x !== undefined;

// 1. USDA ERS TB-1971: Table 1a (budget shares) and Table 3b (income elasticities), low, middle and high income.
const tb = execFileSync('pdftotext', ['-layout', '-q', RAW + '/tb1971.pdf', '-'], { maxBuffer: 1 << 28 })
  .toString('utf8')
  .replace(/\s+/g, ' ');
const TB_ROWS = {
  food: 'Food and nonalcoholic beverages',
  alcohol: 'Alcoholic beverages, tobacco, and narcotics',
  clothing: 'Clothing and footwear',
  housing: 'Housing(?:, water, electricity, gas, and other fuels)?',
  furnishings: 'Furnishings(?:,| and) household (?:equipment, and routine household )?maintenance',
  health: 'Health',
  transport: 'Transport',
  communication: 'Communication',
  recreation: 'Recreation(?: and culture)?',
  education: 'Education',
  restaurants_hotels: 'Restaurants and hotels',
  misc: 'Miscellaneous goods and services',
};
function tbTable(start, end) {
  const from = tb.indexOf(start);
  const part = tb.slice(from, tb.indexOf(end, from));
  if (from < 0 || part.length < 200) {
    throw new Error('TB-1971: ' + start + ' not found');
  }
  const out = {};
  for (const [k, label] of Object.entries(TB_ROWS)) {
    const m = new RegExp(label + ' (-?\\d\\.\\d{3}) (-?\\d\\.\\d{3}) (-?\\d\\.\\d{3})').exec(part);
    if (!m) {
      throw new Error('TB-1971 ' + start + ': row ' + k + ' not found');
    }
    out[k] = { low: +m[1], middle: +m[2], high: +m[3] };
  }
  return out;
}
const share = tbTable('Table 1a Budget shares', 'Source:');
const elast = tbTable('Table 3b Average income elasticities', 'Source:');
for (const g of ['low', 'middle', 'high']) {
  const sum = Object.values(share).reduce((s, v) => s + v[g], 0);
  if (Math.abs(sum - 1) > 0.01) {
    throw new Error('TB-1971 Table 1a ' + g + ' shares add to ' + sum);
  }
}
if (elast.food.high !== -0.089 || elast.restaurants_hotels.low !== 1.514) {
  throw new Error('TB-1971 Table 3b: not the numbers read on 2026-12-29');
}

// 2. Eurostat: slumps by purpose.
function eurostat(name) {
  const j = JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
  const c = j.dimension.coicop.category.index;
  const g = j.dimension.geo.category.index;
  const t = j.dimension.time.category.index;
  const [, , , ng, nt] = j.size;
  const years = Object.keys(t).sort();
  const at = (code, geo, y) => j.value[(c[code] * ng + g[geo]) * nt + t[y]];
  const slumps = {};
  for (const geo of Object.keys(g)) {
    const total = years.map(y => at('TOTAL', geo, y));
    let peak = 0;
    total.forEach((v, k) => {
      if (known(v) && v > (total[peak] ?? -1)) {
        peak = k;
      }
    });
    let low = peak;
    total.forEach((v, k) => {
      if (k > peak && known(v) && v < total[low]) {
        low = k;
      }
    });
    const fall = Math.log(total[low] / total[peak]);
    if (!(fall < Math.log(0.95))) {
      continue;
    }
    slumps[geo] = {
      from: years[peak], to: years[low], fall: Math.expm1(fall),
      ratio: code => {
        const a = at(code, geo, years[peak]);
        const b = at(code, geo, years[low]);
        return a > 0 && b > 0 ? Math.log(b / a) / fall : null;
      },
    };
  }
  return slumps;
}
const slumps = { ...eurostat('eurostat_co3.json'), ...eurostat('eurostat_co3_b.json') };
for (const geo of [...RICH_SLUMPS, ...EAST_SLUMPS]) {
  if (!slumps[geo]) {
    throw new Error('Eurostat: no slump of 5% or more for ' + geo);
  }
}

// 3. The United States: 2007-2009 against the 2004-2007 trend, OECD Table 5 in constant prices.
const [head, ...rows] = readFileSync(RAW + '/oecd_usa_t5.csv', 'utf8').split(/\r?\n/).filter(line => line !== '').map(parseLine);
const col = name => head.indexOf(name);
/** Constant prices, national money, by purpose and year. */
const inVolume = rows.filter(row => row[col('UNIT_MEASURE')] === 'XDC' && ['L', 'LR'].includes(row[col('PRICE_BASE')]));
const volumes = new Map(inVolume.map(row => [row[col('EXPENDITURE')] + ' ' + row[col('TIME_PERIOD')], Number(row[col('OBS_VALUE')])]));
/** How far spending of one purpose fell below its own trend; nothing where the OECD has no figure for it. */
function offTrend(code) {
  const [a, b, c] = [2004, 2007, 2009].map(year => volumes.get(code + ' ' + year));
  return a > 0 && b > 0 && c > 0 ? Math.log(c / b) - (2 / 3) * Math.log(b / a) : null;
}
const usTotal = offTrend('_T');
if (usTotal === null) {
  throw new Error('OECD Table 5: no total for the United States');
}
const us = codes => {
  const found = codes.map(offTrend).filter(known);
  return found.length === codes.length ? mean(found.map(value => value / usTotal)) : null;
};

// 4. Purposes: what households buy, with the Eurostat codes, the BEA lines and the TB-1971 row.
// eu false: the Eurostat figure is left out (hotels: foreign visitors' spending held up while residents' fell).
const PURPOSES = {
  food_home: { name: 'food for home', coicop: ['CP011'], tb: 'food' },
  alcohol_tobacco: { name: 'alcohol and tobacco', coicop: ['CP02'], tb: 'alcohol' },
  clothing: { name: 'clothes and shoes', coicop: ['CP03'], tb: 'clothing' },
  rent: { name: 'rent, paid or the value of living in your own home', coicop: ['CP041', 'CP042'], tb: 'housing' },
  home_repair: { name: 'repairs to the home', coicop: ['CP043'], tb: 'housing' },
  utilities: { name: 'energy and water at home', coicop: ['CP044', 'CP045'], tb: 'housing' },
  furnishings: { name: 'furniture, appliances and household goods', coicop: ['CP05'], tb: 'furnishings' },
  health: { name: 'medicines, doctors and hospitals', coicop: ['CP06'], tb: 'health' },
  vehicles: { name: 'buying cars', coicop: ['CP071'], tb: 'transport' },
  vehicle_use: { name: 'fuel and car repairs', coicop: ['CP072'], tb: 'transport' },
  transport_services: { name: 'fares for buses, trains and flights', coicop: ['CP073'], tb: 'transport' },
  communication: { name: 'phone and internet', coicop: ['CP08'], tb: 'communication' },
  recreation_goods: { name: 'sports, hobby and electronic goods', coicop: ['CP091', 'CP093'], tb: 'recreation' },
  recreation_services: { name: 'sport, culture and entertainment', coicop: ['CP094'], tb: 'recreation' },
  holidays: { name: 'package holidays and travel abroad', coicop: ['CP096'], tb: 'recreation' },
  education: { name: 'school and course fees', coicop: ['CP10'], tb: 'education' },
  restaurants: { name: 'restaurants, cafes and takeaways', coicop: ['CP111'], tb: 'restaurants_hotels' },
  accommodation: { name: 'hotels', coicop: ['CP112'], tb: 'restaurants_hotels', eu: false },
  personal_care: { name: 'hairdressers and personal care', coicop: ['CP121'], tb: 'misc' },
  social_care: { name: 'child care and care homes', coicop: ['CP124'], tb: 'misc' },
  insurance: { name: 'insurance', coicop: ['CP125'], tb: 'misc' },
  finance: { name: 'bank fees and other financial services', coicop: ['CP126'], tb: 'misc' },
};
function slumpRatios(geos, codes) {
  return geos
    .map(geo => {
      const v = codes.map(c => slumps[geo].ratio(c)).filter(known);
      return v.length ? mean(v) : null;
    })
    .filter(known);
}
const purpose = {};
for (const [id, p] of Object.entries(PURPOSES)) {
  const richEu = p.eu === false ? [] : slumpRatios(RICH_SLUMPS, p.coicop);
  const eastEu = p.eu === false || !p.coicop.every(c => EAST_CODES.includes(c)) ? [] : slumpRatios(EAST_SLUMPS, p.coicop);
  const usRatio = us(p.coicop);
  const t = elast[p.tb];
  // Rich: the mean of the European slump median and the US; range from the quartiles, the US and the cross-country figure.
  const richParts = [...(richEu.length ? [median(richEu)] : []), ...(known(usRatio) ? [usRatio] : [])];
  const richD = mean(richParts);
  const richSpread = [...(richEu.length ? [quantile(richEu, 0.25), quantile(richEu, 0.75)] : []), ...(known(usRatio) ? [usRatio] : []), t.high, richD];
  // Poorer: the mean of the eastern European slump median (or else the rich figure) and the cross-country figure for low and middle income.
  const tbPoor = mean([t.low, t.middle]);
  // Without a measured eastern slump, the rich slumps stand in: they show what a slump does that slow growth doesn't.
  const poorParts = [eastEu.length ? median(eastEu) : richD, tbPoor];
  const poorD = mean(poorParts);
  // A comparison across countries cannot show how a slump differs from slow growth, so the range also reaches the rich default.
  const poorSpread = [...(eastEu.length ? [quantile(eastEu, 0.25), quantile(eastEu, 0.75)] : []), t.low, t.middle, poorD, richD];
  purpose[id] = {
    ...p, richEu: richEu.length ? median(richEu) : null, eastEu: eastEu.length ? median(eastEu) : null, usRatio, tb: t,
    rich: { d: richD, lo: Math.min(...richSpread), hi: Math.max(...richSpread) },
    poorer: { d: poorD, lo: Math.min(...poorSpread), hi: Math.max(...poorSpread) },
  };
}

// 5. Which purposes each of our kinds of business sells to households. Our judgement, except retail and wholesale,
// whose margin is spread over the goods purposes in proportion to the TB-1971 budget shares.
const goodsWeights = g => {
  const w = {
    food_home: share.food[g], alcohol_tobacco: share.alcohol[g], clothing: share.clothing[g],
    furnishings: share.furnishings[g], vehicles: share.transport[g] / 2, vehicle_use: share.transport[g] / 2,
    recreation_goods: share.recreation[g] * 0.4, health: share.health[g] * 0.2,
  };
  const sum = Object.values(w).reduce((a, b) => a + b, 0);
  return Object.fromEntries(Object.entries(w).map(([k, v]) => [k, v / sum]));
};
const NONE = null;
// Extra lines for the note, where a reader needs them.
const EXTRA = {
  real_estate: 'Rent includes what owners would pay for their own home, which nobody pays in cash.',
  hotels: 'For rich countries the default is the top of the range because the European figure is left out (foreign visitors kept coming).',
  mfg_elec_veh: 'Cars are the least certain number here: the European median is twice the US one.',
  utilities: 'Energy takes the cross-country figure for all housing, so its range is wide.',
};
const SECTORS = {
  agri: { food_home: 1 },
  mining: NONE,
  mfg_food: { food_home: 0.85, alcohol_tobacco: 0.15 },
  mfg_light: { clothing: 0.5, furnishings: 0.3, recreation_goods: 0.2 },
  mfg_process: { vehicle_use: 0.5, health: 0.3, furnishings: 0.2 },
  mfg_metal: { home_repair: 0.5, furnishings: 0.5 },
  mfg_elec_veh: { vehicles: 0.6, furnishings: 0.2, recreation_goods: 0.1, communication: 0.1 },
  utilities: { utilities: 1 },
  construction: { home_repair: 1 },
  wholesale: 'goods',
  retail: 'goods',
  transport: { transport_services: 1 },
  logistics: NONE,
  hotels: { accommodation: 1 },
  food_service: { restaurants: 1 },
  info_comms: { communication: 0.8, recreation_services: 0.2 },
  banking: { finance: 1 },
  insurance: { insurance: 1 },
  real_estate: { rent: 1 },
  legal_account: NONE,
  prof_other: NONE,
  // Rental, security, cleaning and employment agencies sell mostly to businesses; travel agencies are a small part.
  admin_support: NONE,
  public_admin: NONE,
  education: { education: 1 },
  health: { health: 1 },
  social_care: { social_care: 1 },
  arts_sport: { recreation_services: 1 },
  personal_household: { personal_care: 0.6, home_repair: 0.2, furnishings: 0.2 },
};
const taxonomy = readFileSync('data/taxonomy/sectors.csv', 'utf8').trim().split('\n').slice(1).map(l => l.split(',')[0]);
if (taxonomy.join() !== Object.keys(SECTORS).join()) {
  throw new Error('sectors differ from data/taxonomy/sectors.csv');
}

const SOURCES = 'usda_ers_tb1971|eurostat_co3_p3|oecd_household_volumes';
const effects = [];
for (const [sector, mix] of Object.entries(SECTORS)) {
  for (const [group, where, tbGroup] of [['rich', 'HIC', 'high'], ['poorer', 'LMC|LIC|UMC', 'low and middle']]) {
    const id = 'spending_elasticity_' + sector + '_' + group;
    const unit = '% change in household spending on this kind of business per 1% change in total household spending';
    if (mix === NONE) {
      effects.push([id, 'household_spending_change', 'sector_household_spending', 'elasticity', 1, 1, 1, unit, 0, where, SOURCES,
        'none: households buy little directly from this kind of business; method m_spending_by_sector', 'low',
        'Households buy hardly anything here directly, so it moves with total spending. Its sales follow the businesses it supplies.']);
      continue;
    }
    const w = mix === 'goods' ? goodsWeights(group === 'rich' ? 'high' : 'middle') : mix;
    const sum = k => Object.entries(w).reduce((s, [p, x]) => s + x * purpose[p][group][k], 0);
    const [d, lo, hi] = [sum('d'), sum('lo'), sum('hi')];
    const parts = Object.entries(w).sort((a, b) => b[1] - a[1]);
    const words = parts.map(([p, x]) => purpose[p].name + (parts.length > 1 ? ' ' + Math.round(x * 100) + '%' : '')).join(', ');
    const detail = parts.map(([p]) => {
      const q = purpose[p];
      return q.name + ': ' + (group === 'rich'
        ? 'European slumps ' + (!known(q.richEu) ? 'left out' : r2(q.richEu)) + ', US 2007-2009 ' + (known(q.usRatio) ? r2(q.usRatio) : 'not published') + ', cross-country ' + q.tb.high
        : 'eastern European slumps ' + (!known(q.eastEu) ? 'left out' : r2(q.eastEu)) + ', cross-country low ' + q.tb.low + ' and middle ' + q.tb.middle);
    }).join('; ');
    const locator = 'TB-1971 Table 3b (printed p. 10, PDF p. 14), ' + tbGroup + ' income; Eurostat nama_10_co3_p3 CLV10_MEUR ' +
      parts.map(([p]) => purpose[p].coicop.join('+')).join(', ') + '; the same for the US from OECD Table 5, constant prices. ' + detail + '. Method m_spending_by_sector';
    const confidence = group === 'rich' ? 'medium' : 'low';
    const more = d > 1.15 ? 'cut more than the average' : d < 0.85 ? 'cut less than the average' : 'cut about as much as the average';
    const note = 'Sells households ' + words + '. When households spend 1% less, they spend about ' + r2(d) + '% less here: ' + more + '. ' +
      (group === 'rich'
        ? 'From real slumps (ten European, 2007-2014, and the US 2007-2009) and a cross-country comparison. The range spans the middle half of the European slumps, the US and the cross-country figure.'
        : 'From four eastern European slumps where measured, else the rich slumps, together with a cross-country comparison of low and middle income countries. No slump in a lower-middle or low income country was measured.') + (EXTRA[sector] ? ' ' + EXTRA[sector] : '');
    effects.push([id, 'household_spending_change', 'sector_household_spending', 'elasticity', r2(d), r2(Math.min(lo, d)), r2(Math.max(hi, d)), unit, 0, where, SOURCES, locator, confidence, note]);
  }
}

const header = 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note';
writeFileSync('data/effects/spending.csv', [header, ...effects.map(r => r.map(quote).join(','))].join('\n') + '\n');

const slumpList = [...RICH_SLUMPS, ...EAST_SLUMPS].map(g => g + ' ' + slumps[g].from + '-' + slumps[g].to + ' ' + Math.round(slumps[g].fall * 1000) / 10 + '%').join(', ');
const methods = [
  ['m_spending_by_sector', 'What households cut first, by kind of business',
    'Households do not cut everything equally when they have less. We first find, for about twenty kinds of spending (food for home, restaurants, cars, rent, health and so on), how much each fell for each 1% fall of total household spending in real slumps: ten in Europe (' + slumpList + ') and the United States in 2007-2009, measured against its trend of 2004-2007. For rich countries we take the middle of the European slumps and the US; for poorer ones the middle of four eastern European slumps (for the large kinds of spending only: food, alcohol and tobacco, clothes, furniture and appliances, health, cars, phone, education; for the others the rich figure stands in) together with a USDA comparison across 176 countries (2017 prices). Hotels leave out Europe, and restaurants the eastern slumps, where spending by foreign visitors held the figures up. The range for poorer countries reaches the rich figure, because a comparison across countries cannot show how a slump differs from slow growth. Then each of our kinds of business gets the mix of spending it sells to households: restaurants get restaurant spending, shops a share of all goods in proportion to what households spend on them (USDA budget shares), and so on. Where households buy hardly anything directly (mining, wholesale aside, law firms, government) the number is 1. The engine rescales the numbers so that total spending stays what it is, so only the differences matter. The mixes are our judgement; the slump figures are measured.',
    'e(sector) = sum over purposes of w(sector, purpose) * e(purpose); e(purpose, rich) = mean(median of European slumps, US off-trend ratio); e(purpose, poorer) = mean(median of eastern European slumps or else e(purpose, rich), mean of TB-1971 low and middle income)',
    'Eurostat nama_10_co3_p3; OECD annual national accounts Table 5 (United States); USDA ERS TB-1971 Tables 1a and 3b'],
];
writeFileSync('data/methods/spending.csv', ['method_id,title,explanation,formula,inputs', ...methods.map(r => r.map(quote).join(','))].join('\n') + '\n');

const sources = [
  ['usda_ers_tb1971', 'International Income and Price Elasticity Estimates: An Update (TB-1971), Zereyesus, Xia, Nava, Li and Cardell, May 2025', 'USDA Economic Research Service', FILES['tb1971.pdf'], READ, 'Public domain (U.S. federal government work)'],
  ['eurostat_co3_p3', 'Final consumption expenditure of households by consumption purpose (COICOP 3 digit), chain-linked volumes (nama_10_co3_p3)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_co3_p3/default/table', READ, 'Eurostat reuse policy: free with attribution'],
  ['oecd_household_volumes', 'Annual national accounts, final consumption of households by purpose (COICOP), constant prices, United States', 'OECD', 'https://data-explorer.oecd.org/vis?df[id]=DSD_NAMAIN10%40DF_TABLE5_T501&df[ag]=OECD.SDD.NAD', '2026-12-30', 'CC BY 4.0'],
];
writeFileSync('data/sources/spending.csv', ['source_id,title,publisher,url,accessed,licence', ...sources.map(r => r.map(quote).join(','))].join('\n') + '\n');

// For the research page and the check: one line per purpose.
for (const [id, q] of Object.entries(purpose)) {
  console.log([id, !known(q.richEu) ? '-' : r2(q.richEu), known(q.usRatio) ? r2(q.usRatio) : '-', q.tb.high, '->', r2(q.rich.d), '(' + r2(q.rich.lo) + ' to ' + r2(q.rich.hi) + ')', '|', !known(q.eastEu) ? '-' : r2(q.eastEu), q.tb.low, q.tb.middle, '->', r2(q.poorer.d), '(' + r2(q.poorer.lo) + ' to ' + r2(q.poorer.hi) + ')'].join(' '));
}
console.log(effects.length + ' effects; slumps: ' + slumpList + '; US total off trend ' + Math.round(usTotal * 1000) / 10 + '%');
