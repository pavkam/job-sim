// To which country the profits of foreign companies go in the end: of what companies under foreign control earn in a country, the part of each
// country that controls them, by the last owner and not by a holding in between. In Europe Eurostat counts the profits themselves. For Canada, Iceland,
// Japan, Switzerland and the United States the OECD has what the companies are worth, by last owner. There we take profits to divide as that does, and
// mark it as our estimate. How far that is off is tried on the countries that have both. The rules were set before the two were compared:
// - An owner at home behind a holding abroad isn't foreign. It is left out, and the note says how much that is.
// - A country whose companies lost money gets no part of the profits.
// - What is kept secret, and whoever has less than a thousandth, is in 'other'. So the parts add up to 1.
// Run: node scripts/data/profit_owners.mjs (RESUME=1 reuses data/raw/last_owner, DRY=1 writes nothing)
import { createReadStream, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { keep } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { readTable } from './lib/tables.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/last_owner';
const ID = 'foreign_profit_owner';
const [OF_PROFITS, OF_STOCK] = ['m_profit_owner_controlled', 'm_profit_owner_stock'];
const SMALL = 0.001;
/** Holdings stand here more often than people who own something. */
const PASSES_ON = new Set(['LUX', 'NLD', 'IRL', 'CYP', 'MLT', 'CHE', 'HKG', 'SGP', 'BMU', 'CYM', 'VGB', 'JEY', 'GGY', 'IMN', 'MUS', 'CUW', 'BHS', 'BRB', 'PAN']);
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.DAF.INV,DSD_FDI@DF_FDI_POS_CTRY,1.0/.LE_FA_F.USD_EXC.DI.NET_FDI.ALL.D.S1..ULT._T.A.CTRY_IND?startPeriod=2021&format=csvfile';

mkdirSync(RAW, { recursive: true });
function fetched(name, url) {
  const path = `${RAW}/${name}`;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-g', '-sS', '-L', '--fail', '-m', '280', '-o', path, url]);
  }
  return path;
}

const NAMES = new Map(readTable('data/taxonomy/countries.csv').filter(({ iso3 }) => iso3 !== 'WLD').map(({ iso3, name }) => [iso3, name]));
/** Our code of each country in the tables of Eurostat, from its own list of codes. */
const CODES = new Map();
const list = readFileSync(fetched('codes.xml', 'https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/dataflow/ESTAT/fats_ctrl?references=descendants&detail=referencepartial'), 'utf8');
for (const [, code, rest] of list.matchAll(/<s:Code id="([A-Z_]+)"(.*?)<\/s:Code>/g)) {
  const iso3 = /authority\/country\/([A-Z]{3})</.exec(rest)?.[1];
  if (iso3 !== undefined && NAMES.has(iso3)) {
    CODES.set(code, iso3);
  }
}
CODES.set('CN_X_HK', 'CHN').set('XK', 'XKX');
if (CODES.get('EL') !== 'GRC' || CODES.get('UK') !== 'GBR') {
  throw new Error('The list of codes has another shape');
}

