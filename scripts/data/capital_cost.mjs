// What a year of capital costs a company, by country: what tax does to a new investment, the rate on profits in the law, and which part
// of companies is paid for with loans and bonds. All from the OECD. See docs/research/capital_cost.md.
// Run: node scripts/data/capital_cost.mjs. Writes data/{facts,checks,sources,methods}/economy_capital_cost.csv.
import { allCurrencyBalance } from './lib/company-balances.mjs';
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { readTable, save, writeTable } from './lib/tables.mjs';

const RAW = 'data/raw/capital_cost';
const OUT = 'economy_capital_cost.csv';
const today = new Date().toISOString().slice(0, 10);
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD'));
/** The return after tax for which the OECD works out its effective rates, in percent. */
const RETURN = 3;
/** A second calculation, by KPMG for the European Commission, 2024. The table isn't free to pass on, so only five figures are quoted. */
const KPMG = { DEU: 0.22742, FRA: 0.20714, ITA: 0.1236, ESP: 0.21117, NLD: 0.14347 };
mkdirSync(RAW, { recursive: true });
const oecd = (name, flow, from, key = 'all', agency = 'OECD.CTP.TPS') => {
  curl(['-sSL', '--fail', '-m', '300', '-o', RAW + '/' + name, 'https://sdmx.oecd.org/public/rest/data/' + agency + ',' + flow + '/' + key + '?startPeriod=' + from + '&dimensionAtObservation=AllDimensions&format=csvfilewithlabels']);
  return readTable(RAW + '/' + name).filter((r) => COUNTRIES.has(r.REF_AREA) && r.OBS_VALUE !== '');
};
const newest = (rows) => {
  const out = new Map();
  for (const r of rows) {
    if (!(out.get(r.REF_AREA)?.TIME_PERIOD >= r.TIME_PERIOD)) {
      out.set(r.REF_AREA, r);
    }
  }
  return out;
};
const facts = [];
const checks = [];
const share = (percent) => Number((Number(percent) / 100).toFixed(5));
const UNITS = { new_capital_tax: 'ratio', profit_tax_rate: 'share', company_capital_borrowed: 'share' };
const add = (iso3, indicator, value, year, source_id, locator, quality, note, check, more = {}) => {
  facts.push({ iso3, indicator, category: '', value, unit: UNITS[indicator], year, source_id, locator, quality, method_id: '', note });
  checks.push({ iso3, indicator, category: '', check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, note: check, ...more });
};

const effective = oecd('effective.csv', 'DSD_ETR@DF_ETR_BASELINE,2.1', '2024').filter((r) => r.ETR_SCENARIO === 'FIXED' && r.ETR_TAX_TYPE === 'COMPOSITE');
const effectiveIn = (iso3, year) => Number(effective.find((r) => r.REF_AREA === iso3 && r.MEASURE === 'EMTR' && r.TIME_PERIOD === year).OBS_VALUE) / 100;
const second = (iso3) => {
  const [theirs, ours] = [KPMG[iso3], effectiveIn(iso3, '2024')];
  const gap = (ours / theirs - 1) * 100;
  return {
    check: 'second_source',
    second_source_id: 'ec_effective_tax_quoted',
    second_value: theirs,
    second_year: '2024',
    compared_value: share(ours * 100),
    difference_pct: gap.toFixed(1),
    result: Math.abs(gap) > 25 ? 'differs_open' : 'differs_explained',
    note: 'Both for 2024. The other calculation takes an average mix of assets and of money borrowed that it doesn’t publish',
  };
};
const before = new Map(effective.filter((r) => r.MEASURE === 'PBAR').map((r) => [r.REF_AREA + r.TIME_PERIOD, Number(r.OBS_VALUE)]));
for (const [iso3, r] of newest(effective.filter((x) => x.MEASURE === 'EMTR'))) {
  const needed = before.get(iso3 + r.TIME_PERIOD);
  if (needed === undefined || Math.abs((needed / RETURN - 1) * 100 - Number(r.OBS_VALUE)) > 0.1) {
    throw new Error(iso3 + ': the effective rate is not the return before tax over ' + RETURN + '%');
  }
  add(iso3, 'new_capital_tax', share(r.OBS_VALUE), r.TIME_PERIOD, 'oecd_effective_tax', 'DSD_ETR@DF_ETR_BASELINE, ' + iso3 + ', EMTR, FIXED, COMPOSITE, ' + r.TIME_PERIOD, 'modelled', 'Worked out for a real return of 3% after tax, with some of the money borrowed. For other returns it is an approximation. Limits on taking off interest are not in it', 'The return before tax in the same table, ' + needed.toFixed(2) + '% for 3% after tax, gives the same rate', KPMG[iso3] === undefined ? {} : second(iso3));
}

