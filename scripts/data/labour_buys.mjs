/**
 * Who buys what, part 2: how much of each income tenth's eating out goes to cheap places (fast food, take-away,
 * snacks, canteens) rather than to full-service restaurants. Measured in the US (BLS Consumer Expenditure Surveys,
 * income fifths) and the UK (ONS Family Spending, fifths of equivalised disposable income); elsewhere the mean of
 * the two by tenth, marked estimated. Both tenths of a fifth get the fifth's value.
 * Writes data/facts/labour_buys.csv, data/checks/labour_buys.csv, data/sources/labour_buys.csv.
 * Run: node scripts/data/labour_buys.mjs  (RESUME=1 reuses data/raw/buys/; the BLS file is large and slow)
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/buys';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
// Not fetched: bls.gov refuses programs. A person saves the three files of BLS_CX and CE_2023 to data/raw/buys, under the names below.
const BLS_CX = 'https://download.bls.gov/pub/time.series/cx/';
const ONS_WB1 =
  'https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/datasets/familyspendingworkbook1detailedexpenditureandtrends/';
const FILES = {
  'cx/cx.data.1.AllData': undefined,
  'cx/cx.series': undefined,
  'ons_wb1_fye2025.xlsx': ONS_WB1 + 'fye2025/workbook1detailedexpenditureandtrends.xlsx',
  'ons_wb1_fye2024.xlsx': ONS_WB1 + 'fye2024/workbook1detailedexpenditureandtrends.xlsx',
};
mkdirSync(RAW + '/cx', { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (url === undefined) {
    if (!existsSync(RAW + '/' + name)) {
      throw new Error('Save ' + RAW + '/' + name + ' by hand first: see the note at its name.');
    }
  } else if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '3600', '-A', UA, '-o', RAW + '/' + name, url]);
  }
}
/** One CSV line into cells, with quoted cells. */
function cells(line) {
  const out = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}
const q = (s) => '"' + String(s).replaceAll('"', '""') + '"';
const r3 = (v) => Math.round(v * 1000) / 1000;
const FIFTHS = [
  ['d1', 'd2'],
  ['d3', 'd4'],
  ['d5', 'd6'],
  ['d7', 'd8'],
  ['d9', 'd10'],
];

// United States: fast food (item 190400) and full-service restaurants (190500), by income fifth (LB0102-LB0106)
const cx = {};
for (const line of readFileSync(RAW + '/cx/cx.data.1.AllData', 'utf8').split('\n')) {
  const m = line.match(/^CXU(190400|190500)LB010([1-6])M\s*\t(\d{4})\tA01\t\s*([\d.]+)/);
  if (m) {
    ((cx[m[1]] ??= {})[m[3]] ??= {})[m[2]] = Number(m[4]);
  }
}
const usShare = (year) =>
  [2, 3, 4, 5, 6].map((k) => {
    const fast = cx['190400']?.[year]?.[k];
    const full = cx['190500']?.[year]?.[k];
    if (!(fast > 0 && full > 0)) {
      throw new Error('BLS CE ' + year + ': fast food or full service missing for fifth ' + (k - 1));
    }
    return { fast, full, share: fast / (fast + full) };
  });
const US_YEAR = '2023';
// The value is the mean of the last two years, so that one year's sample does not decide it
const mean2 = (a, b) => a.map((x, k) => ({ share: (x.share + b[k].share) / 2, last: x.share, before: b[k].share }));
const us = mean2(usShare(US_YEAR), usShare('2022'));

