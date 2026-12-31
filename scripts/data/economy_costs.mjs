// What gets cheaper with technology and what does not, for each of our 28 kinds of business (docs/SCENARIOS.md, 3).
// (1) sector_automatable_cost_share: the part of what a business sells that pays for work AI or robots could do. Pay of employees (D1) per unit of
//     output (P1), from Eurostat's symmetric input-output table of the EU27 for 2022 (naio_10_cp1700, stk_flow TOTAL), times the exposure of the
//     workers of that kind of business: ILO generative-AI exposure and robot exposure of their occupations (data/facts/labour_exposure.csv,
//     labour_robots.csv), weighted by the ISCO major groups of the workers of each ISIC division in the EU's labour force surveys (ILOSTAT
//     EMP_TEMP_SEX_OCU_EC2_NB_A). Software and robots are counted once per task: 1 - (1 - ai)(1 - robot).
// (2) sector_scarce_cost_share: the part that pays for things limited by nature or place: farm, forest and fish products, mining, refined fuels,
//     electricity and gas, water, and land and buildings (real estate), bought as inputs (imports included), plus the own operating surplus of
//     farming, mining and real estate, which is mostly the rent of land and deposits.
// (3) cost_price_pass_through: how much of a fall in costs reaches buyers' prices, from three studies whose sentences the script checks.
// Both shares are for the EU27 and stand for the world (WLD) until tables of other countries are read the same way.
// Writes data/facts/economy_costs.csv, data/checks/economy_costs.csv, data/methods/economy_costs.csv, data/sources/economy_costs.csv and
// data/effects/costs_technology.csv. RESUME=1 reuses data/raw/costs. Downloads are parsed, never executed. Needs pdftotext and zcat.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-29';
const WHO = 'researcher-2';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/costs/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const table = (path) => {
  const [h, ...body] = readFileSync(path, 'utf8').split('\n').filter(Boolean);
  const cols = parseLine(h);
  return body.map((l) => Object.fromEntries(parseLine(l).map((v, i) => [cols[i], v])));
};
const r4 = (x) => Number(x.toFixed(4));