const law = newest(oecd('law.csv', 'DSD_TAX_CIT@DF_CIT,2.0', '2025').filter((r) => r.MEASURE === 'CIT_C' && r.TARGETING === 'ST'));
for (const [iso3, r] of law) {
  add(iso3, 'profit_tax_rate', share(r.OBS_VALUE), r.TIME_PERIOD, 'oecd_profit_tax_law', 'DSD_TAX_CIT@DF_CIT, ' + iso3 + ', CIT_C, ST, ' + r.TIME_PERIOD, 'measured', 'The state with its regions and towns. Small businesses can pay less', 'Between 0 and 50%');
  if (Number(r.OBS_VALUE) < 0 || Number(r.OBS_VALUE) > 50) {
    throw new Error(iso3 + ': rate in the law of ' + r.OBS_VALUE);
  }
}
// Loans, bonds and shares of companies outside finance, at the value of the day. First the table that leaves out what they owe and own
// among themselves, by year. Where a country isn't in it, the table by quarter, and last the one that counts those too.
const NATIONAL = 'OECD.SDD.NAD';
const LAST = '2025-Q4';
const sheet = (name, flow, freq) =>
  oecd(name, 'DSD_NASEC20@' + flow + ',1.1', freq === 'A' ? '2023' : '2025-Q1', freq + '...W.S11.S1..L.LE.F3+F4+F5...........', NATIONAL).filter((r) => allCurrencyBalance(r) && r.MATURITY === (r.INSTR_ASSET === 'F5' ? '_Z' : 'T') && (freq === 'A' || r.TIME_PERIOD === LAST));
