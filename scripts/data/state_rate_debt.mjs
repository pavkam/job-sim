// What new debt adds to the interest rate a state pays, apart for states that owe in their own money and those that don't:
// state_rate_debt_own_money and state_rate_debt_other_money. From studies whose text is checked here.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/debt_rate';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const URLS = {
  degrauwe: ['dgji.pdf', 'https://eprints.lse.ac.uk/49648/1/__lse.ac.uk_storage_LIBRARY_Secondary_libfile_shared_repository_Content_De%20Grauwe,%20P_Self-fulfilling%20crises_De%20Grauwe_Self-fulfilling%20crises_2014.pdf'],
  ec: ['ip168.pdf', 'https://economy-finance.ec.europa.eu/system/files/2022-01/ip168_en_chapter_iv.pdf'],
  dallas: ['dallas2025.pdf', 'https://www.dallasfed.org/~/media/documents/research/papers/2025/wp2513r1.pdf'],
};
mkdirSync(RAW, { recursive: true });
const text = (id) => {
  const [name, url] = URLS[id];
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '--compressed', '-m', '300', '-A', UA, '-o', path, url]);
  }
  return pdfText(path).replace(/\s+/g, ' ');
};
const says = (t, who, words) => {
  if (!t.includes(words)) {
    throw new Error(who + ' does not say: ' + words);
  }
  return words;
};
const dg = text('degrauwe');
says(dg, 'De Grauwe and Ji', 'Table 1 Spread in Eurozone (2000Q1–2011Q3)');
says(dg, 'De Grauwe and Ji', 'Debt/GDP ratio 0.0744*** [0.0133]');
says(dg, 'De Grauwe and Ji', 'Debt/GDP ratio 0.0105 [0.0080]');
says(dg, 'De Grauwe and Ji', 'Debt/GDP ratio 0.0034 [0.0030] 0.1157*** [0.0248]');
says(dg, 'De Grauwe and Ji', 'Debt/GDP ratio 0.0018 [0.0139] 0.0245*** [0.0071]');
const own = says(dg, 'De Grauwe and Ji', 'countries that issue debt in their own currency');
const ec = says(text('ec'), 'Pamies and others', 'an additional one percent of GDP of debt increases the spread by around 3 basis points');
const us = says(text('dallas'), 'Plante and others', 'We find that a 1 percentage point increase in the debt-to-GDP ratio raises the 5-year-ahead, 5-year Treasury rate by about 3 basis points');
const effect = (o) => ({ cause: 'public_debt', outcome: 'government_bond_yield', form: 'points', unit: 'percentage points on the ten-year rate that the state pays, for each further percent of GDP that it owes', lag_months: 0, applies_to: 'WLD', confidence: 'low', ...o });
writeFileSync('data/effects/state_rate_debt.csv', toCsv(['effect_id', 'cause', 'outcome', 'form', 'default', 'low', 'high', 'unit', 'lag_months', 'applies_to', 'source_ids', 'locator', 'confidence', 'note'], [
  effect({ effect_id: 'state_rate_debt_own_money', default: 0.0105, low: 0, high: 0.03, source_ids: 'de_grauwe_ji_2013|plante_2025',
    locator: 'De Grauwe and Ji, table 2, stand-alone countries, column 1: 0.0105 with a standard error of 0.0080; table 4, after the crisis of 2008: 0.0245. Plante, Richter and Zubairy, abstract: "' + us + '"',
    note: 'For a state that owes in money its own central bank issues ("' + own + '"). It can always pay, so lenders ask for little more. The default can\'t be told from zero in the study, therefore the low value is 0. High: the USA, where 1% of GDP more debt raises the whole long rate by about 0.03 points; the study of rich countries looks only at the gap to a safe bond, so the two do not measure quite the same. The cost of this debt can show in rising prices instead of in the rate.' }),
  effect({ effect_id: 'state_rate_debt_other_money', default: 0.0744, low: 0.03, high: 0.1157, source_ids: 'de_grauwe_ji_2013|pamies_2021',
    locator: 'De Grauwe and Ji, table 1, countries of the euro area, column 1: 0.0744 with a standard error of 0.0133; table 3: 0.0034 before the crisis of 2008 and 0.1157 after it. Pamies, Carnot and Patarau, results: "' + ec + '"',
    note: 'For a state that owes in money it can\'t issue: a member of the euro area, or one that owes in dollars. Seven times as much as with its own money, in the same study with the same method. The years are 2000 to 2011, so the debt crisis of the euro weighs heavily in it. Low: euro area 2000 to 2019, with the years in which the European Central Bank stood behind the bonds. It fits members of the euro area best today. The same study finds up to twice as much where debt is already high. Before 2008 lenders asked for almost nothing more, so this can change suddenly. Not measured on poorer countries that owe in dollars: there it may be more.' }),
]));
const S = (source_id, title, publisher, id) => ({ source_id, title, publisher, url: URLS[id][1], accessed: READ, licence: 'quoted for findings; the authors and the publisher keep all rights' });
writeFileSync('data/sources/state_rate_debt.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  S('de_grauwe_ji_2013', 'Self-fulfilling crises in the Eurozone: an empirical test. P. De Grauwe and Y. Ji, Journal of International Money and Finance 34 (2013)', 'Elsevier; copy of the London School of Economics', 'degrauwe'),
  S('pamies_2021', 'Revisiting the link between government debt and sovereign interest rates in the euro area. S. Pamies, N. Carnot and A. Patarau, Quarterly Report on the Euro Area (2021)', 'European Commission', 'ec'),
  S('plante_2025', 'Revisiting the Interest Rate Effects of Federal Debt. M. D. Plante, A. W. Richter and S. Zubairy, working paper (2025)', 'Federal Reserve Bank of Dallas', 'dallas'),
]));
console.log('two effects written');
await save();