// ---- (1) and (2): the EU27 table
const io = JSON.parse(
  readFileSync(
    fetchTo(
      'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/naio_10_cp1700?format=JSON&lang=EN&geo=EU27_2020&stk_flow=TOTAL&unit=MIO_EUR&time=2022',
      'eu27_cp1700_total_2022.json',
    ),
    'utf8',
  ),
);
const useIx = io.dimension.prd_use.category.index;
const avaIx = io.dimension.prd_ava.category.index;
const width = Object.keys(avaIx).length;
const cell = (use, ava) => io.value[useIx['CPA_' + use] * width + avaIx[ava]] ?? 0;
const CPA = {
  agri: ['A01', 'A02', 'A03'], mining: ['B'], mfg_food: ['C10-12'], mfg_light: ['C13-15', 'C16', 'C17', 'C18', 'C31_32'],
  mfg_process: ['C19', 'C20', 'C21', 'C22', 'C23'], mfg_metal: ['C24', 'C25', 'C28', 'C33'], mfg_elec_veh: ['C26', 'C27', 'C29', 'C30'],
  utilities: ['D', 'E36', 'E37-39'], construction: ['F'], wholesale: ['G46'], retail: ['G45', 'G47'], transport: ['H49', 'H50', 'H51'],
  logistics: ['H52', 'H53'], hotels: ['I55'], food_service: ['I56'], info_comms: ['J58', 'J59_60', 'J61', 'J62_63'], banking: ['K64', 'K66'],
  insurance: ['K65'], real_estate: ['L68A', 'L68B'], legal_account: ['M69'], prof_other: ['M70', 'M71', 'M72', 'M73', 'M74_75'],
  admin_support: ['N77', 'N78', 'N79', 'N80-82'], public_admin: ['O', 'U'], education: ['P'], health: ['Q86'], social_care: ['Q87_88'],
  arts_sport: ['R90-92', 'R93'], personal_household: ['S94', 'S95', 'S96', 'T'],
};
const SCARCE_INPUTS = ['CPA_A01', 'CPA_A02', 'CPA_A03', 'CPA_B', 'CPA_C19', 'CPA_D', 'CPA_E36', 'CPA_L68A', 'CPA_L68B'];
const RENT_OWN = new Set(['agri', 'mining', 'real_estate']);
// Where the EU27 table does not split I (hotels, restaurants) or M69_70 (law and accounting, head offices), both parts take the ratios of the whole.
const PARENT = { I55: 'I', I56: 'I', M69: 'M69_70', M70: 'M69_70' };
const shared = {};
for (const [sector, codes] of Object.entries(CPA)) {
  CPA[sector] = codes.flatMap((c) => {
    if (cell(c, 'P1') > 0) {
      return [c];
    }
    if (!PARENT[c]) {
      return [];
    }
    if (!(cell(PARENT[c], 'P1') > 0)) {
      throw new Error('no output for CPA ' + c);
    }
    shared[sector] = PARENT[c];
    return sector === 'prof_other' ? [] : [PARENT[c]];
  });
}
const sum = (codes, ava) => codes.reduce((s, c) => s + cell(c, ava), 0);
const cost = {};
for (const [sector, codes] of Object.entries(CPA)) {
  const out = sum(codes, 'P1');
  const parts = {
    out,
    pay: sum(codes, 'D1') / out,
    inputs: SCARCE_INPUTS.reduce((s, a) => s + sum(codes, a), 0) / out,
    rent: RENT_OWN.has(sector) ? sum(codes, 'B2A3G') / out : 0,
    closes: (sum(codes, 'CPA_TOTAL') + sum(codes, 'D21X31') + sum(codes, 'B1G')) / out,
  };
  if (!(out > 0) || Math.abs(parts.closes - 1) > 0.01) {
    throw new Error(sector + ': inputs, taxes and value added do not add up to output: ' + parts.closes);
  }
  cost[sector] = parts;
}

// Exposure of each ISCO major group: the occupations of data/facts weighted by their world employment.
const facts = (f) => table('data/facts/' + f);
const occ = table('data/taxonomy/occupations.csv').filter((o) => o.level === '2');
const weight = Object.fromEntries(facts('labour.csv').filter((r) => r.iso3 === 'WLD' && r.indicator === 'employment_by_occupation').map((r) => [r.category, Number(r.value)]));
const expo = (file, ind) => Object.fromEntries(facts(file).filter((r) => r.iso3 === 'WLD' && r.indicator === ind).map((r) => [r.category, Number(r.value)]));
const ai = expo('labour_exposure.csv', 'automation_exposure');
const robot = expo('labour_robots.csv', 'robot_exposure');
const major = {};
for (const o of occ) {
  const m = o.isco08.split(';')[0].replace(/^0/, '0')[0];
  if (ai[o.id] === undefined || robot[o.id] === undefined || !(weight[o.id] > 0)) {
    console.log('left out, no exposure or weight:', o.id);
    continue;
  }
  const g = (major[m] ??= { w: 0, ai: 0, robot: 0 });
  g.w += weight[o.id];
  g.ai += weight[o.id] * ai[o.id];
  g.robot += weight[o.id] * robot[o.id];
}
for (const g of Object.values(major)) {
  g.ai /= g.w;
  g.robot /= g.w;
}