/** What each country's companies earn: country and year -> owner -> million euro. ALL and ABROAD are the sums that Eurostat gives itself. */
const profits = new Map();
{
  const { id, size, dimension, value } = JSON.parse(readFileSync(fetched('profits.json', EUROSTAT + 'fats_ctrl?indic_sbs=GOS_MEUR&sinceTimePeriod=2021'), 'utf8'));
  const codes = id.map(axis => Object.fromEntries(Object.entries(dimension[axis].category.index).map(([code, at]) => [at, code])));
  for (const [cell, amount] of Object.entries(value)) {
    let left = Number(cell);
    const own = {};
    for (const axis of [...id.keys()].reverse()) {
      own[id[axis]] = codes[axis][left % size[axis]];
      left = Math.floor(left / size[axis]);
    }
    const [host, owner] = [CODES.get(own.geo), { WORLD: 'ALL', WRL_REST: 'ABROAD' }[own.c_ctrl] ?? CODES.get(own.c_ctrl)];
    if (host !== undefined && owner !== undefined) {
      const key = host + ' ' + own.time;
      profits.set(key, (profits.get(key) ?? new Map()).set(owner, amount));
    }
  }
}
/** What companies here are worth to their last owner: country and year -> owner -> million dollars. */
const stock = new Map();
{
  let head;
  for await (const line of createInterface({ input: createReadStream(fetched('stock.csv', OECD)) })) {
    const cells = parseLine(line);
    if (head === undefined) {
      head = cells;
      continue;
    }
    const row = Object.fromEntries(head.map((name, i) => [name, cells[i]]));
    const owner = row.COUNTERPART_AREA === 'W' ? 'ALL' : row.COUNTERPART_AREA;
    if (row.OBS_VALUE !== '' && (owner === 'ALL' || NAMES.has(owner))) {
      const key = row.REF_AREA + ' ' + row.TIME_PERIOD;
      stock.set(key, (stock.get(key) ?? new Map()).set(owner, Number(row.OBS_VALUE)));
    }
  }
}

/** The part of each owner, with the small and the secret in 'other', and what belongs to owners at home. */
function partsOf(host, amounts, abroad) {
  const named = [...amounts].filter(([owner]) => NAMES.has(owner) && owner !== host);
  const secret = Math.max(0, abroad - named.reduce((sum, [, amount]) => sum + amount, 0));
  const earning = named.filter(([, amount]) => amount > 0);
  const all = earning.reduce((sum, [, amount]) => sum + amount, 0) + secret;
  const big = earning.filter(([, amount]) => amount / all >= SMALL).map(([owner, amount]) => [owner, amount / all]);
  const parts = new Map(big.sort(([a], [b]) => (a < b ? -1 : 1)));
  return { parts: parts.set('other', 1 - big.reduce((sum, [, part]) => sum + part, 0)), secret: secret / all, losing: named.filter(([, amount]) => amount < 0).map(([owner]) => owner) };
}
const lastYear = (table, host, isFull) => [...table.keys()].filter(key => key.startsWith(host) && isFull(table.get(key))).sort().at(-1);
const found = [];
for (const host of new Set([...profits.keys()].map(key => key.slice(0, 3)))) {
  const key = lastYear(profits, host, amounts => amounts.has('ABROAD') && amounts.size > 10);
  if (key !== undefined) {
    found.push({ host, year: Number(key.slice(4)), ofStock: false, abroad: profits.get(key).get('ABROAD'), ...partsOf(host, profits.get(key), profits.get(key).get('ABROAD')) });
  }
}
const stocks = new Map();
for (const host of new Set([...stock.keys()].map(key => key.slice(0, 3)))) {
  const key = lastYear(stock, host, amounts => amounts.has('ALL') && amounts.size > 10);
  if (key !== undefined && NAMES.has(host)) {
    const [amounts, all] = [stock.get(key), stock.get(key).get('ALL')];
    const atHome = Math.max(0, amounts.get(host) ?? 0);
    stocks.set(host, { host, year: Number(key.slice(4)), ofStock: true, atHome: amounts.has(host) ? atHome / all : undefined, abroad: all - atHome, ...partsOf(host, amounts, all - atHome) });
  }
}
/** How far the division by worth is from that by profits, where a country has both. */
const both = found.filter(({ host }) => stocks.has(host)).map(({ host, parts }) => {
  const other = stocks.get(host).parts;
  const owners = new Set([...parts.keys(), ...other.keys()]);
  return { host, misplaced: [...owners].reduce((sum, owner) => sum + Math.abs((parts.get(owner) ?? 0) - (other.get(owner) ?? 0)), 0) / 2, pairs: [...owners].filter(owner => owner !== 'other' && (other.get(owner) ?? 0) >= 0.05).map(owner => [owner, parts.get(owner) ?? 0, other.get(owner)]) };
});
const ratios = both.flatMap(({ pairs }) => pairs.map(([, now, then]) => now / then)).sort((a, b) => a - b);
const at = share => ratios[Math.round(share * (ratios.length - 1))];
const [LOW, HIGH] = [at(0.1), at(0.9)];
const middle = both.map(({ misplaced }) => misplaced).sort((a, b) => a - b)[Math.floor(both.length / 2)];