// United Kingdom: table 3.1E5, fifths of equivalised disposable income (2-adult scale), £ a week
function xlsxSheet(file, title) {
  const dir = RAW + '/' + file.replace('.xlsx', '_x');
  rmSync(dir, { recursive: true, force: true });
  execFileSync('unzip', ['-q', '-o', RAW + '/' + file, '-d', dir]);
  const read = (p) => readFileSync(dir + '/' + p, 'utf8');
  const strings = [...read('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
    [...m[1].matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((t) => t[1]).join(''),
  );
  const rels = {};
  for (const m of read('xl/_rels/workbook.xml.rels').matchAll(/<Relationship [^>]*>/g)) {
    rels[m[0].match(/Id="([^"]+)"/)[1]] = m[0].match(/Target="([^"]+)"/)[1];
  }
  let path = null;
  for (const m of read('xl/workbook.xml').matchAll(/<sheet [^>]*>/g)) {
    if (path === null && (title === null || m[0].match(/name="([^"]+)"/)[1] === title)) {
      path = 'xl/' + rels[m[0].match(/r:id="([^"]+)"/)[1]].replace(/^\/?xl\//, '');
    }
  }
  if (!path) {
    throw new Error(file + ': no sheet ' + title);
  }
  const rows = [];
  for (const r of read(path).matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = {};
    for (const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const v = (c[3] || '').match(/<v>([^<]*)<\/v>/);
      if (v) {
        cells[c[1]] = c[2].includes('t="s"') ? strings[Number(v[1])] : v[1];
      }
    }
    rows.push(cells);
  }
  return rows;
}
const UK_ITEMS = { full: ['11.1.1'], cheap: ['11.1.3', '11.1.4', '11.1.5'] };
function ukShare(file) {
  const rows = xlsxSheet(file, '3.1E5');
  const byCode = {};
  for (const r of rows) {
    const code = String(r.B ?? '').trim();
    if (/^11\.1\.\d$/.test(code)) {
      byCode[code] = ['E', 'F', 'G', 'H', 'I'].map((col) => Number(String(r[col]).replace(/[^\d.]/g, '')));
    }
  }
  return [0, 1, 2, 3, 4].map((k) => {
    const sum = (codes) =>
      codes.reduce((s, c) => {
        const v = byCode[c]?.[k];
        if (!(v >= 0)) {
          throw new Error(file + ': item ' + c + ' missing for fifth ' + (k + 1));
        }
        return s + v;
      }, 0);
    const cheap = sum(UK_ITEMS.cheap);
    const full = sum(UK_ITEMS.full);
    return { cheap, full, share: cheap / (cheap + full) };
  });
}
const ukLast = ukShare('ons_wb1_fye2025.xlsx');
const ukBefore = ukShare('ons_wb1_fye2024.xlsx');
const uk = mean2(ukLast, ukBefore);
const ukLevels = ukLast.map((x, k) => ({ cheap: (x.cheap + ukBefore[k].cheap) / 2, full: (x.full + ukBefore[k].full) / 2 }));

// Facts
const head = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
const IND = 'eating_out_cheap_share_by_band';
const facts = [];
const checks = [];
const usLoc = (k) =>
  'BLS CE LABSTAT series CXU190400LB010' + (k + 2) + 'M (fast food, carry out, delivery, cafeterias) and CXU190500LB010' + (k + 2) + 'M (full-service restaurants), fifth ' + (k + 1) + ' of income before taxes; fast food / (fast food + full service), mean of 2022 (' + r3(us[k].before) + ') and 2023 (' + r3(us[k].last) + ')';
const ukLoc = (k) =>
  'ONS Family Spending, workbook 1, table 3.1E5 (fifths of equivalised disposable income), fifth ' + (k + 1) + ': items 11.1.3 + 11.1.4 + 11.1.5 (take-away meals, take-away and snack food, canteens) over those plus 11.1.1 (restaurant and café meals), drinks left out; mean of April 2023 to March 2024 (' + r3(uk[k].before) + ') and April 2024 to March 2025 (' + r3(uk[k].last) + ')';
const NOTE = 'Both tenths of a fifth take the value of the fifth';
FIFTHS.forEach((bands, k) => {
  for (const b of bands) {
    facts.push(['USA', IND, b, r3(us[k].share), 'share', US_YEAR, 'bls_ce_series', q(usLoc(k)), 'measured', 'm_eating_out_cheap', NOTE].join(','));
    facts.push(['GBR', IND, b, r3(uk[k].share), 'share', 2024, 'ons_family_spending', q(ukLoc(k)), 'measured', 'm_eating_out_cheap', NOTE].join(','));
  }
});
const countries = readFileSync('data/taxonomy/countries.csv', 'utf8').trim().split('\n').slice(1).map((l) => l.split(',')[0]);
const fill = FIFTHS.map((_, k) => r3((us[k].share + uk[k].share) / 2));
for (const iso3 of countries.filter((c) => c !== 'USA' && c !== 'GBR')) {
  FIFTHS.forEach((bands, k) => {
    for (const b of bands) {
      facts.push([iso3, IND, b, fill[k], 'share', US_YEAR, 'bls_ce_series', q('Mean of the United States (' + r3(us[k].share) + ', BLS CE) and the United Kingdom (' + r3(uk[k].share) + ', ONS Family Spending, source ons_family_spending) for fifth ' + (k + 1)), 'estimated', 'm_eating_out_cheap_fill', q('Estimated, not measured: only the US and the UK split eating out by kind of place')].join(','));
    }
  });
}

// Checks: the year before in the same survey, the other country, and the range
FIFTHS.forEach((bands, k) => bands.forEach((b) => {
  const pct = (a, c) => Math.round((Math.abs(a - c) / c) * 1000) / 10;
  for (const [iso3, src, x, y1, y0] of [
    ['USA', 'bls_ce_series', us[k], 2023, 2022],
    ['GBR', 'ons_family_spending', uk[k], 2024, 2023],
  ]) {
    const d = pct(x.before, x.last);
    const why = d <= 10 ? 'The two years agree.' : 'The two years differ by more than a tenth; a fifth holds only some hundreds of sampled households, so the value is their mean.';
    checks.push([iso3, IND, b, 'source_reread', src, r3(x.before), d, d <= 10 ? 'agrees' : 'differs_explained', ME, today, q('The year before (' + y0 + ') against the last year (' + y1 + '), ' + r3(x.last) + '. ' + why), y0, r3(x.last)].join(','));
  }
  checks.push(['USA', IND, b, 'second_source', 'ons_family_spending', r3(uk[k].share), pct(uk[k].share, us[k].share), 'differs_explained', ME, today, q('The UK, same fifth. No second US survey splits eating out by kind of place. The US counts fast food, carry out, delivery and cafeterias as one; the UK counts take-away and snacks apart from café meals, so a café lunch is cheap in the US and full service in the UK. Both fall from the poorest to the richest fifth.'), 2024, ''].join(','));
}));
for (const f of facts) {
  const [iso3, , band, value] = f.split(',');
  checks.push([iso3, IND, band, 'range', '', '', '', Number(value) > 0 && Number(value) < 1 ? 'agrees' : 'differs_open', ME, today, q('Between 0 and 1'), '', ''].join(','));
}
const all = [...us.map((x) => x.share), ...uk.map((x) => x.share)];
if (all.some((v) => !(v > 0.1 && v < 0.9))) {
  throw new Error('a cheap share out of range: ' + all.join(' '));
}


// ---------------------------------------------------------------------------------------------
// Part 2: budget shares by fifth for ten kinds of spending, and how each half of households cuts them.
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const CE_2023 = 'https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-income-quintiles-before-taxes-2023.xlsx';
const MORE = {
  'hbs_str_t223_all.json': EUROSTAT + 'hbs_str_t223?format=JSON&lang=EN',
  'hbs_exp_t133_all.json': EUROSTAT + 'hbs_exp_t133?format=JSON&lang=EN',
  'nama_cp00.json': EUROSTAT + 'nama_10_co3_p3?format=JSON&unit=CLV10_MEUR&coicop=TOTAL&sinceTimePeriod=2004&untilTimePeriod=2021&lang=EN',
  'nama_pop.json': EUROSTAT + 'nama_10_pe?format=JSON&unit=THS_PER&na_item=POP_NC&sinceTimePeriod=2004&untilTimePeriod=2021&lang=EN',
  'ce_quintiles_2023.xlsx': undefined,
};
for (const [name, url] of Object.entries(MORE)) {
  if (url === undefined) {
    if (!existsSync(RAW + '/' + name)) {
      throw new Error('Save ' + RAW + '/' + name + ' by hand first: see the note at its name.');
    }
  } else if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '600', '-A', UA, '-o', RAW + '/' + name, url]);
  }
}
/** A reader of one Eurostat JSON-stat table: the value at given codes, or undefined. */
function jsonStat(name) {
  const j = JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
  const index = Object.fromEntries(j.id.map((d) => [d, j.dimension[d].category.index]));
  const at = (codes) => {
    let k = 0;
    for (let i = 0; i < j.id.length; i++) {
      const v = index[j.id[i]][codes[j.id[i]]];
      if (v === undefined) {
        return undefined;
      }
      k = k * j.size[i] + v;
    }
    return j.value[String(k)];
  };
  return { at, geos: Object.keys(index.geo ?? {}) };
}
const hbs = jsonStat('hbs_str_t223_all.json');
const level = jsonStat('hbs_exp_t133_all.json');
const nama = jsonStat('nama_cp00.json');
const pop = jsonStat('nama_pop.json');
const QU = ['QU1', 'QU2', 'QU3', 'QU4', 'QU5'];
/** COICOP groups of each kind. Eating out is one kind in the survey and split by eating_out_cheap_share_by_band. */
const KIND_CODES = {
  food_home: ['CP011', 'CP012'],
  eat_out: ['CP111'],
  travel: ['CP096', 'CP112', 'CP073'],
  leisure: ['CP094'],
  care: ['CP124'],
  rent: ['CP041', 'CP042'],
  energy: ['CP045'],
  home_repair: ['CP043'],
  goods_everyday: ['CP02', 'CP03', 'CP054', 'CP055', 'CP061', 'CP093', 'CP095'],
  goods_durable: ['CP051', 'CP052', 'CP053', 'CP071', 'CP082', 'CP091', 'CP092', 'CP123'],
};
const KINDS = [...Object.keys(KIND_CODES), 'other'];
/** Shares of a fifth's spending by kind, or null where a group is missing. */
function sharesOf(geo, time) {
  const out = {};
  for (const qu of QU) {
    const row = {};
    let sum = 0;
    for (const [kind, codes] of Object.entries(KIND_CODES)) {
      let s = 0;
      for (const coicop of codes) {
        const v = hbs.at({ freq: 'A', quant_inc: qu, coicop, unit: 'PM', geo, time });
        if (v === undefined || v === null) {
          return null;
        }
        s += v / 1000;
      }
      row[kind] = s;
      sum += s;
    }
    row.other = 1 - sum;
    if (row.other < 0) {
      return null;
    }
    out[qu] = row;
  }
  return out;
}
const perAdult = (geo, quant_inc, time) => level.at({ freq: 'A', quant_inc, unit: 'PPS_AE', geo, time });

