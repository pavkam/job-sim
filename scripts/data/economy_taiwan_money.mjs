// Taiwan's money: the central bank's policy rate, inflation and which kind of money policy it has. Taiwan is not in the
// BIS policy rate table, the World Bank's prices or the IMF's table of money policies (it is no IMF member), so these come
// from its central bank (CBC), the IMF World Economic Outlook and its statistics office (DGBAS).
// Run: node scripts/data/economy_taiwan_money.mjs (RESUME=1 uses the saved pages). Writes data/facts, checks, sources and
// methods/economy_taiwan_money.csv. Pages are read as text, never run.
import { mkdirSync } from 'node:fs';
import { parseLine, toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/taiwan';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const PAGES = {
  'cbc_en_home.html': ['https://www.cbc.gov.tw/en/mp-2.html', []],
  'cbc_press_2026_12_17.html': ['https://www.cbc.gov.tw/tw/cp-971-197348-21d56-1.html', []],
  'weo_twn_cpi.csv': ['https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/TWN.PCPIPCH.A?startPeriod=2023&endPeriod=2026', ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']],
  'dgbas_cpi_2025_12.html': ['https://eng.stat.gov.tw/News_Content.aspx?n=2329&s=235729', []],
};
mkdirSync(RAW, { recursive: true });
for (const [name, [url, extra]] of Object.entries(PAGES)) {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '100', '-A', UA, ...extra, '-o', RAW + '/' + name, url]);
  }
}
const text = (name) => readFileSync(RAW + '/' + name, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const need = (m, what) => { if (!m) { throw new Error('not found: ' + what); } return m; };

// The discount rate, on the English key indicators and in the Chinese press release of the board meeting.
const [, rateDay, rateShown] = need(/Discount Rate (\d{4}-\d{2}-\d{2}) (\d+\.\d+)%/.exec(text('cbc_en_home.html')), 'discount rate on the key indicators');
const press = text('cbc_press_2026_12_17.html');
const [, before, after] = need(/本行重貼現率[^。]*?分別由年息(\d+(?:\.\d+)?)%[^。]*?調整為(\d+(?:\.\d+)?)%/.exec(press), 'discount rate in the press release');
const [, fromDay] = need(/自本年(\d+月\d+日)起實施/.exec(press), 'day the rate took effect');
need(/維持物價穩定與金融穩定/.exec(press), 'the goals of the bank in the press release');
// Inflation: the IMF's yearly average change of consumer prices, and DGBAS's December on December as a second look.
const weo = readFileSync(RAW + '/weo_twn_cpi.csv', 'utf8').split(/\r?\n/);
const wh = parseLine(weo[0]);
const cpi = Object.fromEntries(weo.slice(1).filter(Boolean).map(parseLine).map((r) => [r[wh.indexOf('TIME_PERIOD')], Number(r[wh.indexOf('OBS_VALUE')])]));
const [, dec] = need(/The CPI in December 2025 increased [\d.]+% from the preceding month, and increased ([\d.]+)% compared with the same month of 2024/.exec(text('dgbas_cpi_2025_12.html')), 'DGBAS December 2025');

const rate = Number(rateShown) / 100;
const inflation = cpi['2025'] / 100;
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const facts = [
  { iso3: 'TWN', indicator: 'policy_rate', category: '', value: rate, unit: 'share', year: rateDay.slice(0, 4), source_id: 'cbc_tw_rates', locator: 'Key indicators, "Discount Rate", ' + rateDay, quality: 'measured', method_id: '', note: 'The rate at which the central bank lends to banks against collateral, its policy rate.' },
  { iso3: 'TWN', indicator: 'inflation', category: '', value: +inflation.toFixed(6), unit: 'share', year: '2025', source_id: 'imf_weo', locator: 'WEO PCPIPCH: consumer prices, average of the year, change in %. Taiwan Province of China in IMF tables', quality: 'measured', method_id: '', note: 'The World Bank does not cover Taiwan.' },
  { iso3: 'TWN', indicator: 'monetary_regime', category: 'target|none|none', value: 1, unit: 'share', year: '2026', source_id: 'cbc_tw_press', locator: 'Press release of the board meeting, 17 December 2026, section on the policy rate', quality: 'estimated', method_id: 'm_monetary_regime_taiwan', note: 'The IMF table of money policies has no row for Taiwan.' },
];
const checks = [
  { iso3: 'TWN', indicator: 'policy_rate', category: '', check: 'second_source', second_source_id: 'cbc_tw_press', second_value: Number(after) / 100, difference_pct: +((rate / (Number(after) / 100) - 1) * 100).toFixed(2), result: Number(after) === Number(rateShown) ? 'agrees' : 'differs_open', ...CHK,
    note: 'The press release raises the discount rate from ' + before + '% to ' + after + '% from ' + fromDay + ' (18 December), the same as the key indicators.' },
  { iso3: 'TWN', indicator: 'policy_rate', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: rate > 0 && rate < 0.1 ? 'agrees' : 'differs_open', ...CHK, note: 'Between 0 and 10%.' },
  { iso3: 'TWN', indicator: 'inflation', category: '', check: 'second_source', second_source_id: 'dgbas_cpi_2025_12', second_value: Number(dec) / 100, difference_pct: +((inflation / (Number(dec) / 100) - 1) * 100).toFixed(1), result: Math.abs(inflation - Number(dec) / 100) <= 0.01 ? 'differs_explained' : 'differs_open', ...CHK,
    note: 'The statistics office has prices ' + dec + '% higher in December 2025 than a year before; the IMF\'s ' + (inflation * 100).toFixed(2) + '% is the average of the whole year over the year before, which also counts the higher months early in 2025.' },
  { iso3: 'TWN', indicator: 'monetary_regime', category: 'target|none|none', check: 'source_reread', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK,
    note: 'Read again in the press release: the board changed the policy rate itself, "to keep prices and the financial system stable". No other source sorts Taiwan into the IMF\'s kinds.' },
];
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/facts/economy_taiwan_money.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_taiwan_money.csv', toCsv(CH, checks));
writeFileSync('data/sources/economy_taiwan_money.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'cbc_tw_rates', title: 'Key indicators: discount rate', publisher: 'Central Bank of the Republic of China, Taiwan', url: 'https://www.cbc.gov.tw/en/mp-2.html', accessed: READ, licence: 'Open Government Data License, version 1.0 (Taiwan): free to use with attribution' },
  { source_id: 'cbc_tw_press', title: 'Press release of the board meeting of 17 December 2026 (in Chinese)', publisher: 'Central Bank of the Republic of China, Taiwan', url: 'https://www.cbc.gov.tw/tw/cp-971-197348-21d56-1.html', accessed: READ, licence: 'Open Government Data License, version 1.0 (Taiwan): free to use with attribution' },
  { source_id: 'dgbas_cpi_2025_12', title: 'The Price Indices for December 2025, press release', publisher: 'Directorate-General of Budget, Accounting and Statistics, Taiwan', url: 'https://eng.stat.gov.tw/News_Content.aspx?n=2329&s=235729', accessed: READ, licence: 'Open Government Data License, version 1.0 (Taiwan): free to use with attribution' },
]));
writeFileSync('data/methods/economy_taiwan_money.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_monetary_regime_taiwan', title: "Taiwan's kind of money policy", explanation: "The IMF sorts the money policy of its members into kinds, and Taiwan is not a member. Its central bank sets its own policy rate: in December 2026 it raised it by 0.125 points, and it says it does so to keep prices and the financial system stable and, within that, to help the economy grow. That is the kind the IMF calls a central bank that sets its own rate, so we give Taiwan that kind. It has no published inflation target.", formula: '', inputs: 'policy_rate' },
]));
console.log('policy rate', rate, 'from', rateDay, '| inflation 2025', inflation, '| DGBAS December', dec);
await save();
