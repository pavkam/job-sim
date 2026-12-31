// The legal minimum wage over the pay of the middle employee where the law has many minimums and the ILO gives a high one: Indonesia sets
// one for each province, and the ILO has Jakarta's, the highest. Kenya sets them by kind of work and place, and the ILO has that of cities.
// Here the lowest one that the law knows is taken. See docs/research/hours_and_minimum.md. Run: node scripts/data/minimum_lowest.mjs
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { keep } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-1';
const RAW = 'data/raw/min_wage/';
const INDICATOR = 'minimum_wage_to_middle_pay';
const METHOD = 'm_minimum_lowest';
const TABLE = 'EAR_EMTM_SEX_NB_A';
mkdirSync(RAW, { recursive: true });
if (!existsSync(RAW + TABLE + '.csv.gz')) {
  curl(['-sS', '-L', '--fail', '--max-time', '300', '-o', RAW + TABLE + '.csv.gz', 'https://rplumber.ilo.org/data/indicator/?id=' + TABLE + '&lang=en&type=code&format=.csv.gz&channel=ilostat&timefrom=2014']);
}
const [head, ...lines] = gunzipSync(readFileSync(RAW + TABLE + '.csv.gz')).toString('utf8').split('\n').filter(Boolean).map(parseLine);
const rows = lines.map(cells => Object.fromEntries(cells.map((cell, i) => [head[i], cell])));

/** The lowest minimum for a month, read by hand on the pages below, in the newest year with a survey of pay. */
const LOWEST = [
  {
    iso3: 'IDN', year: 2024, amount: 2036947, source_id: 'idn_central_java_minimum', locator: 'Decree 561/54 of 2023 of the governor of Central Java',
    note: 'The lowest of the provinces. Jakarta has the highest, two and a half times as much',
    second: { source: 'idn_minimum_list', amount: 2036947, note: 'A newspaper with the list of the provinces has the same amount, and no province below it. Four had not decided yet' },
  },
  {
    iso3: 'KEN', year: 2019, amount: 6736, source_id: 'ken_survey_minimum', locator: 'Table 3.12, unskilled employees on farms, 2019',
    note: 'The lowest that the law knows, that of farms. Outside farming it began at 7,241 shillings. Above 1: more than half of all employees earned less than the minimum, so it did not hold for them',
    second: { source: 'ken_minimum_news', amount: 6736, note: 'A newspaper names the same amount as the lowest in the country, unchanged since 2018' },
  },
];
const found = LOWEST.map(low => {
  const pay = rows.find(row => row.ref_area === low.iso3 && row.sex === 'SEX_T' && Number(row.time) === low.year);
  if (pay === undefined) {
    throw new Error(low.iso3 + ' has no pay of the middle employee in ' + low.year);
  }
  const ratio = amount => Number((amount / Number(pay.obs_value)).toFixed(3));
  const cell = { iso3: low.iso3, indicator: INDICATOR, category: '' };
  return {
    fact: { ...cell, value: ratio(low.amount), unit: 'ratio', year: low.year, source_id: low.source_id, locator: low.locator + ': ' + low.amount + ' / ' + TABLE + ' (' + pay.source + ') ' + pay.obs_value + ' of the ILO, ' + low.year + ', local money', quality: 'estimated', method_id: METHOD, note: low.note },
    check: { ...cell, check: 'second_source', second_source_id: low.second.source, second_value: ratio(low.second.amount), difference_pct: '0.0', result: 'agrees', checked_by: WHO, checked_on: READ, note: low.second.note },
  };
});
const quoted = 'quoted for single figures from a law or an official report';
await keep({
  by: WHO,
  mine: row => row.indicator === INDICATOR && LOWEST.some(low => low.iso3 === row.iso3),
  facts: found.map(one => one.fact),
  checks: found.map(one => one.check),
  sources: [
    { source_id: 'idn_central_java_minimum', title: 'The minimum wage of Central Java for 2024 rises by 4.02 percent, in Indonesian', publisher: 'Province of Central Java, Indonesia', url: 'https://jatengprov.go.id/publik/ump-jawa-tengah-2024-naik-402-persen', accessed: READ, licence: quoted },
    { source_id: 'idn_minimum_list', title: 'Four provinces have not set their minimum wage for 2024 yet, with a list of the others, in Indonesian', publisher: 'Liputan6, Indonesia', url: 'https://www.liputan6.com/bisnis/read/5462261/ump-2024-di-4-provinsi-masih-belum-ditetapkan-ini-daftarnya', accessed: READ, licence: quoted },
    { source_id: 'ken_survey_minimum', title: 'Economic Survey 2023: employment, earnings and consumer price indices', publisher: 'Kenya National Bureau of Statistics', url: 'https://www.knbs.or.ke/reports/2023-economic-survey/', accessed: READ, licence: quoted },
    { source_id: 'ken_minimum_news', title: 'Kenya’s lowest paying jobs, by the Economic Survey', publisher: 'Citizen Digital, Kenya', url: 'https://www.citizen.digital/article/kenyas-lowest-paying-jobs-economic-survey-n297909', accessed: READ, licence: quoted },
  ],
  methods: [
    {
      method_id: METHOD, title: 'The lowest minimum wage against the pay in the middle',
      explanation: 'Some countries have many minimum wages, by province or by kind of work, and the table of the ILO holds a high one. So we take the lowest one that the law knows, for a month, and divide it by the pay for a month of the employee in the middle, from the ILO’s table for the same year.\n\nWhat to keep in mind\nMany employees live where the minimum is higher, or do work with a higher one. For them the law asks more than this number says.',
      formula: 'ratio = lowest legal minimum wage for a month / pay for a month of the middle employee', inputs: INDICATOR,
    },
  ],
  formulas: [{ method_id: METHOD, formula_tex: String.raw`r = \frac{M}{P}`, where: 'r: minimum wage over middle pay [minimum_wage_to_middle_pay] | M: lowest legal minimum wage for a month | P: pay for a month of the employee in the middle', numbers_tex: '', values: '' }],
});
console.log(found.map(one => one.fact.iso3 + ' ' + one.fact.value).join(', '));