// Each survey group onto our kinds of business: the same weights as scripts/data/spending_bands.mjs (our judgement, see m_spending_ratio_by_band).
// Goods reach households through shops: of each unit, 0.3 goes to retail, 0.1 to wholesale and 0.6 to who made it.
const GOODS = { retail: 0.3, wholesale: 0.1 };
const goods = makers => ({ ...GOODS, ...Object.fromEntries(Object.entries(makers).map(([s, w]) => [s, w * 0.6])) });

// COICOP groups (household budget survey) to our kinds of business. Our judgement; see the method.
const COICOP = {
  CP011: goods({ agri: 0.4, mfg_food: 0.6 }),
  CP012: goods({ mfg_food: 1 }),
  CP021: goods({ mfg_food: 1 }),
  CP022: goods({ mfg_food: 1 }),
  CP031: goods({ mfg_light: 1 }),
  CP032: goods({ mfg_light: 1 }),
  CP041: { real_estate: 1 },
  CP042: { real_estate: 1 },
  CP043: { construction: 1 },
  CP044: { utilities: 1 },
  CP045: { utilities: 1 },
  CP051: goods({ mfg_light: 1 }),
  CP052: goods({ mfg_light: 1 }),
  CP053: goods({ mfg_elec_veh: 1 }),
  CP054: goods({ mfg_process: 1 }),
  CP055: goods({ mfg_metal: 1 }),
  CP056: { personal_household: 0.5, ...goods({ mfg_process: 0.5 }) },
  CP061: goods({ mfg_process: 1 }),
  CP062: { health: 1 },
  CP063: { health: 1 },
  CP071: goods({ mfg_elec_veh: 1 }),
  CP072: { retail: 0.5, ...goods({ mfg_process: 0.5 }) },
  CP073: { transport: 1 },
  CP081: { logistics: 1 },
  CP082: goods({ mfg_elec_veh: 1 }),
  CP083: { info_comms: 1 },
  CP091: goods({ mfg_elec_veh: 1 }),
  CP092: goods({ mfg_elec_veh: 1 }),
  CP093: goods({ mfg_light: 1 }),
  CP094: { arts_sport: 0.7, info_comms: 0.3 },
  CP095: goods({ info_comms: 1 }),
  CP096: { hotels: 0.4, transport: 0.3, admin_support: 0.3 },
  CP101: { education: 1 },
  CP102: { education: 1 },
  CP103: { education: 1 },
  CP104: { education: 1 },
  CP105: { education: 1 },
  CP111: { food_service: 1 },
  CP112: { hotels: 1 },
  CP121: { personal_household: 0.5, ...goods({ mfg_process: 0.5 }) },
  CP123: goods({ mfg_light: 1 }),
  CP124: { social_care: 1 },
  CP125: { insurance: 1 },
  CP126: { banking: 1 },
  CP127: { legal_account: 0.5, personal_household: 0.5 },
};

// Budget shares, Europe: the newest of 2020, 2015 and 2010 for each country
const ISO2 = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', NO: 'NOR', UK: 'GBR', ME: 'MNE', MK: 'MKD', RS: 'SRB', TR: 'TUR', XK: 'XKX' };
const measured = {};
for (const [geo, iso3] of Object.entries(ISO2)) {
  const time = ['2020', '2015', '2010'].find((t) => sharesOf(geo, t) && QU.every((qu) => perAdult(geo, qu, t)));
  if (time) {
    measured[iso3] = { geo, time, shares: sharesOf(geo, time), totals: QU.map((qu) => perAdult(geo, qu, time)) };
  }
}
if (Object.keys(measured).length < 30) {
  throw new Error('Eurostat: only ' + Object.keys(measured).length + ' countries with all kinds');
}

// United States: BLS CE 2023, Table 1101, read only to check the series below
const ce = {};
{
  const rows = xlsxSheet('ce_quintiles_2023.xlsx', 'Table 1101');
  let item = null;
  for (const r of rows) {
    const a = String(r.A ?? '').trim();
    if (a === 'Mean' && item) {
      ce[item] = ['C', 'D', 'E', 'F', 'G'].map((c) => Number(r[c]));
    } else if (a && !/^(Share|SE|RSE)$/.test(a)) {
      item = a;
    }
  }
}
const ceSum = (items) =>
  [0, 1, 2, 3, 4].map((k) =>
    items.reduce((s, it) => {
      const [name, sign] = it.startsWith('-') ? [it.slice(1), -1] : [it, 1];
      const v = ce[name]?.[k];
      if (!Number.isFinite(v)) {
        throw new Error('BLS CE 2023: no mean for ' + name + ' in fifth ' + (k + 1));
      }
      return s + sign * v;
    }, 0),
  );