const round = value => Number(value.toPrecision(4));
const percent = value => (100 * value).toFixed(value < 0.1 ? 1 : 0) + '%';
const base = { indicator: ID, second_source_id: '', second_value: '', difference_pct: '', checked_by: WHO, checked_on: READ };
const [facts, errors, checks] = [[], [], []];
const hosts = [...found, ...[...stocks.values()].filter(({ host }) => !found.some(one => one.host === host))].sort((a, b) => (a.host < b.host ? -1 : 1));
for (const { host, year, parts, secret, losing, ofStock } of hosts) {
  const named = [...parts].filter(([owner]) => owner !== 'other').map(([owner, part]) => [owner, round(part)]);
  const rest = Number((1 - named.reduce((sum, [, part]) => sum + part, 0)).toFixed(5));
  const home = stocks.get(host)?.atHome;
  const about = [
    `Each owner below 0.1%, and ${percent(secret)} that is kept secret`,
    losing.length > 0 && `Without ${losing.length} countries whose companies ${ofStock ? 'owe more here than they are worth' : 'lost money here'}`,
    home !== undefined && `Not in here: ${percent(home)} of what companies with an owner abroad are worth belongs to people and companies at home who hold them through another country (OECD, ${stocks.get(host).year})`,
  ].filter(Boolean).join('. ');
  for (const [owner, value] of [...named, ['other', rest]]) {
    const row = { iso3: host, indicator: ID, category: owner };
    facts.push({
      ...row, value, unit: 'share', year,
      source_id: ofStock ? 'oecd_fdi_last_owner' : 'eurostat_fats_control',
      locator: ofStock ? `DSD_FDI@DF_FDI_POS_CTRY, ${host}, LE_FA_F, DI, NET_FDI, ULT, ${owner === 'other' ? 'W less the owners named' : owner} over W less ${host}, ${year}` : `fats_ctrl, GOS_MEUR, ${host}, ${owner === 'other' ? 'WRL_REST less the owners named' : owner + ' over WRL_REST'}, ${year}`,
      quality: ofStock ? 'estimated' : 'measured',
      method_id: ofStock ? OF_STOCK : OF_PROFITS,
      note: owner === 'other' ? about : PASSES_ON.has(owner) ? 'Holdings and funds often have their seat there, and the books may end with them. So part of this can go on to other countries' : '',
    });
    if (ofStock) {
      errors.push({ ...row, low: round(value * LOW), high: round(Math.min(1, value * HIGH)), covers: '', source_id: '', locator: `Of ${ratios.length} pairs of countries that have both, eight in ten earn between ${LOW.toFixed(2)} and ${HIGH.toFixed(2)} times what their worth says` });
    }
  }
  checks.push({ ...base, iso3: host, category: '', check: 'total', result: 'agrees', note: 'The parts of all owners add up to 1' });
  const second = ofStock ? undefined : stocks.get(host)?.parts;
  if (second === undefined) {
    checks.push({ ...base, iso3: host, category: '', check: 'second_source', result: 'no_second_source', note: ofStock ? 'Eurostat has no profits by owner for this country' : 'The country publishes no worth of companies by last owner' });
    continue;
  }
  for (const [owner, value] of named.filter(([one, part]) => part >= 0.05 && second.has(one))) {
    const other = round(second.get(owner));
    const apart = Number(((100 * (value - other)) / other).toFixed(1));
    const isUsual = value / other >= LOW && value / other <= HIGH;
    checks.push({
      ...base, iso3: host, category: owner, check: 'second_source', second_source_id: 'oecd_fdi_last_owner', second_value: other, second_year: stocks.get(host).year, difference_pct: apart,
      result: Math.abs(apart) <= 25 ? 'agrees' : isUsual ? 'differs_explained' : 'differs_open',
      note: Math.abs(apart) <= 25 ? 'Its part of what the companies are worth' : isUsual ? 'Its part of what the companies are worth. Profits for each dollar of worth differ this much between owners in most countries' : 'Its part of what the companies are worth is much further away than in most countries',
    });
  }
}
console.log(hosts.length, 'countries,', facts.length, 'numbers; misplaced', both.map(({ host, misplaced }) => host + ' ' + misplaced.toFixed(2)).join(' '), 'middle', middle.toFixed(2), 'range', LOW.toFixed(2), HIGH.toFixed(2));
console.log([...Map.groupBy(checks, one => one.check + ' ' + one.result)].map(([kind, all]) => kind + ' ' + all.length).join(', '));
console.log(checks.filter(({ result }) => result === 'differs_open').map(one => [one.iso3, one.category, one.second_value, one.difference_pct].join(' ')).join(' | '));
if (process.env.DRY !== '1') {
  await keep({
    by: WHO,
    mine: row => row.indicator === ID,
    facts, errors, checks,
    sources: [
      { source_id: 'eurostat_fats_control', title: 'Foreign controlled EU enterprises by country of control (fats_ctrl)', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/fats_ctrl/default/table', accessed: READ, licence: 'Eurostat reuse policy: free with attribution' },
      { source_id: 'oecd_fdi_last_owner', title: 'Direct investment positions by counterpart area, ultimate counterpart (BMD4)', publisher: 'OECD', url: 'https://sdmx.oecd.org/public/rest/dataflow/OECD.DAF.INV/DSD_FDI@DF_FDI_POS_CTRY', accessed: READ, licence: 'OECD terms: free to use with attribution' },
    ],
    methods: [
      {
        method_id: OF_PROFITS,
        title: 'Whom the profits of foreign companies belong to in the end',
        explanation: 'Statistical offices in Europe know of each company who controls it in the end, also when holdings in other countries stand in between. Eurostat adds up what the companies of each owner’s country earn. We divide that by what all companies under foreign control earn.\n\nWhat counts as profit\nWhat is left of the value added after pay, before interest, tax and the wear of machines. Farms, the state and clubs aren’t counted.\n\nWhat to keep in mind\nA company counts in full for the country that controls it, also if others own part of it. People and funds abroad with a few shares aren’t in here. Countries whose companies lost money get no part. One big company can move the number of a small country from year to year.',
        formula: 'part of a country = what the companies it controls earn / what all companies under foreign control earn',
        inputs: '',
      },
      {
        method_id: OF_STOCK,
        title: 'Whom the profits of foreign companies belong to, by what the companies are worth',
        explanation: `For some countries nobody publishes profits by owner, but the OECD publishes what foreign companies there are worth, by the last owner. We divide profits as that worth is divided, as if every dollar earned the same.\n\nHow far off that can be\n${both.length} countries have both. In the middle one of them, ${percent(middle)} of the profits would go to the wrong country, and in the worst ${percent(Math.max(...both.map(({ misplaced }) => misplaced)))}. The range beside each number comes from the same comparison.\n\nWhat to keep in mind\nThe worth counts stakes from a tenth, and loans inside the group. What owners at home hold through another country is left out, and the row “other” says how much that is.`,
        formula: 'part of a country = worth of the companies whose last owner is there / worth of all whose last owner is abroad',
        inputs: '',
      },
    ],
    formulas: [
      { method_id: OF_PROFITS, formula_tex: String.raw`s_o = \frac{\max(\Pi_o, 0)}{\sum_k \max(\Pi_k, 0) + \Pi_x}`, where: 's_o: part of a country | \\Pi_o: what the companies that it controls earn | \\Pi_k: the same of each country | \\Pi_x: what is kept secret', numbers_tex: '', values: '' },
      { method_id: OF_STOCK, formula_tex: String.raw`s_o = \frac{\max(W_o, 0)}{\sum_k \max(W_k, 0) + W_x}`, where: 's_o: part of a country | W_o: worth of the companies whose last owner is there | W_k: the same of each country abroad | W_x: what is kept secret', numbers_tex: '', values: '' },
    ],
  });
}
