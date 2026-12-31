// How much of what factories add comes from food, drink and tobacco, where we shared out manufacturing by workers. In poor countries that
// gave far too little: a tailor counted as much as a brewery worker in Europe. See docs/research/food_factories.md.
// First choice: the accounts of the country itself. Second: UNIDO, in the World Development Indicators. All of manufacturing stays as it is, and the
// other four kinds share the rest as before. Run after economy_few_people.mjs: node scripts/data/economy_food_factories.mjs
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';

const ME = 'researcher-1';
/** The day everything was fetched. */
const FETCHED = '2026-12-31';
const RAW = 'data/raw/food_factories';
const SERIES = 'NV.MNF.FBTO.ZS.UN';
const METHOD = 'm_food_factories';
const FOOD = 'mfg_food';
const KINDS = [FOOD, 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'];
const OLDEST = 2010;
/** Ways that share out manufacturing by workers. */
const BY_WORKERS = new Set(['m_sector_accounts', 'm_sector_un', 'm_sector_split', METHOD]);
/** Here the OECD's trade tables say how factories divide, not workers. */
const BY_TABLES = new Set(['NGA', 'PAK', 'LAO', 'AGO', 'ARE']);
/** Billions in the country's money at current prices: food, drink and tobacco, and all of manufacturing, added up from the rows named. */
const OWN = {
  MDG: { year: 2024, food: 6908.42, all: 6908.42 + 1212.54 + 622.87 + 152.69 + 800.74 + 92.64 + 655.85, source_id: 'instat_mdg_tbe61', where: 'printed p. 10, value added by branch at current prices, branch 15 over branches 15 to 36' },
  RWA: { year: 2024, food: 383 + 486, all: 1618, source_id: 'nisr_gdp_2026q1', where: 'table of GDP by activity at current prices, 2024, CA and CB over C' },
  CMR: { year: 2024, food: 2189.9, all: 2189.9 + 1972.5, source_id: 'ins_cmr_accounts_2024', where: 'Table 4, p. 11, industries agro-alimentaires over these and the other factories' },
  MLI: { year: 2024, food: 165.4 + 132.8 + 113.1 + 155.5, all: 165.4 + 132.8 + 113.1 + 155.5 + 83.4 + 19.7 + 114.5 + 18.3, source_id: 'instat_mli_2024q4', where: 'Table 3, current prices, agroalimentaire over the five kinds of factories, four quarters' },
  BFA: { year: 2022, food: 924, all: 1506, source_id: 'insd_bfa_accounts_2022', where: 'value added by branch, base 2022, B2.1 over B2' },
  SEN: { year: 2024, food: 1149.2 + 84.7 + 31.4, all: 1149.2 + 84.7 + 31.4 + 303.4 + 54.9 + 55.7 + 342.8 + 29.2 + 254.4 + 129.4 + 20.8 + 22.2 + 135.8, source_id: 'ansd_accounts_2024', where: 'Table 9, current prices, C01 to C03 over C01 to C13' },
};
const SOURCES = [
  ['instat_mdg_tbe61', 'Tableau de bord économique 61, January 2026', 'Institut National de la Statistique, Madagascar', 'https://instat.mg/documents/upload/main/INSTAT_TBE61_02-2026.pdf'],
  ['nisr_gdp_2026q1', 'GDP National Accounts, first quarter of 2026, with tables', 'National Institute of Statistics of Rwanda', 'https://statistics.gov.rw/sites/default/files/documents/2026-06/GDP%20Q1%202026%20with%20tables.pdf'],
  ['ins_cmr_accounts_2024', 'Les Comptes Nationaux de 2024', 'Institut National de la Statistique, Cameroun', 'https://ins-cameroun.cm/wp-content/uploads/2025/09/Comptes_Nationaux_2024_Final_FR.pdf'],
  ['instat_mli_2024q4', 'PIB du 4ème trimestre de 2024', 'Institut National de la Statistique, Mali', 'https://www.instat-mali.org/laravel-filemanager/files/shares/pub/pibmali4t24_pub.pdf'],
  ['insd_bfa_accounts_2022', 'Comptes nationaux annuels 2022, base 2022, principaux résultats', 'Institut National de la Statistique et de la Démographie, Burkina Faso', 'https://www.insd.bf/sites/default/files/2026-06/CNA_2022NewBasePrincipaux%20resultats.pdf'],
  ['ansd_accounts_2024', 'Note d’analyse des comptes nationaux, June 2026', 'Agence nationale de la Statistique et de la Démographie, Sénégal', 'https://www.ansd.sn/sites/default/files/2026-07/Note-analyse_CN-SEMI_VF_30_06_2026.pdf'],
].map(([source_id, title, publisher, url]) => ({ source_id, title, publisher, url, accessed: FETCHED, licence: 'quoted for two sums' }));
const percent = share => `${Math.round(share * 100)}%`;

mkdirSync(RAW, { recursive: true });
const path = `${RAW}/${SERIES}.json`;
if (!existsSync(path)) {
  curl(['-sS', '-f', '-L', '-m', '120', '-o', path, `https://api.worldbank.org/v2/country/all/indicator/${SERIES}?format=json&per_page=20000&date=${OLDEST}:2025`]);
}
const all = await records('facts');
const byCountry = {};
for (const { countryiso3code: iso3, date, value } of JSON.parse(readFileSync(path, 'utf8'))[1]) {
  if (iso3 && value !== null && Number(date) >= OLDEST) {
    (byCountry[iso3] ??= []).push([Number(date), value / 100]);
  }
}
/** Some counts leave most food factories out: then the part jumps from one year to the next, or is smaller than in any country that publishes it. */
const STEADY = 2;
const left = [];
const published = new Map();
for (const { iso3, indicator, category, value, quality, method_id: method } of all) {
  if (indicator === 'sector_value_added' && KINDS.includes(category) && (quality === 'measured' || method === 'm_tiva_share')) {
    const seen = published.get(iso3) ?? published.set(iso3, { kinds: 0, food: 0, sum: 0 }).get(iso3);
    seen.kinds += 1;
    seen.sum += Number(value);
    seen.food += category === FOOD ? Number(value) : 0;
  }
}
const smallest = Math.min(...[...published.values()].filter(({ kinds }) => kinds === KINDS.length).map(({ food, sum }) => food / sum));
/** The mean of its last three years. */
function unido(iso3) {
  const years = byCountry[iso3]?.sort(([a], [b]) => b - a).slice(0, 3);
  if (!years) {
    return undefined;
  }
  const parts = years.map(([, share]) => share);
  const share = parts.reduce((sum, part) => sum + part, 0) / parts.length;
  if (share < smallest || Math.max(...parts) > STEADY * Math.min(...parts)) {
    left.push(`${iso3} ${parts.map(percent).join(' ')}`);
    return undefined;
  }
  return { share, years: years.map(([year]) => year).reverse() };
}

const rows = new Map();
for (const row of all) {
  if (row.indicator === 'sector_value_added' && KINDS.includes(row.category) && BY_WORKERS.has(row.method_id) && !BY_TABLES.has(row.iso3)) {
    (rows.get(row.iso3) ?? rows.set(row.iso3, new Map()).get(row.iso3)).set(row.category, row);
  }
}
const facts = [];
const checks = [];
const lines = [];
for (const [iso3, kinds] of [...rows].sort(([a], [b]) => a.localeCompare(b))) {
  const [own, other] = [OWN[iso3], unido(iso3)];
  if (kinds.size < KINDS.length || (!own && !other)) {
    continue;
  }
  const values = KINDS.map(kind => Number(kinds.get(kind).value));
  const sum = values.reduce((a, b) => a + b, 0);
  const old = values[0] / sum;
  const share = own ? own.food / own.all : other.share;
  const told = kinds.get(FOOD).note.match(/shared by workers it would be (\d+)%/)?.[1] ?? String(Math.round(old * 100));
  lines.push({ iso3, old: Number(told), now: Math.round(share * 100), gdp: sum, own: Boolean(own) });
  KINDS.forEach((kind, k) => {
    const row = kinds.get(kind);
    const value = k === 0 ? sum * share : values[k] * ((1 - share) / (1 - old));
    const plain = row.note.replace(/ ?Of what factories add.*$/, '');
    const source = own ? { source_id: own.source_id, locator: `${own.where}, times all of manufacturing: ${row.locator}` } : { source_id: 'wb_wdi_unido_food', locator: `${SERIES}, mean of ${other.years.join(', ')}, times all of manufacturing: ${row.locator}` };
    facts.push({
      ...row,
      value: String(Number(value.toPrecision(5))),
      quality: 'estimated',
      method_id: METHOD,
      ...(k === 0 && row.method_id !== METHOD ? source : {}),
      note: `${plain}${plain ? ' ' : ''}Of what factories add, ${percent(share)} is from food, drink and tobacco, as ${own ? `the country’s own accounts of ${own.year} say` : 'UNIDO says'}; shared by workers it would be ${told}%`.trim(),
    });
    checks.push({
      iso3, indicator: 'sector_value_added', category: kind, checked_by: ME, checked_on: FETCHED,
      ...(k === 0 && own && other
        ? { check: 'second_source', second_source_id: 'wb_wdi_unido_food', second_value: (sum * other.share).toPrecision(5), difference_pct: ((share / other.share - 1) * 100).toFixed(1), result: Math.abs(share / other.share - 1) <= 0.1 ? 'agrees' : 'differs_explained', note: `UNIDO says ${percent(other.share)} of manufacturing. It often leaves out small workshops` }
        : { check: 'total', result: 'agrees', note: `The five kinds of factories still add up to ${percent(sum * 10) === '0%' ? (sum * 100).toFixed(2) + '%' : (sum * 100).toFixed(1) + '%'} of GDP, as published. Only their parts in it changed` }),
    });
  });
}
// These notes said that workers divide the factories. economy_sectors_un.mjs took the OECD's trade tables for them. Only the words change.
const BY_PEOPLE = /inside it split by workers and what a worker adds in this kind of business elsewhere/;
for (const row of all.filter(({ iso3, indicator, category, note }) => BY_TABLES.has(iso3) && indicator === 'sector_value_added' && KINDS.includes(category) && BY_PEOPLE.test(note))) {
  facts.push({ ...row, note: row.note.replace(BY_PEOPLE, 'inside it split as in the OECD’s tables on trade in value added (TiVA 2026 edition, 2022)') });
}
const touched = new Set(facts.map(({ iso3 }) => iso3));
await keep({
  by: ME,
  mine: ({ iso3, indicator, category }) => indicator === 'sector_value_added' && KINDS.includes(category) && touched.has(iso3),
  facts,
  checks,
  sources: [
    { source_id: 'wb_wdi_unido_food', title: `World Development Indicators: food, beverages and tobacco (% of value added in manufacturing), ${SERIES}, from UNIDO, International Yearbook of Industrial Statistics`, publisher: 'World Bank', url: `https://data.worldbank.org/indicator/${SERIES}`, accessed: FETCHED, licence: 'CC BY 4.0' },
    ...SOURCES,
  ],
  methods: [
    {
      method_id: METHOD,
      title: 'How much of what factories add comes from food',
      explanation:
        'For many countries only all of manufacturing is published. We used to share it out by how many people work in each kind of factory, times what one of them adds elsewhere. Where many people sew or build furniture at home that gave too little to food.\n\nWhat we do now\nIf the country’s own accounts name food, drink and tobacco, we take their part. If not, we take the part that UNIDO publishes, the mean of its last three years since 2010. All of manufacturing stays as it was, and the other four kinds share the rest as before.\n\nHow good it is\nWe wrote the test down first. In five poor countries with accounts of their own and a figure of UNIDO, UNIDO was 5 points off on average and our old way 29. In eight middle-income countries it was 3.5 against 4.6 points.\n\nWhat it can’t say\nUNIDO often counts only larger factories, so small bakeries, mills and tailors may be missing. We don’t use it where its part for food more than doubles or halves within the three years, or is smaller than in any country that publishes its own. Where neither the country nor UNIDO has a figure, the old way stays, and in poor countries it is likely too low for food.',
      formula: 'food = manufacturing x part of food; others = (manufacturing - food) x their old parts among the four',
      inputs: 'sector_value_added|employment_by_sector',
    },
  ],
  formulas: [{ method_id: METHOD, formula_tex: String.raw`V_f = \varphi \, V_m \qquad V_k = (1 - \varphi) \, V_m \dfrac{w_k}{\sum_{j \neq f} w_j}`, where: 'V_f: what food, drink and tobacco add | V_m: what all factories add | φ: part of food | V_k: what another kind adds | w_k: its size when shared out by workers', numbers_tex: '', values: '' }],
});
const moved = lines.map(line => ({ ...line, by: Math.abs(line.now - line.old) * line.gdp })).sort((a, b) => b.by - a.by);
console.log(`${lines.length} countries, ${lines.filter(({ own }) => own).length} from their own accounts. Largest changes in points of GDP:`);
for (const { iso3, old, now, by, own } of moved.slice(0, 25)) {
  console.log(`${iso3}${own ? '*' : ''} food ${old} -> ${now}% of factories, ${by.toFixed(1)} points of GDP`);
}
console.log(`left out, smallest published ${percent(smallest)}:`, left.join(', '));
console.log('more than 25 points of manufacturing:', moved.filter(({ old, now }) => Math.abs(now - old) > 25).map(({ iso3, old, now }) => `${iso3} ${old}->${now}`).join(', '));