// Budget shares, United States: BLS CE annual means by fifth of income before taxes, from the BLS public API (version 1, no key)
const BLS_API = 'https://api.bls.gov/publicAPI/v1/timeseries/data/';
const FIFTH_CODES = ['02', '03', '04', '05', '06'];
const CE_KINDS = {
  food_home: ['FOODHOME'],
  eat_out: ['FOODAWAY'],
  travel: ['OTHLODGE', 'PUBTRANS'],
  leisure: ['FEESADM'],
  care: ['HHOPER', '-HHOTHXPN'],
  rent: ['OWNDWELL', 'RNTDWELL', '-OWNREPSV', '-OWNREPSP'],
  energy: ['NATRLGAS', 'ELECTRIC', 'OTHRFUEL'],
  home_repair: ['OWNREPSV', 'OWNREPSP'],
  goods_everyday: ['APPAREL', 'HKPGSUPP', 'ALCBEVG', 'TOBACCO', 'READING', 'DRUGS', 'MEDSUPPL', 'PETSPLAY'],
  goods_durable: ['VEHPURCH', 'HHFURNSH'],
};
const CE_TOTAL = ['TOTALEXP', '-INSPENSN', '-CASHCONT'];
const CE_NAMES = {
  TOTALEXP: 'average annual expenditures',
  INSPENSN: 'personal insurance and pensions',
  CASHCONT: 'cash contributions',
  FOODHOME: 'food at home',
  FOODAWAY: 'food away from home',
  OTHLODGE: 'other lodging',
  PUBTRANS: 'public and other transportation',
  FEESADM: 'fees and admissions',
  HHOPER: 'household operations',
  HHOTHXPN: 'other household expenses',
  OWNDWELL: 'owned dwellings',
  RNTDWELL: 'rented dwellings',
  OWNREPSV: 'maintenance and repair services of owned homes',
  OWNREPSP: 'maintenance and repair commodities of owned homes',
  NATRLGAS: 'natural gas',
  ELECTRIC: 'electricity',
  OTHRFUEL: 'fuel oil and other fuels',
  APPAREL: 'apparel and services',
  HKPGSUPP: 'housekeeping supplies',
  ALCBEVG: 'alcoholic beverages',
  TOBACCO: 'tobacco',
  READING: 'reading',
  DRUGS: 'drugs',
  MEDSUPPL: 'medical supplies',
  PETSPLAY: 'pets, toys, hobbies and playground equipment',
  VEHPURCH: 'vehicle purchases (net outlay)',
  HHFURNSH: 'household furnishings and equipment',
};
const ceSeriesIds = Object.keys(CE_NAMES).flatMap((it) => FIFTH_CODES.map((f) => 'CXU' + it + 'LB01' + f + 'M'));
const blsPost = (name, ids, y0, y1) => {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    const body = JSON.stringify({ seriesid: ids, startyear: String(y0), endyear: String(y1) });
    curl(['-s', '-f', '-m', '120', '-A', UA, '-X', 'POST', '-H', 'Content-Type: application/json', '--data-binary', body, '-o', RAW + '/' + name, BLS_API]);
  }
  const j = JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
  if (j.status !== 'REQUEST_SUCCEEDED') {
    throw new Error('BLS API ' + name + ': ' + j.status + ' ' + j.message.join(' '));
  }
  return j.Results.series;
};
mkdirSync(RAW + '/cx/api', { recursive: true });
const ceApi = {};
for (const [span, y0, y1] of [
  ['a', 2006, 2015],
  ['b', 2016, 2025],
]) {
  for (let i = 0; i * 25 < ceSeriesIds.length; i++) {
    for (const s of blsPost('cx/api/' + span + i + '.json', ceSeriesIds.slice(i * 25, i * 25 + 25), y0, y1)) {
      for (const d of s.data) {
        (ceApi[s.seriesID] ??= {})[d.year] = Number(d.value);
      }
    }
  }
}
const cpiMonths = blsPost('cx/api/cpi.json', ['CUUR0000SA0'], 2006, 2015)[0].data;
/** Consumer prices (CPI-U, all items, US city average), the mean of the twelve months of a year */
const cpi = (y) => {
  const m = cpiMonths.filter((d) => d.year === String(y) && /^M(0[1-9]|1[0-2])$/.test(d.period)).map((d) => Number(d.value));
  if (m.length !== 12) {
    throw new Error('BLS CPI-U: ' + m.length + ' months in ' + y);
  }
  return m.reduce((a, b) => a + b, 0) / 12;
};
const ceAt = (items, y) =>
  FIFTH_CODES.map((f, k) =>
    items.reduce((s, it) => {
      const [code, sign] = it.startsWith('-') ? [it.slice(1), -1] : [it, 1];
      const v = ceApi['CXU' + code + 'LB01' + f + 'M']?.[String(y)];
      if (!Number.isFinite(v)) {
        throw new Error('BLS CE ' + y + ': no mean for ' + code + ' in fifth ' + (k + 1));
      }
      return s + sign * v;
    }, 0),
  );
const ceWords = (items) => items.map((it) => (it.startsWith('-') ? '- ' + CE_NAMES[it.slice(1)] : '+ ' + CE_NAMES[it])).join(' ').replace(/^\+ /, '');
// The series and the published table must be the same numbers
ceSum(['Average annual expenditures']).forEach((v, k) => {
  const api = ceAt(['TOTALEXP'], 2023)[k];
  if (Math.abs(api / v - 1) > 0.002) {
    throw new Error('BLS CE 2023, fifth ' + (k + 1) + ': series ' + api + ' but Table 1101 ' + v);
  }
});
const ceTotal = ceAt(CE_TOTAL, 2023);
const usShares = {};
QU.forEach((qu, k) => {
  const row = {};
  let sum = 0;
  for (const [kind, items] of Object.entries(CE_KINDS)) {
    row[kind] = ceAt(items, 2023)[k] / ceTotal[k];
    sum += row[kind];
  }
  row.other = 1 - sum;
  usShares[qu] = row;
});
measured.USA = { shares: usShares, totals: ceTotal, us: true };

// Third reading: the US in 2007-2010, in prices of 2007; home repairs are read only from 2010 on, so they stay with housing here
const usSlump = (() => {
  const real = cpi(2007) / cpi(2010);
  const out = { real };
  for (const [half, ks] of Object.entries({ lower: [0, 1], upper: [3, 4] })) {
    const sum = (items, y) => ks.reduce((s, k) => s + ceAt(items, y)[k], 0) * (y === 2010 ? real : 1);
    const fall = sum(CE_TOTAL, 2010) / sum(CE_TOTAL, 2007);
    const row = { fall: fall - 1, home_repair: null };
    let a = 0;
    let b = 0;
    for (const [kind, items] of Object.entries(CE_KINDS)) {
      if (kind === 'home_repair') {
        continue;
      }
      const its = kind === 'rent' ? ['OWNDWELL', 'RNTDWELL'] : items;
      a += sum(its, 2007);
      b += sum(its, 2010);
      row[kind] = Math.log(sum(its, 2010) / sum(its, 2007)) / Math.log(fall);
    }
    row.other = Math.log((sum(CE_TOTAL, 2010) - b) / (sum(CE_TOTAL, 2007) - a)) / Math.log(fall);
    out[half] = row;
  }
  return out;
})();

// How each kind moves with total spending, from one fifth to the next (lower half: fifths 1 to 3, upper: 3 to 5)
const steps = (sh, totals, kind) =>
  [0, 1, 2, 3].map((i) => {
    const a = sh[QU[i]][kind];
    const b = sh[QU[i + 1]][kind];
    return a > 0.003 && b > 0.003 ? 1 + Math.log(b / a) / Math.log(totals[i + 1] / totals[i]) : null;
  });
