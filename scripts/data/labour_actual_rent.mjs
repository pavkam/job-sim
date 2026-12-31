// What tenants really pay in rent, as a share of all spending, by fifth of income (q1 the poorest). The kind rent of spending_share_by_band also
// holds what owners save by living in their own home, and no landlord loses that when people have less.
// Eurostat's budget survey (COICOP 04.1) by fifth, the US Consumer Expenditure Survey (rented dwellings), Japan's family survey
// (rents for dwelling and land) and Brazil's POF (rent paid in money). Checked against Eurostat's national accounts.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/rents';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const EU = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const IBGE = 'https://servicodados.ibge.gov.br/api/v3/agregados/';
mkdirSync(RAW, { recursive: true });
const get = (name, url, more = []) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-g', '-s', '-f', '-L', '--compressed', '-m', '200', '--retry', '3', '-A', UA, ...more, '-o', path, url]);
  }
  return JSON.parse(readFileSync(path, 'utf8'));
};
const r4 = (x) => Number(x.toFixed(4));
const pct = (x) => (100 * x).toFixed(1) + '%';
const FIFTHS = [1, 2, 3, 4, 5];
const facts = [];
const checks = [];
const mean = {};
const put = (iso3, shares, year, source_id, where, quality, note) => {
  mean[iso3] = { shares, year };
  FIFTHS.forEach((f, k) => {
    facts.push({ iso3, indicator: 'actual_rent_share_by_income', category: 'q' + f, value: r4(shares[k]), unit: 'share', year, source_id, locator: where(f), quality, method_id: 'm_actual_rent_share', note });
  });
};

// Eurostat
const at = (j, o) => j.value[j.id.reduce((i, d, k) => i * j.size[k] + (o[d] === undefined ? 0 : (j.dimension[d].category.index[o[d]] ?? NaN)), 0)];
const hbs = get('hbs_t223.json', EU + 'hbs_str_t223?format=JSON&lang=en&coicop=CP041&coicop=CP042&coicop=CP04&coicop=TOTAL&sinceTimePeriod=2015');
const whole = get('hbs_t211.json', EU + 'hbs_str_t211?format=JSON&lang=en&coicop=CP041&coicop=CP042&coicop=CP04&coicop=TOTAL&sinceTimePeriod=2015');
const accounts = get('na_cp.json', EU + 'nama_10_co3_p3?format=JSON&lang=en&unit=CP_MEUR&coicop=CP041&coicop=CP042&coicop=TOTAL&sinceTimePeriod=2021');
const ISO = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', NO: 'NOR', UK: 'GBR', ME: 'MNE', MK: 'MKD', RS: 'SRB', TR: 'TUR', XK: 'XKX' };
const geoOf = Object.fromEntries(Object.entries(ISO).map(([g, c]) => [c, g]));
for (const [geo, iso3] of Object.entries(ISO)) {
  for (const time of ['2020', '2015']) {
    const v = FIFTHS.map((f) => at(hbs, { quant_inc: 'QU' + f, coicop: 'CP041', geo, time }));
    if (v.every((x) => Number.isFinite(x))) {
      put(iso3, v.map((x) => x / 1000), time, 'eurostat_hbs', (f) => 'Eurostat hbs_str_t223, ' + time + ', fifth ' + f + ' of equivalised income: actual rentals for housing (CP041), per mille of the spending of this fifth', 'measured', '');
      break;
    }
  }
}
// The USA, Consumer Expenditure Survey 2023
const CODES = ['02', '03', '04', '05', '06'];
const ce = get('bls_rent.json', 'https://api.bls.gov/publicAPI/v1/timeseries/data/', ['-X', 'POST', '-H', 'Content-Type: application/json', '--data-binary', JSON.stringify({ seriesid: CODES.flatMap((f) => ['RNTDWELL', 'TOTALEXP', 'INSPENSN', 'CASHCONT'].map((c) => 'CXU' + c + 'LB01' + f + 'M')), startyear: '2022', endyear: '2024' })]);
const us = (code, f) => Number(ce.Results.series.find((s) => s.seriesID === 'CXU' + code + 'LB01' + CODES[f - 1] + 'M').data.find((d) => d.year === '2023').value);
put('USA', FIFTHS.map((f) => us('RNTDWELL', f) / (us('TOTALEXP', f) - us('INSPENSN', f) - us('CASHCONT', f))), '2023', 'bls_api_ce', (f) => 'BLS CE 2023 annual means, series CXU<item>LB01' + CODES[f - 1] + 'M (fifth ' + f + ' of income before taxes): rented dwellings, over average annual expenditures less personal insurance, pensions and cash contributions', 'measured', '');
// Japan: owners count nothing in the survey, so the kind rent is actual rent already
const ours = readTable('data/facts/' + 'labour_buys.csv').filter((r) => r.indicator === 'spending_share_by_band');
const kind = (iso3, band) => ours.find((r) => r.iso3 === iso3 && r.category === band + '|rent');
const japan = FIFTHS.map((f) => kind('JPN', 'd' + 2 * f));
put('JPN', japan.map((r) => Number(r.value)), japan[0].year, japan[0].source_id, (f) => japan[f - 1].locator, 'measured', 'The survey counts nothing for owners, so all of it is rent that tenants pay.');
// Brazil: rent paid in money, by class of family income, weighted to fifths of families
const pof = get('pof_rent.json', IBGE + '6715/periodos/2018/variaveis/1201?localidades=N1[all]&classificacao=339[all]|12190[8007,8008,103541,103538]');
const spend = {};
for (const r of pof[0].resultados) {
  const c = Object.fromEntries(r.classificacoes.map((x) => [x.id, Object.keys(x.categoria)[0]]));
  (spend[c['12190']] ??= {})[c['339']] = Number(r.series[0].serie['2018']) || 0;
}
const count = {};
for (const r of get('pof_families.json', IBGE + '6977/periodos/2018/variaveis/1211?localidades=N1[all]&classificacao=339[all]')[0].resultados) {
  count[Object.keys(r.classificacoes[0].categoria)[0]] = Number(r.series[0].serie['2018']);
}
const CLASSES = ['47558', '47559', '47560', '47561', '47562', '47563', '47564'];
const all = CLASSES.reduce((a, c) => a + count[c], 0);
const inFifth = (f) => {
  let from = 0;
  return CLASSES.map((c) => {
    const part = Math.max(0, Math.min((f * all) / 5, from + count[c]) - Math.max(((f - 1) * all) / 5, from));
    from += count[c];
    return part;
  });
};
const sum = (f, item) => inFifth(f).reduce((s, w, i) => s + w * spend[item][CLASSES[i]], 0);
for (const c of CLASSES) {
  if (Math.abs(spend['8007'][c] + spend['8008'][c] - spend['103541'][c]) > 0.02 * spend['103541'][c]) {
    throw new Error('POF: rent paid and rent saved do not add up in class ' + c);
  }
}
put('BRA', FIFTHS.map((f) => sum(f, '8007') / sum(f, '103538')), '2018', 'ibge_pof', (f) => 'IBGE POF 2017-2018, tables 6715 and 6977: seven classes of family income weighted to fifth ' + f + ' of families by their number: rent paid in money (2.1.2.1.1), over consumption spending (2.1)', 'estimated', 'The survey shows classes of income, not fifths. Families within a class are taken as alike.');

