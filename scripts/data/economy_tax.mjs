// Taxes and social contributions of the whole state (general government) from the OECD Global Revenue Statistics, % of GDP.
// Run: node scripts/data/economy_tax.mjs. Newest year per country in which its income taxes are split. Writes tax_revenue and tax_by_type to data/facts/economy_tax.csv, checks to data/checks/economy_tax.csv.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { readTable } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const file = 'data/raw/economy/oecd_rs.csv';
if (!existsSync(file)) {
  const t = execFileSync('curl', ['-s', '-f', '-m', '300', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv', 'https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL/all?startPeriod=2020&dimensionAtObservation=AllDimensions'], { maxBuffer: 1 << 30 });
  writeFileSync(file, t);
}
const lines = readFileSync(file, 'utf8').split('\n');
const h = (lines[0] ?? '').split(',');
const ix = (n) => h.indexOf(n);
// Places without a GDP of their own can't be simulated, so their taxes over GDP aren't kept either.
const withGdp = new Set(readTable('data/facts/economy.csv').filter((f) => f.indicator === 'gdp').map((f) => f.iso3));
// Countries whose taxes are read in the IMF's coverage (countries_state_taxes.csv, so that taxes never exceed the state's income from the WEO)
// are left out of what this writes, but stay donors for the shares of the countries that remain.
const imfCoverage = new Set(existsSync('data/facts/countries_state_taxes.csv') ? readTable('data/facts/countries_state_taxes.csv').map((f) => f.iso3) : []);
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')).filter((iso) => withGdp.has(iso)));
const CODES = ['_T', 'T_1000', 'T_1100', 'T_1200', 'T_1300', 'T_2000', 'T_3000', 'T_4000', 'T_5000', 'T_5123', 'T_5124', 'T_6000'];
const by = new Map(); // iso|year -> code -> value (share of GDP)
const money = new Map(); // the same in national currency: Ecuador's income taxes are only published this way
for (const l of lines.slice(1)) {
  const c = l.split(',');
  if (c.length < h.length || c[ix('SECTOR')] !== 'S13' || c[ix('MEASURE')] !== 'TAX_REV' || c[ix('CTRY_SPECIFIC_REVENUE')] !== '_T' || c[ix('OBS_VALUE')] === '') {
    continue;
  }
  const unit = c[ix('UNIT_MEASURE')];
  if (unit !== 'PT_B1GQ' && unit !== 'XDC') {
    continue;
  }
  const code = c[ix('STANDARD_REVENUE')] ?? '';
  const iso = c[ix('REF_AREA')] ?? '';
  if (!CODES.includes(code) || !keep.has(iso)) {
    continue;
  }
  const k = iso + '|' + c[ix('TIME_PERIOD')];
  const into = unit === 'XDC' ? money : by;
  if (!into.has(k)) {
    into.set(k, new Map());
  }
  into.get(k).set(code, Number(c[ix('OBS_VALUE')]) / (unit === 'XDC' ? 1 : 100));
}
// Where only amounts are published for the parts of the income taxes, their share of GDP follows from that of the sum.
for (const [k, m] of by) {
  const x = money.get(k);
  if (m.get('T_1000') > 0 && !m.has('T_1100') && !m.has('T_1200') && x?.get('T_1000') > 0 && x.has('T_1100') && x.has('T_1200')) {
    m.set('T_1100', (m.get('T_1000') * x.get('T_1100')) / x.get('T_1000'));
    m.set('T_1200', (m.get('T_1000') * x.get('T_1200')) / x.get('T_1000'));
    m.set('amounts', 1);
  }
}
const isSplit = (m) => !(m.get('T_1000') > 0) || (m.has('T_1100') && m.has('T_1200'));
const newest = new Map(); // the newest year in which people's and companies' income taxes stand apart
const last = new Map(); // the newest year of all
for (const [k, m] of by) {
  const [iso = '', y = ''] = k.split('|');
  if (!(m.get('_T') > 0)) {
    continue;
  }
  if (!(last.get(iso) >= Number(y))) {
    last.set(iso, Number(y));
  }
  if (isSplit(m) && !(newest.get(iso) >= Number(y))) {
    newest.set(iso, Number(y));
  }
}
for (const [iso, y] of last) {
  if (!newest.has(iso)) {
    newest.set(iso, y);
  }
}
// What similar countries say about a part that a country doesn't publish: people's part of the income taxes, the duties' part of the taxes on goods.
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const ownYear = [...newest].map(([iso, y]) => [iso, by.get(iso + '|' + y)]);
const ofPeople = new Map(ownYear.filter(([, m]) => !m.has('amounts') && m.has('T_1100') && m.has('T_1200') && m.get('T_1100') + m.get('T_1200') > 0).map(([iso, m]) => [iso, m.get('T_1100') / (m.get('T_1100') + m.get('T_1200'))]));
const ofDuties = new Map(ownYear.filter(([, m]) => m.get('T_5000') > 0 && (m.has('T_5123') || m.has('T_5124'))).map(([iso, m]) => [iso, ((m.get('T_5123') ?? 0) + (m.get('T_5124') ?? 0)) / m.get('T_5000')]));
const typical = (iso, values) => {
  const r = donors(iso, values, meta);
  return { v: median(r.d.map((x) => x.v)), words: r.d.length + ' countries: ' + r.label };
};
const facts = [];
const checks = [];
const src = 'oecd_rs_global';
const loc = (c) => 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector S13 general government, % of GDP, revenue code ' + c;
const chk = (iso, ind, cat, check, sv, diff, res, note) => checks.push([iso, ind, cat, check, '', sv, diff, res, 'job-shock-research-2', today, note].map(q).join(','));
for (const [iso, y] of [...newest].sort()) {
  const m = by.get(iso + '|' + y);
  const g = (c) => m.get(c) ?? 0;
  const total = g('_T');
  let trade = g('T_5123') + g('T_5124');
  const guessed = new Map(); // kind -> where and why, for what the OECD leaves together
  if (g('T_5000') > 0 && !m.has('T_5123') && !m.has('T_5124')) {
    const p = typical(iso, ofDuties);
    trade = g('T_5000') * p.v;
    const words = 'T_5000, the duties being ' + (p.v * 100).toFixed(1) + '% of it, the median of ' + p.words;
    for (const kind of ['trade', 'consumption']) {
      guessed.set(kind, [words, 'The OECD publishes only the sum of customs duties and other taxes on goods for this country. We shared it as similar countries do']);
    }
  }
  const parts = {
    income: g('T_1100'),
    profit: g('T_1200'),
    social: g('T_2000'),
    consumption: Math.max(0, g('T_5000') - trade),
    property: g('T_4000'),
    trade,
    other: Math.max(0, g('T_3000') + g('T_6000') + g('T_1300')),
  };
  const together = isSplit(m) && !m.has('amounts') ? 0 : g('T_1000') - g('T_1100') - g('T_1200');
  if (together > 0) {
    const p = typical(iso, ofPeople);
    parts.income += together * p.v;
    parts.profit += together * (1 - p.v);
    parts.other = Math.max(0, g('T_3000') + g('T_6000'));
    const words = (m.has('amounts') ? 'T_1100 and T_1200 from the amounts in national currency, and T_1300' : 'T_1000') + ' (' + (together * 100).toFixed(2) + '% of GDP), people paying ' + (p.v * 100).toFixed(1) + '% of it, the median of ' + p.words;
    for (const kind of ['income', 'profit']) {
      guessed.set(kind, [words, m.has('amounts') ? 'The OECD leaves ' + ((together / g('T_1000')) * 100).toFixed(0) + '% of this country’s income taxes together. We shared that part between people and companies as similar countries do' : 'The OECD publishes only the sum of the income taxes of people and companies for this country. We shared it as similar countries do']);
    }
  }
  // some countries give only a total for taxes on income and profits (T_1000), or none: what is missing from the total goes to "other", where the unsplit taxes are
  const gap = total - Object.values(parts).reduce((p, c) => p + c, 0);
  const gapped = gap > 0.005;
  if (!gapped && gap > 1e-4 && !m.has('T_4000')) {
    parts.property += gap;
    guessed.set('property', ['total (_T) without the six other kinds', 'The OECD gives no figure for this kind of tax. This is what is left of the total']);
  }
  if (gapped) {
    parts.other += gap;
  }
  const older = last.get(iso) > y ? 'The figures for ' + last.get(iso) + ' don’t split the income taxes yet, so all taxes are those of ' + y : '';
  const row = (kind, words) => [words, kind === 'income' || kind === 'profit' ? older : ''].filter(Boolean).join('. ');
  const listed = { income: ['T_1100'], profit: ['T_1200'], social: ['T_2000'], property: ['T_4000'], consumption: ['T_5000'], trade: ['T_5123', 'T_5124'], other: ['T_3000', 'T_6000', 'T_1300'] };
  facts.push([iso, 'tax_revenue', '', +total.toPrecision(6), 'share_of_gdp', y, src, loc('_T (total taxes including social contributions)'), 'measured', '', ['All levels of government', older].filter(Boolean).join('. ')].map(q).join(','));
  chk(iso, 'tax_revenue', '', 'range', '', '', total > 0.02 && total < 0.7 ? 'agrees' : 'differs_open', 'Between 2% and 70% of GDP');
  chk(iso, 'tax_revenue', '', 'second_source', '', '', 'no_second_source', 'Only the OECD series was read');
  let sum = 0;
  for (const [cat, v] of Object.entries(parts)) {
    sum += +v.toPrecision(6);
    if (!guessed.has(cat) && cat !== 'other' && !listed[cat].some((c) => m.has(c))) {
      guessed.set(cat, [listed[cat].join(' + ') + ', which isn’t listed', 'The OECD lists none for this country. That can mean that there is none or that it wasn’t reported. We take 0, because the total adds up without it']);
    }
    const guess = guessed.get(cat);
    if (guess) {
      facts.push([iso, 'tax_by_type', cat, +v.toPrecision(6), 'share_of_gdp', y, src, loc(guess[0]), 'estimated', 'm_tax_unsplit', guess[1]].map(q).join(','));
      continue;
    }
    const words = cat === 'other' ? 'Payroll taxes, other taxes' + (together > 0 ? '' : ' and income taxes that the country does not split') + (gapped ? '. The parts published add up to less than the total: the missing ' + (gap * 100).toFixed(1) + '% of GDP is put here' : '') : '';
    facts.push([iso, 'tax_by_type', cat, +v.toPrecision(6), 'share_of_gdp', y, src, loc({ income: 'T_1100', profit: 'T_1200', social: 'T_2000', consumption: 'T_5000 minus T_5123 and T_5124', property: 'T_4000', trade: 'T_5123 + T_5124', other: 'T_3000 + T_6000 + T_1300' }[cat]), 'measured', cat === 'consumption' || cat === 'trade' || cat === 'other' ? 'm_tax_types' : '', row(cat, words)].map(q).join(','));
  }
  chk(iso, 'tax_by_type', 'income', 'total', +sum.toPrecision(6), (((sum - total) / total) * 100).toFixed(2), Math.abs(sum - total) < 0.005 ? 'agrees' : 'differs_open', 'The seven types add up to the total of taxes and social contributions');
  for (const cat of Object.keys(parts)) {
    if (cat !== 'income') {
      chk(iso, 'tax_by_type', cat, 'total', +sum.toPrecision(6), (((sum - total) / total) * 100).toFixed(2), Math.abs(sum - total) < 0.005 ? 'agrees' : 'differs_open', 'The seven types add up to the total of taxes and social contributions');
    }
    chk(iso, 'tax_by_type', cat, 'second_source', '', '', 'no_second_source', 'Only the OECD series was read');
  }
  chk(iso, 'tax_by_type', 'income', 'second_source', '', '', 'no_second_source', 'Only the OECD series was read');
}
const kept = (line) => !imfCoverage.has(line.slice(0, 3));
writeFileSync('data/facts/economy_tax.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.filter(kept).join('\n') + '\n');
writeFileSync('data/checks/economy_tax.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.filter(kept).join('\n') + '\n');
console.log('countries', newest.size);