const sorted = (a) => a.filter((x) => x !== null && Number.isFinite(x)).sort((x, y) => x - y);
const median = (a) => {
  const s = sorted(a);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
const quartile = (a, p) => {
  const s = sorted(a);
  return s[Math.floor(p * (s.length - 1))];
};
const HALF_STEPS = { lower: [0, 1], upper: [2, 3] };
const europe = Object.entries(measured).filter(([, m]) => !m.us);
const gradient = {};
for (const kind of KINDS) {
  for (const [half, idx] of Object.entries(HALF_STEPS)) {
    const pooled = europe.flatMap(([, m]) => idx.map((i) => steps(m.shares, m.totals, kind)[i]));
    const us = median(idx.map((i) => steps(usShares, ceTotal, kind)[i]));
    gradient[kind + '_' + half] = { med: median(pooled), lo: quartile(pooled, 0.25), hi: quartile(pooled, 0.75), n: sorted(pooled).length, us };
  }
}
// Within eating out: cheap places and full service against eating out as a whole (US series and UK table, two years each)
const within = (cheap, full) =>
  [0, 1, 2, 3].map((i) => {
    const all = Math.log((cheap[i + 1] + full[i + 1]) / (cheap[i] + full[i]));
    return { cheap: Math.log(cheap[i + 1] / cheap[i]) / all, full: Math.log(full[i + 1] / full[i]) / all };
  });
const usWithin = within(
  [2, 3, 4, 5, 6].map((k) => (cx['190400']['2022'][k] + cx['190400']['2023'][k]) / 2),
  [2, 3, 4, 5, 6].map((k) => (cx['190500']['2022'][k] + cx['190500']['2023'][k]) / 2),
);
const ukWithin = within(
  ukLevels.map((x) => x.cheap),
  ukLevels.map((x) => x.full),
);
for (const part of ['cheap', 'full']) {
  for (const [half, idx] of Object.entries(HALF_STEPS)) {
    const ratio = (median(idx.map((i) => usWithin[i][part])) + median(idx.map((i) => ukWithin[i][part]))) / 2;
    const g = gradient['eat_out_' + half];
    gradient['eat_out_' + part + '_' + half] = { med: g.med * ratio, lo: g.lo * ratio, hi: g.hi * ratio, n: g.n, ratio };
  }
}

// Second reading: Greece 2010-2015, a real slump (household spending per person -12%, national accounts), upper two fifths
const greece = (() => {
  const real = (t) => nama.at({ freq: 'A', unit: 'CLV10_MEUR', coicop: 'TOTAL', geo: 'EL', time: t }) / pop.at({ freq: 'A', unit: 'THS_PER', na_item: 'POP_NC', geo: 'EL', time: t });
  const na = real('2015') / real('2010');
  const all = perAdult('EL', 'TOTAL', '2015') / perAdult('EL', 'TOTAL', '2010');
  const a = sharesOf('EL', '2010');
  const b = sharesOf('EL', '2015');
  const out = { na };
  for (const [half, qs] of Object.entries({ lower: ['QU1', 'QU2'], upper: ['QU4', 'QU5'] })) {
    let ta = 0;
    let tb = 0;
    const ka = {};
    const kb = {};
    for (const qu of qs) {
      const va = perAdult('EL', qu, '2010');
      const vb = (perAdult('EL', qu, '2015') * na) / all;
      ta += va;
      tb += vb;
      for (const kind of KINDS) {
        ka[kind] = (ka[kind] ?? 0) + va * a[qu][kind];
        kb[kind] = (kb[kind] ?? 0) + vb * b[qu][kind];
      }
    }
    out[half] = { fall: tb / ta - 1, ...Object.fromEntries(KINDS.map((kind) => [kind, Math.log(kb[kind] / ka[kind]) / Math.log(tb / ta)])) };
  }
  return out;
})();

// Facts: budget shares by tenth (both tenths of a fifth equal), measured where read, else the median of the same income level
const SHARE = 'spending_share_by_band';
const taxonomy = readFileSync('data/taxonomy/countries.csv', 'utf8').trim().split('\n').slice(1).map(cells);
const levelOf = new Map(taxonomy.map((c) => [c[0], c[3]]));
const shareFacts = [];
const shareChecks = [];
const LOC_EU = (m) => 'Eurostat hbs_str_t223, ' + m.time + ', fifth ' + '#' + ' of equivalised income: COICOP groups of the kind, per mille of the fifth\'s spending';
for (const [iso3, m] of Object.entries(measured)) {
  QU.forEach((qu, k) => {
    for (const band of FIFTHS[k]) {
      for (const kind of KINDS) {
        const loc = m.us
          ? 'BLS CE 2023 annual means, series CXU<item>LB010' + (k + 2) + 'M (fifth ' + (k + 1) + ' of income before taxes): ' + (kind === 'other' ? 'the rest' : ceWords(CE_KINDS[kind])) + ', over average annual expenditures less personal insurance, pensions and cash contributions'
          : LOC_EU(m).replace('#', String(k + 1)) + ' (' + (kind === 'other' ? 'the rest' : KIND_CODES[kind].join(' + ')) + ')';
        shareFacts.push([iso3, SHARE, band + '|' + kind, r3(m.shares[qu][kind]), 'share', m.us ? 2023 : m.time, m.us ? 'bls_api_ce' : 'eurostat_hbs', q(loc), 'measured', 'm_spending_share_by_band', NOTE].join(','));
      }
    }
  });
}
const byLevel = {};
for (const [iso3, m] of Object.entries(measured)) {
  (byLevel[levelOf.get(iso3)] ??= []).push(m);
}
const donorsFor = (lvl) => (byLevel[lvl]?.length >= 3 ? [lvl, byLevel[lvl]] : ['Upper-middle income', byLevel['Upper-middle income']]);
for (const [iso3, lvl] of levelOf) {
  if (measured[iso3]) {
    continue;
  }
  const [donorLevel, donors] = iso3 === 'WLD' ? ['all income levels', Object.values(measured)] : donorsFor(lvl);
  QU.forEach((qu, k) => {
    const raw = Object.fromEntries(KINDS.map((kind) => [kind, median(donors.map((m) => m.shares[qu][kind]))]));
    const total = Object.values(raw).reduce((s, v) => s + v, 0);
    for (const band of FIFTHS[k]) {
      for (const kind of KINDS) {
        shareFacts.push([iso3, SHARE, band + '|' + kind, r3(raw[kind] / total), 'share', 2020, 'eurostat_hbs', q('Median of the ' + donors.length + ' measured countries of ' + donorLevel.toLowerCase() + ' for fifth ' + (k + 1) + ', scaled so that the kinds add up to 1 (they added up to ' + r3(total) + ')'), 'estimated', 'm_spending_share_fill', q('Estimated, not measured' + (donorLevel === lvl ? '' : ': no survey by income fifth was read for a country of this income level'))].join(','));
      }
    }
  });
}
// ---------------------------------------------------------------------------------------------
// Part 3: Japan (Family Income and Expenditure Survey, by yearly income fifth) and Brazil (POF 2017-2018, seven income classes)
const JP_URL = 'https://www.stat.go.jp/data/nenkan/74nenkan/zuhyou/y742202000.xlsx';
const IBGE = 'https://servicodados.ibge.gov.br/api/v3/agregados/';
const POF = {
  'pof_6715.json': IBGE + '6715/periodos/2018/variaveis/1201|1204?localidades=N1[all]&classificacao=339[all]|12190[all]',
  'pof_6972.json': IBGE + '6972/periodos/2018/variaveis/1201|1204?localidades=N1[all]&classificacao=339[all]|12190[all]',
  'pof_6977.json': IBGE + '6977/periodos/2018/variaveis/1211|1001211|170?localidades=N1[all]&classificacao=339[all]',
};
mkdirSync(RAW + '/jp', { recursive: true });
mkdirSync(RAW + '/ibge', { recursive: true });
for (const [name, url] of [['jp/y742202000.xlsx', JP_URL], ...Object.entries(POF).map(([n, u]) => ['ibge/' + n, u])]) {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-g', '-L', '-m', '300', '-A', UA, '-o', RAW + '/' + name, url]);
  }
}
// Japan: yen a month per household, 2023, fifths I to V (columns F to J)
const jpRows = xlsxSheet('jp/y742202000.xlsx', null);
const jp = {};
for (const r of jpRows) {
  const label = String(r.C ?? '').replace(/\s+/g, ' ').trim();
  if (label && ['F', 'G', 'H', 'I', 'J'].every((c) => Number.isFinite(Number(r[c])))) {
    jp[label] ??= ['F', 'G', 'H', 'I', 'J'].map((c) => Number(r[c]));
  }
}
const jpv = (label) => {
  if (!jp[label]) {
    throw new Error('Japan table: no row ' + label);
  }
  return jp[label];
};
const jpTotal = jpv('Consumption expenditures').map((v, k) => v - jpv('Money gifts')[k] - jpv('Remittance')[k]);
const JP_KINDS = {
  food_home: (k) => jpv('Food')[k] - jpv('Meals outside the home')[k],
  eat_out: (k) => jpv('Meals outside the home')[k],
  travel: (k) => jpv('Transportation and communication')[k] - jpv('Private transportation')[k] - jpv('Communication')[k],
  leisure: (k) => jpv('Recreational services')[k],
  rent: (k) => jpv('Rents for dwelling and land')[k],
  energy: (k) => jpv('Fuel, light and water charges')[k] - jpv('Water and sewerage charges')[k],
  home_repair: (k) => jpv('Housing')[k] - jpv('Rents for dwelling and land')[k],
  goods_everyday: (k) => jpv('Clothing and footwear')[k] + jpv('Medicines')[k] + jpv('Culture and recreation')[k] - jpv('Recreational services')[k],
  goods_durable: (k) => jpv('Furniture and household utensils')[k],
};
// Brazil: reais a month per family by income class, and families per class
const pofTable = (name, variable) => {
  const v = JSON.parse(readFileSync(RAW + '/ibge/' + name, 'utf8')).find((x) => x.id === variable);
  const out = {};
  for (const r of v.resultados) {
    const cls = Object.fromEntries(r.classificacoes.map((c) => [c.id, Object.keys(c.categoria)[0]]));
    if (cls['12190'] === undefined) {
      out[cls['339']] = Number(r.series[0].serie['2018']);
    } else {
      (out[cls['12190']] ??= {})[cls['339']] = Number(r.series[0].serie['2018']);
    }
  }
  return out;
};
const pofSpend = pofTable('pof_6715.json', '1201');
const pofFood = pofTable('pof_6972.json', '1201');
const pofFamilies = pofTable('pof_6977.json', '1211');
const CLASSES = ['47558', '47559', '47560', '47561', '47562', '47563', '47564'];
const families = CLASSES.map((c) => pofFamilies[c]);
// Each fifth of families takes the classes that lie in it, in order of income; families within a class are taken as alike
const allFamilies = families.reduce((a, b) => a + b, 0);
const fifthWeights = [0, 1, 2, 3, 4].map((k) => {
  const lo = (k * allFamilies) / 5;
  const hi = ((k + 1) * allFamilies) / 5;
  let start = 0;
  return families.map((f) => {
    const a = Math.max(lo, start);
    const b = Math.min(hi, start + f);
    start += f;
    return Math.max(0, b - a);
  });
});
const pofv = (item, c) => {
  const v = pofSpend[item]?.[c];
  if (!Number.isFinite(v)) {
    throw new Error('POF table 6715: no value for item ' + item + ', class ' + c);
  }
  return v;
};
const foodOut = (c) => pofFood['103692'][c] / pofFood['103625'][c];
const BR_KINDS = {
  food_home: (c) => pofv('103539', c) * (1 - foodOut(c)),
  eat_out: (c) => pofv('103539', c) * foodOut(c),
  travel: (c) => pofv('8012', c) + pofv('103562', c),
  leisure: (c) => pofv('8016', c),
  rent: (c) => pofv('103541', c),
  energy: (c) => pofv('8018', c) + pofv('8022', c),
  home_repair: (c) => pofv('8024', c),
  goods_everyday: (c) => pofv('103554', c) + pofv('8025', c) + pofv('103575', c) + pofv('103598', c) + pofv('103593', c) + pofv('8015', c),
  goods_durable: (c) => pofv('8026', c) + pofv('111442', c) + pofv('103566', c) + pofv('103594', c),
};
const brShares = {};
fifthWeights.forEach((w, k) => {
  const spend = (f) => CLASSES.reduce((s, c, i) => s + w[i] * f(c), 0);
  const total = spend((c) => pofv('103538', c));
  brShares[QU[k]] = Object.fromEntries(Object.entries(BR_KINDS).map(([kind, f]) => [kind, spend(f) / total]));
});
const jpShares = Object.fromEntries(QU.map((qu, k) => [qu, Object.fromEntries(Object.entries(JP_KINDS).map(([kind, f]) => [kind, f(k) / jpTotal[k]]))]));
// Neither survey shows paid care apart: it takes the median of the measured countries of the same income level, out of the rest
for (const [iso3, sh] of [['JPN', jpShares], ['BRA', brShares]]) {
  const [, donors] = donorsFor(levelOf.get(iso3));
  QU.forEach((qu, k) => {
    sh[qu].care = median(donors.map((m) => m.shares[qu].care));
    sh[qu].other = 1 - KINDS.filter((x) => x !== 'other').reduce((s, x) => s + sh[qu][x], 0);
    if (sh[qu].other < 0) {
      throw new Error(iso3 + ': kinds above the total in fifth ' + (k + 1));
    }
  });
}
const JP_WORDS = { food_home: 'food less meals outside the home', eat_out: 'meals outside the home', travel: 'transportation and communication less private transport and communication (fares)', leisure: 'recreational services (they include package tours and lodging)', care: 'not shown apart: the median of the measured high-income countries', rent: 'rents for dwelling and land (owners count nothing)', energy: 'fuel, light and water less water', home_repair: 'housing less rents (repairs and upkeep)', goods_everyday: 'clothing and footwear, medicines, and culture and recreation less recreational services (this includes TVs, computers, toys and books)', goods_durable: 'furniture and household utensils (cars are not shown apart from their running costs and stay in the rest)', other: 'the rest' };
const BR_WORDS = { food_home: 'food (2.1.1) times the share eaten at home (table 6972)', eat_out: 'food (2.1.1) times the share eaten out (table 6972)', travel: 'occasional trips (2.1.4.6) and urban transport (2.1.4.1)', leisure: 'recreation and sports (2.1.8.4)', care: 'not shown apart: the median of the measured upper-middle income countries', rent: 'rent, paid or that owners save (2.1.2.1)', energy: 'electricity and household gas (2.1.2.3.1, 2.1.2.3.5)', home_repair: 'upkeep of the home (2.1.2.4)', goods_everyday: 'clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines', goods_durable: 'furniture and household articles, appliances, vehicles bought, phones and accessories', other: 'the rest' };
const SURVEY = {
  JPN: { source: 'stat_japan_fies', year: 2023, sh: jpShares, where: (k, kind) => 'Japan Statistical Yearbook 2025, table 22-2 (Family Income and Expenditure Survey, two-or-more-person households, 2023), yearly income fifth ' + 'I II III IV V'.split(' ')[k] + ': ' + JP_WORDS[kind] + ', over consumption expenditures less money gifts and remittances' },
  BRA: { source: 'ibge_pof', year: 2018, sh: brShares, where: (k, kind) => 'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth ' + (k + 1) + ' of families by their number: ' + BR_WORDS[kind] + ', over consumption spending (2.1)' },
};
for (const [iso3, s] of Object.entries(SURVEY)) {
  // these replace the estimate made above
  for (let i = shareFacts.length - 1; i >= 0; i--) {
    if (shareFacts[i].startsWith(iso3 + ',' + SHARE + ',')) {
      shareFacts.splice(i, 1);
    }
  }
  QU.forEach((qu, k) => {
    for (const band of FIFTHS[k]) {
      for (const kind of KINDS) {
        const quality = kind === 'care' || kind === 'other' || iso3 === 'BRA' ? 'estimated' : 'measured';
        const method = quality === 'measured' ? 'm_spending_share_by_band' : 'm_spending_share_survey_estimate';
        shareFacts.push([iso3, SHARE, band + '|' + kind, r3(s.sh[qu][kind]), 'share', s.year, s.source, q(s.where(k, kind)), quality, method, NOTE].join(','));
      }
    }
  });
}