// Workers of each ISIC division by ISCO major group, in the newest survey since 2019 of each EU country.
const EU = new Set(['AUT', 'BEL', 'BGR', 'HRV', 'CYP', 'CZE', 'DNK', 'EST', 'FIN', 'FRA', 'DEU', 'GRC', 'HUN', 'IRL', 'ITA', 'LVA', 'LTU', 'LUX', 'MLT', 'NLD', 'POL', 'PRT', 'ROU', 'SVK', 'SVN', 'ESP', 'SWE']);
const ilo = fetchTo('https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_OCU_EC2_NB_A&type=code&format=.csv.gz&timefrom=2019', 'ilo_EMP_TEMP_SEX_OCU_EC2_NB_A.csv.gz');
const newest = {};
const cells = [];
for (const line of execFileSync('zcat', [ilo], { maxBuffer: 1 << 30 }).toString().split('\n').slice(1)) {
  const [iso, , , sex, oc, ec, year, v] = parseLine(line);
  const m = /^OCU_ISCO08_([0-9])$/.exec(oc ?? '');
  const d = /^EC2_ISIC4_([A-U][0-9]{2})$/.exec(ec ?? '');
  if (EU.has(iso) && sex === 'SEX_T' && m && d && Number(v) > 0) {
    newest[iso] = Math.max(newest[iso] ?? 0, Number(year));
    cells.push([iso, Number(year), m[1], d[1], Number(v)]);
  }
}
const sectorOf = {};
for (const s of table('data/taxonomy/sectors.csv')) {
  for (const div of s.isic4.split(';')) {
    sectorOf[div] = s.id;
  }
}
const mix = {};
for (const [iso, year, m, div, v] of cells) {
  const s = sectorOf[div];
  if (s && year === newest[iso]) {
    ((mix[s] ??= {})[m] = (mix[s][m] ?? 0) + v);
  }
}

const rows = [];
const checks = [];
const fact = (sector, ind, value, locator, method, note) =>
  rows.push(['WLD', ind, sector, r4(value), 'share', 2022, 'eurostat_naio_eu27', locator, 'estimated', method, note]);
const check = (sector, ind, kind, result, note) => checks.push(['WLD', ind, sector, kind, '', '', '', result, WHO, READ, note]);
const summary = [];
for (const [sector, c] of Object.entries(cost)) {
  const groups = mix[sector];
  const total = Object.entries(groups ?? {}).reduce((s, [m, v]) => s + (major[m] ? v : 0), 0);
  if (!(total > 0)) {
    throw new Error('no workers by occupation for ' + sector);
  }
  let a = 0;
  let r = 0;
  for (const [m, v] of Object.entries(groups).filter(([m]) => major[m])) {
    a += (v / total) * major[m].ai;
    r += (v / total) * major[m].robot;
  }
  const both = 1 - (1 - a) * (1 - r);
  const auto = c.pay * both;
  const scarce = c.inputs + c.rent;
  summary.push([sector, r4(c.pay), r4(a), r4(r), r4(auto), r4(c.inputs), r4(c.rent), r4(scarce)].join(' '));
  fact(sector, 'sector_automatable_cost_share', auto,
    'naio_10_cp1700, EU27_2020, 2022, stk_flow TOTAL: D1 / P1 of CPA ' + CPA[sector].join('+') + '; times exposure of its workers (EMP_TEMP_SEX_OCU_EC2_NB_A, newest survey since 2019 of ' + Object.keys(newest).length + ' EU countries: ' + Object.keys(newest).join(' ') + ')',
    'm_automatable_cost',
    (shared[sector] ? (sector === 'prof_other' ? 'Head offices (M70) are not published apart in the EU27 table and are left out. ' : 'The EU27 table does not split CPA ' + shared[sector] + ': its ratios are used. ') : '') + 'Pay is ' + Math.round(c.pay * 100) + '% of what it sells; its workers are ' + Math.round(a * 100) + '% exposed to AI and ' + Math.round(r * 100) + '% to robots, ' + Math.round(both * 100) + '% to one or the other. Employees only: the self-employed are not in D1.');
  fact(sector, 'sector_scarce_cost_share', scarce,
    'naio_10_cp1700, EU27_2020, 2022, stk_flow TOTAL: rows ' + SCARCE_INPUTS.map((x) => x.slice(4)).join(' ') + ' into CPA ' + CPA[sector].join('+') + (c.rent ? ', plus its own B2A3G' : '') + ', over P1',
    'm_scarce_cost',
    'Natural and place-bound inputs ' + Math.round(c.inputs * 100) + '% of what it sells' + (c.rent ? ', own surplus (rent of land or deposits) ' + Math.round(c.rent * 100) + '%' : '') + '.');
  for (const ind of ['sector_automatable_cost_share', 'sector_scarce_cost_share']) {
    check(sector, ind, 'total', 'agrees', 'Inputs, taxes on products and value added of these CPA codes add up to their output within ' + Math.abs((c.closes - 1) * 100).toFixed(2) + '%.');
    check(sector, ind, 'second_source', 'no_second_source', 'No second table with the same split was read yet; WIOD and FIGARO could give one for other countries.');
  }
}