const TABLES = [
  ['DF_T710R_A', 'A', ''],
  ['DF_T710R_Q', 'Q', ''],
  ['DF_T720R_A', 'A', '. With what companies owe and own among themselves'],
  ['DF_T720R_Q', 'Q', '. With what companies owe and own among themselves'],
];
const dashboard = newest(oecd('dashboard.csv', 'DSD_FIN_DASH@DF_FIN_DASH_S11,1.0', '2023', 'all', NATIONAL).filter((r) => r.MEASURE === 'LES11_FD4'));
const ratio = new Map(readTable(RAW + '/dashboard.csv').filter((r) => r.MEASURE === 'LES11_FD4_F5LI').map((r) => [r.REF_AREA + r.TIME_PERIOD, Number(r.OBS_VALUE)]));
const byImf = new Map(readTable('data/facts/countries_company_debt.csv').filter((r) => r.indicator === 'company_debt' && r.quality === 'measured').map((r) => [r.iso3, r]));
const seen = new Set();
for (const [flow, freq, note] of TABLES) {
  const rows = sheet(flow + '.csv', flow, freq);
  for (const iso3 of new Set(rows.map((r) => r.REF_AREA))) {
    const at = (time, item) => rows.find((r) => r.REF_AREA === iso3 && r.TIME_PERIOD === time && r.INSTR_ASSET === item);
    const time = [...new Set(rows.filter((r) => r.REF_AREA === iso3).map((r) => r.TIME_PERIOD))].sort().reverse().find((t) => at(t, 'F3') && at(t, 'F4') && at(t, 'F5'));
    if (time === undefined || seen.has(iso3)) {
      continue;
    }
    seen.add(iso3);
    const [bonds, loans, shares] = ['F3', 'F4', 'F5'].map((item) => Number(at(time, item).OBS_VALUE));
    const value = (loans + bonds) / (loans + bonds + shares);
    const [d, imf] = [dashboard.get(iso3), byImf.get(iso3)];
    const equity = d && Number(d.OBS_VALUE) / 100 / ratio.get(iso3 + d.TIME_PERIOD);
    const other = imf && equity ? Number(imf.value) / (Number(imf.value) + equity) : undefined;
    const gap = other && (value / other - 1) * 100;
    add(iso3, 'company_capital_borrowed', Number(value.toPrecision(3)), time.slice(0, 4), 'oecd_company_sheets', 'DSD_NASEC20@' + flow + ', ' + iso3 + ', S11, liabilities F3, F4 and F5, ' + time, 'measured', 'Shares at the value of the day' + note, 'Between nothing and all. No second source for this country', other === undefined ? {} : {
      check: 'second_source',
      second_source_id: imf.source_id,
      second_value: other.toPrecision(3),
      second_year: imf.year,
      difference_pct: gap.toFixed(1),
      result: Math.abs(gap) <= 5 ? 'agrees' : Math.abs(gap) <= 25 ? 'differs_explained' : 'differs_open',
      note: 'Loans and bonds from the IMF, against shares from the OECD that count what companies own of each other',
    });
    facts.at(-1).method_id = 'm_capital_borrowed';
  }
}
writeTable('data/methods/' + OUT, ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_capital_borrowed', title: 'Which part of companies is paid for with loans', explanation: 'What companies outside finance owe in loans and bonds, over that and what their shares are worth. Shares count at the value of the day, also those that aren’t traded, so the part falls when share prices rise. Bills that companies haven’t paid each other yet aren’t in it.\n\nCoverage\nOECD table 710 nets out holdings between companies in this sector. For Brazil, Canada, Chile, Iceland, Japan, South Korea, New Zealand, Switzerland and the United States only table 720 was available. It includes these holdings. The two treatments can give very different shares for a country.', formula: '(loans + bonds) / (loans + bonds + shares)', inputs: 'company_capital_borrowed' },
]);
writeTable('data/facts/' + OUT, ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], checks);
const licence = 'OECD terms: free reuse with the source named';
writeTable('data/sources/' + OUT, ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'oecd_effective_tax', title: 'Corporate tax statistics: effective tax rates', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: today, licence },
  { source_id: 'oecd_profit_tax_law', title: 'Corporate tax statistics: corporate income tax rates in the law', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: today, licence },
  { source_id: 'oecd_company_sheets', title: 'Financial balance sheets: companies outside finance', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: today, licence },
  { source_id: 'gechert_2019', title: 'Gechert, Havranek, Irsova and Ehrenbergerova: Death to the Cobb-Douglas Production Function? (Working Paper 8/2019)', publisher: 'Czech National Bank', url: 'https://www.cnb.cz/export/sites/cnb/en/economic-research/.galleries/research_publications/cnb_wp/cnbwp_2019_08.pdf', accessed: '2026-12-30', licence: 'cited' },
  { source_id: 'knoblach_2020', title: 'Knoblach, Rößler and Zwerschke: The Elasticity of Substitution Between Capital and Labour in the US Economy (abstract)', publisher: 'Oxford Bulletin of Economics and Statistics', url: 'https://econpapers.repec.org/RePEc:bla:obuest:v:82:y:2020:i:1:p:62-82', accessed: '2026-12-30', licence: 'cited' },
  { source_id: 'havranek_2015', title: 'Havranek: Measuring Intertemporal Substitution (abstract)', publisher: 'Journal of the European Economic Association', url: 'https://econpapers.repec.org/RePEc:bla:jeurec:v:13:y:2015:i:6:p:1180-1204', accessed: '2026-12-30', licence: 'cited' },
  { source_id: 'ring_2024', title: 'Ring: Wealth Taxation and Household Saving, Evidence from Assessment Discontinuities in Norway (manuscript, 2024)', publisher: 'Review of Economic Studies', url: 'https://restud.com/wp-content/uploads/2024/10/MS31276Manuscript.pdf', accessed: '2026-12-30', licence: 'cited' },
  { source_id: 'ec_effective_tax_quoted', title: 'Data on taxation: effective tax rates (calculated by KPMG)', publisher: 'European Commission', url: 'https://taxation-customs.ec.europa.eu/taxation/economic-analysis/data-taxation-trends_en', accessed: today, licence: 'quoted for five single figures; the table is the work of KPMG' },
]);
// Two behaviour numbers that theory leaves open. What was read, and why these ranges: docs/research/owners_and_machines.md
writeTable('data/effects/' + OUT, ['effect_id', 'cause', 'outcome', 'form', 'default', 'low', 'high', 'unit', 'lag_months', 'applies_to', 'source_ids', 'locator', 'confidence', 'note'], [
  { effect_id: 'machines_replace_people', cause: 'pay_against_capital_cost', outcome: 'machines_per_person', form: 'elasticity', default: 0.5, low: 0.3, high: 0.9, unit: '% more machines for each person when people get 1% dearer against machines', lag_months: 0, applies_to: 'WLD', source_ids: 'gechert_2019|knoblach_2020', locator: 'Gechert, Havranek, Irsova and Ehrenbergerova, 3,186 estimates from 121 studies: average 0.9, without the bias of what gets published 0.5 (PDF p. 16), with the methods they think best 0.3, for whole countries 0.50 with a range of 0.18 to 0.81 (PDF p. 29). Knoblach, Rößler and Zwerschke, abstract: 0.45 to 0.87 in the long run in the United States', confidence: 'medium', note: 'A behaviour number that theory leaves open, one for all countries. It holds only for new places to work: those that stand keep their mix. That it lies below 1 is fairly sure in rich countries, where below 1 is not. Two results are above 1: 1.25 across countries and 1.11 for factories in India. Machines that can do new work are not in it' },
  { effect_id: 'spending_put_off', cause: 'return_on_savings', outcome: 'household_spending', form: 'elasticity', default: 0.35, low: 0.06, high: 0.8, unit: '% more spending next year against this one when saving pays 1 point more', lag_months: 0, applies_to: 'WLD', source_ids: 'havranek_2015|ring_2024', locator: 'Havranek, 2,735 estimates from 169 studies, abstract: 0.3 to 0.4 for people who own assets, zero in data on whole countries, more than 0.8 does not fit most of the evidence. Ring, wealth tax in Norway (PDF pp. 1 and 3): 0.06 to 0.12 fits, values above 0.5 do not', confidence: 'low', note: 'A behaviour number that theory leaves open, one for all countries. It holds for people who are not short of money. The default is the middle of what Havranek finds for owners of assets' },
]);
const count = (id) => facts.filter((x) => x.indicator === id).length;
console.log('new_capital_tax', count('new_capital_tax'), 'profit_tax_rate', count('profit_tax_rate'), 'company_capital_borrowed', count('company_capital_borrowed'));
await save();