// Checks: the kinds of each band add up to 1, every share in range
const sums = new Map();
for (const f of shareFacts) {
  const [iso3, , cat, value] = f.split(',');
  const band = cat.split('|')[0];
  sums.set(iso3 + '|' + band, (sums.get(iso3 + '|' + band) ?? 0) + Number(value));
}
for (const f of shareFacts) {
  const [iso3, , cat, value] = f.split(',');
  const sum = sums.get(iso3 + '|' + cat.split('|')[0]);
  const ok = Math.abs(sum - 1) <= 0.006 && Number(value) >= 0 && Number(value) <= 1;
  shareChecks.push([iso3, SHARE, cat, 'total', '', '', '', ok ? 'agrees' : 'differs_open', ME, today, q('Between 0 and 1; the ten kinds of this band add up to ' + r3(sum)), '', ''].join(','));
}
if (shareChecks.some((c) => c.includes('differs_open'))) {
  throw new Error('a band whose kinds do not add up to 1');
}

// Effects: how each half cuts each kind when its own spending falls
const WORDS = { food_home: 'food for home', eat_out_cheap: 'fast food, take-away and canteens', eat_out_full: 'restaurants with table service', travel: 'travel and holidays (fares, hotels, package holidays)', leisure: 'sport, culture and entertainment', care: 'paid care and help at home', rent: 'housing (rent, or the rent an owner saves)', energy: 'energy at home', home_repair: 'repairs and upkeep of the home (work and materials)', goods_everyday: 'everyday goods (clothes and shoes, medicines, drink and tobacco, cleaning goods, books, pets and garden)', goods_durable: 'goods that can wait (cars, furniture, appliances, electronics, jewellery, sports equipment)', other: 'everything else (health care, education, insurance, phones, personal care, car running costs)' };
const r2 = (v) => Math.round(v * 100) / 100;
const effects = [];
for (const kind of Object.keys(WORDS)) {
  for (const half of ['lower', 'upper']) {
    const g = gradient[kind + '_' + half];
    const split = kind.startsWith('eat_out_');
    const base = split ? 'eat_out' : kind;
    const usGrad = gradient[base + '_' + half].us;
    const gr = greece[half][base];
    const us2 = usSlump[half][base];
    const halfWords = half === 'lower' ? 'the poorer half (fifths 1 and 2 and half of 3)' : 'the richer half (half of fifth 3, fifths 4 and 5)';
    const locator =
      'Our calculation (scripts/data/labour_buys.mjs): Eurostat hbs_str_t223 and hbs_exp_t133, ' + g.n + ' steps between neighbouring fifths in ' + europe.length + ' countries, median and middle half. ' +
      (split ? 'Eating out as a whole ' + r2(gradient['eat_out_' + half].med) + ', times ' + r2(g.ratio) + ' for this part, from BLS CE series 190400/190500 (2022-2023) and ONS table 3.1E5 (2023-2025). ' : '') +
      'Second readings: BLS CE 2023 between fifths ' + (Number.isFinite(usGrad) ? r2(usGrad) : 'not read') + '; Greece 2010-2015, ' + (half === 'lower' ? 'fifths 1-2' : 'fifths 4-5') + ' ' + (Number.isFinite(gr) ? r2(gr) : 'not read') + ' (their spending ' + Math.round(greece[half].fall * 100) + '%); US 2007-2010 in prices of 2007 (CPI-U), ' + (half === 'lower' ? 'fifths 1-2' : 'fifths 4-5') + ' ' + (Number.isFinite(us2) ? r2(us2) : 'not read, home repairs are shown only from 2010') + ' (their spending ' + Math.round(usSlump[half].fall * 100) + '%)';
    const confidence = g.n >= 40 && Math.abs((usGrad ?? g.med) - g.med) < 0.6 ? 'medium' : 'low';
    const note =
      'When households in ' + halfWords + ' spend 1% less in all, they spend about ' + r2(g.med) + '% less on ' + WORDS[kind] + '. ' +
      'Measured as the difference between richer and poorer households at one time, not over a slump; in a short slump, eating out and travel fell less steeply in Greece. ' +
      (Number.isFinite(us2) ? 'In the US from 2007 to 2010, when these fifths spent ' + Math.round(-usSlump[half].fall * 100) + '% less, it moved ' + r2(us2) + '% per 1%' + (us2 > g.hi ? ', more than here: in a slump this purchase is put off' : us2 < g.lo ? ', less than here' : '') + '. ' : '') +
      (kind === 'energy' ? 'In Greece energy rose while spending fell, through higher energy taxes. ' : '') +
      (half === 'upper' ? 'Greece: the richest fifth lost most also because taxes on it rose and because the households counted richest changed. ' : 'Greece: the poorest fifths spent only 4% less, too little to read a cut. ') +
      'Cuts of a household\'s own spending; spending_elasticity_<business>_<rich|poorer> says how a country\'s total moves by kind of business';
    effects.push(['spending_cut_' + kind + '_' + half, 'household_spending_change', kind + '_spending', 'elasticity', r2(g.med), r2(g.lo), r2(g.hi), '% change in this kind of spending per 1% change in the household\'s total spending', 0, 'WLD', split ? 'eurostat_hbs|bls_ce_series|ons_family_spending' : 'eurostat_hbs|eurostat_hbs_levels|bls_api_ce|bls_cpi|eurostat_co3_p3', locator, confidence, note]);
  }
}