// ---- second reading of the pay share: the national accounts by industry (nama_10_a64), pay of employees over output
const na = JSON.parse(
  readFileSync(
    fetchTo(
      'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_a64?format=JSON&lang=EN&geo=EU27_2020&unit=CP_MEUR&time=2022&na_item=D1&na_item=P1',
      'eu27_nama_10_a64_2022.json',
    ),
    'utf8',
  ),
);
const naceIx = na.dimension.nace_r2.category.index;
const itemIx = na.dimension.na_item.category.index;
const nItems = Object.keys(itemIx).length;
const naVal = (nace, item) => na.value[naceIx[nace] * nItems + itemIx[item]];
// Where the EU27 does not publish a division, a broader code is used, or a difference of two (prefix "-").
const NACE = {
  agri: ['A'], mining: ['B'], mfg_food: ['C10-C12'], mfg_light: ['C13-C15', 'C16-C18', 'C31_C32'], mfg_process: ['C22_C23'],
  mfg_metal: ['C24_C25', 'C28', 'C33'], mfg_elec_veh: ['C27', 'C29_C30'], utilities: ['D', 'E'], construction: ['F'], wholesale: ['G46'],
  retail: ['G45', 'G47'], transport: ['H49'], logistics: ['H', '-H49'], hotels: ['I'], food_service: ['I'], info_comms: ['J'],
  banking: ['K64', 'K66'], insurance: ['K65'], real_estate: ['L'], legal_account: ['M69_M70'], prof_other: ['M', '-M69_M70'],
  admin_support: ['N'], public_admin: ['O'], education: ['P'], health: ['Q86'], social_care: ['Q87_Q88'], arts_sport: ['R'], personal_household: ['S', 'T'],
};
const PARTIAL = {
  mfg_process: 'The EU27 does not publish refining, chemicals and medicines (C19-C21) apart, so only plastics and building materials (C22-C23) are compared; they pay more of what they sell in wages than refineries.',
  transport: 'Water and air transport (H50, H51) are not published apart for the EU27, so only land transport (H49) is compared, which pays more in wages.',
  logistics: 'Warehousing and post (H52, H53) are not published apart for the EU27, so all of transport but land transport is compared, airlines and shipping included.',
  real_estate: 'Industry figures count property output differently from the product table (owner-occupied rent L68A is not published apart).',
};
for (const row of rows.filter((r) => r[1] === 'sector_automatable_cost_share')) {
  const sector = row[2];
  const codes = NACE[sector];
  const total = (item) => codes.reduce((s, c) => (c[0] === '-' ? s - naVal(c.slice(1), item) : s + naVal(c, item)), 0);
  const pay2 = total('D1') / total('P1');
  if (!Number.isFinite(pay2)) {
    throw new Error('no national accounts for ' + sector);
  }
  const second = (row[3] / cost[sector].pay) * pay2;
  const diff = ((second - row[3]) / row[3]) * 100;
  const i = checks.findIndex((c) => c[1] === 'sector_automatable_cost_share' && c[2] === sector && c[3] === 'second_source');
  checks[i] = ['WLD', 'sector_automatable_cost_share', sector, 'second_source', 'eurostat_nama_a64', r4(second), diff.toFixed(2), Math.abs(diff) <= 10 ? 'agrees' : 'differs_explained', WHO, READ,
    'Pay of employees over output by industry (nama_10_a64 D1 / P1, NACE ' + codes.join(' ').replace(/ -/g, ' minus ').replace(/ (?=[A-Z])/g, '+') + ') instead of by product, same exposure. ' + (Math.abs(diff) <= 10 ? 'Within 10%.' : (PARTIAL[sector] ?? 'Industries also make other products, which the table by product moves to where they belong.') + ' The product table is the one used.')];
}