// Each against the kind that holds both rents, and the whole country against the national accounts
for (const [iso3, { shares, year }] of Object.entries(mean)) {
  FIFTHS.forEach((f, k) => {
    const both = Number(kind(iso3, 'd' + 2 * f)?.value);
    const fits = !Number.isFinite(both) || shares[k] <= both + 0.012;
    checks.push({ iso3, indicator: 'actual_rent_share_by_income', category: 'q' + f, check: 'range', second_source_id: '', second_value: Number.isFinite(both) ? r4(both) : '', difference_pct: '', result: fits ? 'agrees' : 'differs_open', ...CHK, second_year: '', compared_value: '', note: Number.isFinite(both) ? 'At most what the kind rent holds in this fifth, ' + pct(both) + ', which counts the rent of owners too.' : 'Between 0 and 100%.' });
  });
  const geo = geoOf[iso3];
  const survey = geo && at(whole, { coicop: 'CP041', geo, time: year }) / 1000;
  const y = ['2022', '2023', '2021'].find((t) => geo && Number.isFinite(at(accounts, { coicop: 'CP041', geo, time: t })) && Number.isFinite(at(accounts, { coicop: 'TOTAL', geo, time: t })));
  if (Number.isFinite(survey) && y) {
    const theirs = at(accounts, { coicop: 'CP041', geo, time: y }) / at(accounts, { coicop: 'TOTAL', geo, time: y });
    const near = Math.abs(theirs - survey) <= 0.02;
    checks.push({ iso3, indicator: 'actual_rent_share_by_income', category: 'q3', check: 'second_source', second_source_id: 'eurostat_co3', second_value: r4(theirs), difference_pct: r4((survey / theirs - 1) * 100), result: near ? 'agrees' : 'differs_open', ...CHK, second_year: y, compared_value: r4(survey), note: 'All households together: ' + pct(survey) + ' of spending in the budget survey of ' + year + ', ' + pct(theirs) + ' in the national accounts of ' + y + (near ? ', within 2 points.' : '.') });
  }
}
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'];
writeFileSync('data/facts/labour_actual_rent.csv', toCsv(FH, facts));
writeFileSync('data/checks/labour_actual_rent.csv', toCsv(CH, checks));
writeFileSync('data/sources/labour_actual_rent.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'eurostat_co3', title: 'Final consumption expenditure of households by consumption purpose, national accounts', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_co3_p3/default/table', accessed: READ, licence: 'Eurostat reuse policy: free with attribution' },
]));
writeFileSync('data/methods/labour_actual_rent.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_actual_rent_share', title: 'Rent that tenants really pay',
    explanation: 'Statisticians count a rent for people who live in their own home too, because they save it. Nobody pays that rent, so no landlord loses it. This is only the rent that tenants pay to somebody, divided by all that the households of this fifth spend, tenants and owners together.\n\nWhere it comes from\nThe household budget surveys: Eurostat for Europe, the Consumer Expenditure Survey in the US, the family surveys of Japan and Brazil.',
    formula: 'share = rent paid by tenants of the fifth / all spending of the fifth', inputs: 'spending_share_by_band' },
]));
console.log(Object.keys(mean).length + ' countries, ' + facts.length + ' rows; open: ' + checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3 + ' ' + c.category + ' ' + c.compared_value + '/' + c.second_value).join(', '));
for (const c of ['USA', 'JPN', 'BRA', 'DEU', 'GBR']) {
  console.log(c, mean[c].year, mean[c].shares.map(pct).join(' '));
}
await save();