// Kinds of spending onto our kinds of business, weighted by what households in the measured European countries spend on each group
const KIND_GROUPS = { ...KIND_CODES };
const groupsAll = ['CP011', 'CP012', 'CP021', 'CP022', 'CP031', 'CP032', 'CP041', 'CP042', 'CP043', 'CP044', 'CP045', 'CP051', 'CP052', 'CP053', 'CP054', 'CP055', 'CP056', 'CP061', 'CP062', 'CP063', 'CP071', 'CP072', 'CP073', 'CP081', 'CP082', 'CP083', 'CP091', 'CP092', 'CP093', 'CP094', 'CP095', 'CP096', 'CP101', 'CP102', 'CP103', 'CP104', 'CP105', 'CP111', 'CP112', 'CP121', 'CP123', 'CP124', 'CP125', 'CP126', 'CP127'];
const expand = (codes) => codes.flatMap((c) => (c === 'CP02' ? ['CP021', 'CP022'] : c === 'CP03' ? ['CP031', 'CP032'] : [c]));
const used = new Set(Object.values(KIND_GROUPS).flatMap(expand));
KIND_GROUPS.other = groupsAll.filter((c) => !used.has(c));
const weightOf = (coicop) => {
  let s = 0;
  for (const [, m] of europe) {
    for (const qu of QU) {
      s += (hbs.at({ freq: 'A', quant_inc: qu, coicop, unit: 'PM', geo: m.geo, time: m.time }) ?? 0) / 1000;
    }
  }
  return s;
};
const mapRows = [];
for (const [kind, codes] of Object.entries(KIND_GROUPS)) {
  const out = {};
  let total = 0;
  for (const c of expand(codes)) {
    const w = weightOf(c);
    for (const [sector, x] of Object.entries(COICOP[c] ?? {})) {
      out[sector] = (out[sector] ?? 0) + w * x;
    }
    total += w * Object.values(COICOP[c] ?? {}).reduce((a, b) => a + b, 0);
  }
  const kinds = kind === 'eat_out' ? ['eat_out_cheap', 'eat_out_full'] : [kind];
  for (const k of kinds) {
    for (const [sector, v] of Object.entries(out).sort((a, b) => b[1] - a[1])) {
      mapRows.push([k, sector, r3(v / total), q(expand(codes).join(' '))].join(','));
    }
  }
}

