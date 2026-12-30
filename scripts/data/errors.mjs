// The errors that publishers state for numbers we use, as they state them: data/errors/published.csv.
// (1) Infant mortality of girls and boys: the 90% uncertainty bounds of UN IGME, from the WHO's data service. The value itself comes
//     from the World Bank, which republishes the same estimates. A bound is taken only where the two values are the same.
// (2) Homes lived in by their owner, United States: the margin of error in Table 4 of the Census Bureau's release.
//     UNICEF's data service gives the same bounds for all 118 (compared on 2026-12-30, not copied: its terms forbid that). The UN's report
//     of 2025 couldn't be opened by a program, so that they hold 90% is quoted from the one of 2020.
// A range of another edition than our number is left out: WHO revised its suicide rates in October 2026, the World Bank hasn't yet.
// Looked at and without any error for each number: ILOSTAT, the World Bank's Poverty and Inequality Platform.
// Usage: node scripts/data/errors.mjs
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';

const RAW = 'data/raw/errors/';
mkdirSync(RAW, { recursive: true });
mkdirSync('data/errors', { recursive: true });
const fetchTo = (url, file) => {
  execFileSync('curl', ['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  return RAW + file;
};
const facts = readdirSync('data/facts').filter(f => f.endsWith('.csv')).flatMap(f => readFileSync('data/facts/' + f, 'utf8').split('\n'));
/** Our value, year and source. */
const ours = (iso3, indicator) => {
  const row = parseLine(facts.find(line => line.startsWith(iso3 + ',' + indicator + ',,')) ?? '');
  return row.length > 1 && { value: Number(row[3]), year: row[5], source: row[6] };
};
const rows = [];

const REPORT = 'https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/un-igme-child-mortality-report-2020.pdf.pdf';
quoteFrom(pdfText(fetchTo(REPORT, 'igme2020.pdf')), 'UN IGME', '90 per cent uncertainty intervals are used by UN IGME instead of the more conventional 95 per cent intervals');
const isos = [...new Set(facts.filter(line => line.includes(',infant_mortality_girls,')).map(line => line.slice(0, 3)))].sort();
const READING = { infant_mortality_girls: 'SEX_FMLE', infant_mortality_boys: 'SEX_MLE' };
let other = 0;
for (const [indicator, sex] of Object.entries(READING)) {
  const url = 'https://ghoapi.azureedge.net/api/MDG_0000000001?$filter=Dim1%20eq%20%27' + sex + '%27';
  const who = JSON.parse(readFileSync(fetchTo(url, 'gho_' + sex + '.json'), 'utf8')).value;
  for (const iso of isos) {
    const own = ours(iso, indicator);
    const line = who.find(one => one.SpatialDim === iso && one.TimeDim === Number(own?.year));
    // The World Bank rounds to a tenth of a death per 1,000 births.
    if (!line || line.Low === null || Math.abs(line.NumericValue - own.value * 1000) > 0.0501) {
      other++;
      continue;
    }
    const bound = perThousand => Number((perThousand / 1000).toFixed(6));
    rows.push([iso, indicator, '', bound(line.Low), bound(line.High), 0.9, 'who_gho_imr', `MDG_0000000001, ${sex}, ${own.year}: Low and High, over 1,000. UN IGME's bounds, which hold 90% by its report of 2020 (un_igme_2020)`]);
  }
}

const hvs = pdfText(fetchTo('https://www.census.gov/housing/hvs/files/qtr425/Q425press.pdf', 'hvs2025q4.pdf'));
quoteFrom(hvs, 'The Census release', 'The homeownership rate of 65.7 percent');
quoteFrom(hvs, 'The Census release', 'This number, when added to and subtracted from the estimate, forms the 90 percent confidence interval.');
// In the last column of Table 4 the 21 rates stand first, from 2025 (65.7*) back to 2005, then their 21 margins.
const margin = Number(/65\.7\*(?:\s+\d\d\.\d){20}\s+(\d\.\d)/.exec(hvs)?.[1]);
const home = ours('USA', 'home_ownership_rate');
if (!(margin > 0) || home.value !== 0.657 || home.source !== 'census_hvs_2025q4') {
  throw new Error('Table 4 of the Census release reads differently');
}
rows.push(['USA', 'home_ownership_rate', '', Number((home.value - margin / 100).toFixed(4)), Number((home.value + margin / 100).toFixed(4)), 0.9, 'census_hvs_2025q4', `Table 4, fourth quarter 2025: margin of error ${margin} points, for a 90% interval`]);

const csv = (head, lines) => [head, ...lines.map(line => line.map(cell => quote(String(cell))).join(','))].join('\n') + '\n';
writeFileSync('data/errors/published.csv', csv('iso3,indicator,category,low,high,covers,source_id,locator', rows));
writeFileSync('data/sources/errors.csv', csv('source_id,title,publisher,url,accessed,licence', [
  ['un_igme_2020', 'Levels and trends in child mortality, report 2020, on the ranges of its estimates', 'UN Inter-agency Group for Child Mortality Estimation', REPORT, '2026-12-30', 'Quoted for one sentence'],
]));
console.log(rows.length + ' errors, ' + other + ' left out because the two editions differ');