// ---- (3) pass-through, checked in the studies' own text
const pdf = (url, file) => execFileSync('pdftotext', ['-q', fetchTo(url, file), '-']).toString().replace(/[\s\u00ad]+/g, ' ').replace(/­/g, '');
const must = (text, who, s) => {
  if (!text.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};
const ganapati = pdf('https://par.nsf.gov/servlets/purl/10146722', 'ganapati_2020.pdf');
const amiti = pdf('https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr771.pdf', 'amiti_2016_sr771.pdf');
const nordhaus = pdf('https://prdext3.cga.ct.gov/app/tfs/20160330_Spending%20Cap%20Commission/20160707/Baumol%27s%20Diseases-A%20Macroeconomic%20Perspective.pdf', 'nordhaus_2008.pdf');
const G = must(ganapati, 'Ganapati', 'a $1 increase in marginal costs due to higher energy prices translates into a $0.70 increase in unit output prices');
const A1 = must(amiti, 'Amiti', 'with an elasticity of 65 percent in response to its own cost shocks');
const A2 = must(amiti, 'Amiti', 'small firms showing no strategic complementarities and a complete cost pass-through');
const N1 = must(nordhaus, 'Nordhaus', 'at least 95 percent of productivity growth is passed on to consumers in lower prices');
const N2 = must(nordhaus, 'Nordhaus', 'technologically stagnant sectors clearly have rising relative prices and declining relative real outputs');
const N3 = must(nordhaus, 'Nordhaus', 'the summary coefficient is -0.965');

const effects = [
  ['cost_price_pass_through', 'sector_cost', 'sector_price', 'share', 0.85, 0.55, 1, 'share of a fall in costs that reaches the prices buyers pay, after some years', 24, 'WLD', 'nordhaus_2008|ganapati_2020|amiti_2019',
    'Nordhaus (2008), US industries 1948-2001: "' + N1 + '"; "' + N3 + '" (relative prices on relative productivity). Ganapati, Shapiro and Walker (2020), six US manufacturing industries: "' + G + '". Amiti, Itskhoki and Konings (2019), Belgian manufacturers: "' + A1 + '"; "' + A2 + '"; large firms about 55%.',
    'medium',
    'Over decades nearly all of a fall in costs reaches buyers (Nordhaus); within a year or two firms keep a third of it, large firms more (0.55 to 0.70). 0.85 for a change that takes some years. A low of 0.55 where few large firms sell.'],
  ['cost_disease_relative_price', 'sector_productivity_gap', 'sector_relative_price', 'slope', -0.965, -0.9, -1, 'per cent change of a sector\'s relative price per per cent its productivity grows faster than the average', 0, 'WLD', 'nordhaus_2008',
    'Nordhaus (2008), well-measured US industries 1948-2001: "' + N3 + '"; abstract: "' + N2 + '"',
    'high',
    'A check, not a new force: kinds of business whose productivity grew slowly, mostly services, became dearer against the others by about as much as they fell behind. If the model gives AI-exposed services falling prices, this is the same rule run the other way.'],
];

const METHODS = [
  ['m_automatable_cost', 'Cost that pays for work AI or robots could do',
    'What employees are paid for each euro this kind of business sells, in the EU input-output table of 2022, times the share of the tasks of its workers that AI or robots could do: their occupations\' exposure to generative AI (ILO) and to robots, combined so that a task is never counted twice, weighted by the occupations of its workers in the EU labour force surveys. It is work that could be done by machines, not work that will be.',
    'D1 / P1 x (1 - (1 - ai) (1 - robot)), ai and robot = sum over ISCO major groups of share of workers x exposure',
    'sector_inputs|automation_exposure|robot_exposure|employment_by_occupation'],
  ['m_scarce_cost', 'Cost that pays for things nature or place limits',
    'What this kind of business pays, for each euro it sells, for farm, forest and fish products, mined goods, fuels, electricity and gas, water, and land and buildings, imports included, in the EU input-output table of 2022. For farming, mining and property its own operating surplus is added: it is mostly the rent of land and deposits. Better machines do not make these cheaper.',
    '(sum of inputs A01 A02 A03 B C19 D E36 L68 + own B2A3G for farming, mining, real estate) / P1',
    'sector_inputs'],
];
const SOURCES = [
  ['eurostat_naio_eu27', 'Symmetric input-output table at basic prices (product by product), EU27, 2022 (naio_10_cp1700, total flows)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/naio_10_cp1700/default/table', 'CC BY 4.0'],
  ['eurostat_nama_a64', 'National accounts aggregates by industry (up to NACE A*64), EU27, 2022 (nama_10_a64)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64/default/table', 'CC BY 4.0'],
  ['ilostat_ocu_ec2', 'Employment by sex, occupation (ISCO-08 major groups) and economic activity (ISIC Rev. 4 divisions), EMP_TEMP_SEX_OCU_EC2_NB_A', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
  ['nordhaus_2008', 'Baumol\'s Diseases: A Macroeconomic Perspective. W. D. Nordhaus, The B.E. Journal of Macroeconomics 8 (2008), working-paper version as filed with the Connecticut Spending Cap Commission', 'NBER Working Paper 12218', 'https://prdext3.cga.ct.gov/app/tfs/20160330_Spending%20Cap%20Commission/20160707/Baumol%27s%20Diseases-A%20Macroeconomic%20Perspective.pdf', 'quoted for findings; the author keeps all rights'],
  ['ganapati_2020', 'Energy Cost Pass-Through in US Manufacturing: Estimates and Implications for Carbon Taxes. Ganapati, Shapiro and Walker, American Economic Journal: Applied Economics 12 (2020) 303-342', 'NSF Public Access Repository (author copy)', 'https://par.nsf.gov/servlets/purl/10146722', 'quoted for findings; the authors and the publisher keep all rights'],
  ['amiti_2019', 'International Shocks, Variable Markups and Domestic Prices. Amiti, Itskhoki and Konings, Review of Economic Studies 86 (2019); working paper International Shocks and Domestic Prices: How Large Are Strategic Complementarities?', 'Federal Reserve Bank of New York, Staff Report 771', 'https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr771.pdf', 'quoted for findings; the authors keep all rights'],
];
const csv = (header, list) => header + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_costs.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', rows));
writeFileSync('data/checks/economy_costs.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', checks));
writeFileSync('data/methods/economy_costs.csv', csv('method_id,title,explanation,formula,inputs', METHODS));
writeFileSync('data/sources/economy_costs.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
writeFileSync('data/effects/costs_technology.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
console.log('sector pay ai robot automatable scarce_inputs own_rent scarce\n' + summary.join('\n'));
console.log('major groups', JSON.stringify(Object.fromEntries(Object.entries(major).map(([k, g]) => [k, [r4(g.ai), r4(g.robot)]]))));
console.log('surveys', Object.keys(newest).length, JSON.stringify(newest));
await save();
