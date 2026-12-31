// Which part of child care the state pays in Europe, for the countries where the OECD tells child care from preschool.
// See docs/research/child_care.md. Run: node scripts/data/child_care_europe.mjs, after child_care.mjs, whose table of the OECD it reads.
import { existsSync, readFileSync } from 'node:fs';
import { keep } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { readXlsx } from './lib/office.mjs';

const RAW = 'data/raw/child_care';
/** The day the files were fetched. */
const FETCHED = '2026-12-31';
const ME = 'researcher-1';
const YEAR = '2021';
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data';
const LICENCE = 'Eurostat reuse policy: free with attribution';
/** Spain has no spending of households in the prices index, and Greece hardly any of the state: gaps, not zeros. */
const COUNTRIES = {
  BEL: ['BE', 'Belgium'],
  DEU: ['DE', 'Germany'],
  DNK: ['DK', 'Denmark'],
  FIN: ['FI', 'Finland'],
  FRA: ['FR', 'France'],
  HUN: ['HU', 'Hungary'],
  ISL: ['IS', 'Iceland'],
  ITA: ['IT', 'Italy'],
  LTU: ['LT', 'Lithuania'],
  LVA: ['LV', 'Latvia'],
  NLD: ['NL', 'Netherlands'],
  SVK: ['SK', 'Slovak Republic'],
  SWE: ['SE', 'Sweden'],
};

function table(code, query) {
  const file = `${RAW}/${code}_${YEAR}.json`;
  if (!existsSync(file)) {
    curl(['-sS', '-f', '-L', '-m', '120', '-o', file, `${EUROSTAT}/${code}?${query}&time=${YEAR}`]);
  }
  const { id, size, dimension, value } = JSON.parse(readFileSync(file, 'utf8'));
  return where => {
    const at = id.reduce((place, name, k) => {
      const { index } = dimension[name].category;
      return place * size[k] + (name in where ? (index[where[name]] ?? NaN) : 0);
    }, 0);
    const found = value[at];
    if (!Number.isFinite(found)) {
      throw new Error(`${code} has nothing for ${Object.values(where).join(' ')}`);
    }
    return found;
  };
}
const weights = table('prc_hicp_inw', 'coicop=CP12401');
const spending = table('nama_10_co3_p3', 'unit=CP_MEUR&coicop=TOTAL&coicop=CP042');
const gdp = table('nama_10_gdp', 'unit=CP_MEUR&na_item=B1GQ');
const dayCare = table('spr_exp_ffa', 'spdep=KND_CHDC&spdepm=TOTAL&spscheme=TOTAL&unit=PC_GDP');
const oecd = readXlsx(`${RAW}/pf31.xlsx`, 'xl/worksheets/sheet1.xml');

const percent = (share, digits = 1) => `${(share * 100).toFixed(digits)}%`;
const facts = [];
const checks = [];
for (const [iso3, [geo, name]] of Object.entries(COUNTRIES)) {
  const row = oecd.find(cells => cells?.includes(name));
  const [early, care, preschool] = row.slice(row.indexOf(name) + 1).map(cell => Number(cell) / 100);
  if (!(care > 0) || Math.abs(early - care - preschool) > 0.00001) {
    throw new Error(`${name}: child care and preschool don't add up to the whole in the table of the OECD`);
  }
  // Weights are per 1,000 of what households spend, without the rent that owners would pay themselves.
  const spent = (spending({ coicop: 'TOTAL', geo }) - spending({ coicop: 'CP042', geo })) / gdp({ geo });
  const parents = (weights({ geo }) / 1000) * spent;
  const [value, high] = [care, early].map(state => state / (state + parents));
  const theirs = dayCare({ geo }) / 100;
  const other = theirs / (theirs + parents);
  const near = Math.abs(value / other - 1) <= 0.1;
  const own = { iso3, indicator: 'child_care_paid_by_state', category: '' };
  facts.push({
    ...own,
    value: value.toPrecision(3),
    unit: 'share',
    year: YEAR,
    source_id: 'oecd_family_pf31',
    locator: `Chart PF3.1.A, ${name}, Childcare: ${(care * 100).toFixed(4)}% of GDP. Households: weight of CP12401 in prc_hicp_inw (eurostat_hicp_weights), ${weights({ geo })} of 1,000, times consumption without imputed rents in nama_10_co3_p3, ${percent(spent)} of GDP`,
    quality: 'estimated',
    method_id: 'm_child_care_europe',
    note: `The state ${percent(care, 2)} of GDP, households ${percent(parents, 2)}. This is the low end: households’ part can hold fees for preschool, the state’s does not. With its money for preschool it would be ${percent(high, 0)}`,
  });
  checks.push({
    ...own,
    check: 'second_source',
    second_source_id: 'eurostat_child_day_care',
    second_value: other.toPrecision(3),
    second_year: YEAR,
    difference_pct: ((value / other - 1) * 100).toFixed(1),
    result: near ? 'agrees' : other > value ? 'differs_explained' : 'differs_open',
    checked_by: ME,
    checked_on: FETCHED,
    note: `The same with what the state spends on child day care by Eurostat, ${percent(theirs, 2)} of GDP. ${near ? 'It agrees within a tenth' : other > value ? 'That can hold preschool too, which the OECD keeps apart' : 'It is far less than the OECD has, and we did not find out why'}`,
  });
}
await keep({
  by: ME,
  mine: ({ iso3, indicator }) => indicator === 'child_care_paid_by_state' && iso3 in COUNTRIES,
  facts,
  checks,
  sources: [
    { source_id: 'eurostat_hicp_weights', title: 'Harmonised index of consumer prices, weights: child care services', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_inw/default/table', accessed: FETCHED, licence: LICENCE },
    { source_id: 'eurostat_child_day_care', title: 'What the state spends on families and children, by kind: child day care', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/spr_exp_ffa/default/table', accessed: FETCHED, licence: LICENCE },
  ],
  methods: [
    {
      method_id: 'm_child_care_europe',
      title: 'How much of child care the state pays in Europe',
      explanation:
        'Child care is paid by the state and by parents. The part of the state is what it pays, divided by what both pay.\n\nThe state\nThe OECD publishes what the state spends on child care, apart from preschool, as a part of GDP.\n\nParents\nTo measure prices, Eurostat needs to know what households spend their money on. Child care is one line of that. We take its part and multiply it by all that households spend.\n\nHow sure this is\nWhat parents pay can hold fees for kindergartens that the OECD counts as preschool. So the part of the state is rather too low here, most of all in Denmark. Each figure says what it would be with the money for preschool. The truth lies between the two.\n\nCountries where one of the two is missing have no figure.',
      formula: 'paid by state = public spending on child care, of GDP / (the same + weight of child care in prices x consumption without imputed rents / GDP)',
      inputs: 'child_care_paid_by_state',
    },
  ],
  formulas: [
    { method_id: 'm_child_care_europe', formula_tex: String.raw`p = \dfrac{g}{g + w \, c}`, where: 'p: part that the state pays | g: public spending on child care, of GDP | w: child care in what households spend | c: what households spend, of GDP, without the rent of owners', numbers_tex: '', values: '' },
  ],
});
for (const [k, { iso3, value, note }] of facts.entries()) {
  console.log(iso3, value, note, '| Eurostat', checks[k].second_value);
}