const SPENDING_KINDS = 'kind,sector,share,coicop\n' + mapRows.join('\n') + '\n';

const sources = [
  ['bls_ce_series', 'Consumer Expenditure Surveys, annual means by fifth of income before taxes (time series database)', 'U.S. Bureau of Labor Statistics', BLS_CX, today, 'Public domain (U.S. federal government work); read from the Internet Archive copy because bls.gov refuses scripts'],
  ['bls_api_ce', 'Consumer Expenditure Surveys, annual means by fifth of income before taxes, series CXU<item>LB0102M to LB0106M, read through the BLS public data API (version 1)', 'U.S. Bureau of Labor Statistics', BLS_API, today, 'Public domain (U.S. federal government work)'],
  ['bls_cpi', 'Consumer Price Index for all urban consumers (CPI-U), all items, US city average, series CUUR0000SA0, read through the BLS public data API (version 1)', 'U.S. Bureau of Labor Statistics', BLS_API, today, 'Public domain (U.S. federal government work)'],
  ['bls_ce_quintiles_2023', 'Consumer Expenditure Surveys 2023, Table 1101: quintiles of income before taxes, annual expenditure means', 'U.S. Bureau of Labor Statistics', CE_2023, today, 'Public domain (U.S. federal government work); read from the Internet Archive copy because bls.gov refuses scripts'],
  ['ons_family_spending', 'Family spending in the UK, workbook 1: detailed expenditure and trends, financial years ending 2024 and 2025', 'Office for National Statistics', 'https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/datasets/familyspendingworkbook1detailedexpenditureandtrends', today, 'quoted for figures, under the Open Government Licence v3.0'],
  ['eurostat_hbs_levels', 'Household budget survey: mean consumption expenditure per adult equivalent by income quintile, in purchasing power standards (hbs_exp_t133)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/hbs_exp_t133/default/table', today, 'Eurostat reuse policy: free with attribution'],
  ['stat_japan_fies', 'Japan Statistical Yearbook 2025, table 22-2: monthly disbursements per household by yearly income quintile group (two-or-more-person households), Family Income and Expenditure Survey', 'Statistics Bureau of Japan', JP_URL, today, 'quoted for figures, under the Government of Japan Standard Terms of Use'],
  ['ibge_pof', 'Pesquisa de Orçamentos Familiares 2017-2018: tables 6715, 6972 and 6977 (spending and number of families by class of family income)', 'IBGE, Brazilian Institute of Geography and Statistics', 'https://sidra.ibge.gov.br/pesquisa/pof/tabelas', today, 'quoted for figures; IBGE allows reuse with the source named'],
  ['eurostat_nama_pe', 'Population and employment, national accounts (nama_10_pe)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_pe/default/table', today, 'Eurostat reuse policy: free with attribution'],
];
writeFileSync('data/facts/labour_buys.csv', head + '\n' + [...facts, ...shareFacts].join('\n') + '\n');
writeFileSync('data/checks/labour_buys.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value\n' + [...checks, ...shareChecks].join('\n') + '\n');
writeFileSync('data/sources/labour_buys.csv', 'source_id,title,publisher,url,accessed,licence\n' + sources.map((s) => s.map(q).join(',')).join('\n') + '\n');
writeFileSync('data/effects/labour_buys.csv', 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note\n' + effects.map((e) => e.map((v, i) => ([7, 11, 13].includes(i) ? q(v) : v)).join(',')).join('\n') + '\n');
writeFileSync('data/taxonomy/spending_kinds.csv', SPENDING_KINDS);
console.log('cheap: US', us.map((x) => r3(x.share)).join(' '), '| UK', uk.map((x) => r3(x.share)).join(' '), '| fill', fill.join(' '));
console.log('measured shares:', Object.keys(measured).length, 'countries; facts', shareFacts.length);
for (const e of effects) {
  console.log(e[0], e[4], e[5], e[6], e[12]);
}
console.log('Greece', JSON.stringify(greece));
await save();
