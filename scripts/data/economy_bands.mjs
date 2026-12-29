// Saving rate and share of spending by income band from the OECD Distributional National Accounts (household sector, by income quintile).
// Run: node scripts/data/economy_bands.mjs. The OECD publishes fifths of the population; each fifth is given to its two tenths (d1 and d2 from the poorest fifth, and so on).
// saving rate of a fifth = 1 - consumption expenditure / disposable income. Writes data/facts/economy_bands.csv and data/checks/economy_bands.csv.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { incomeShares, splitFifth } from './lib/split.mjs';

const SHARES = incomeShares();

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const get = (id, df, file) => {
  if (!existsSync(file)) {
    const t = execFileSync('curl', ['-s', '-f', '-m', '300', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,' + id + '@' + df + '/all?startPeriod=2012&dimensionAtObservation=AllDimensions'], { maxBuffer: 1 << 30 });
    writeFileSync(file, t);
  }
  const lines = readFileSync(file, 'utf8').split('\n');
  const h = (lines[0] ?? '').split(',');
  return lines.slice(1).map((l) => l.split(',')).filter((c) => c.length >= h.length).map((c) => Object.fromEntries(h.map((k, i) => [k, c[i]])));
};
const inc = get('DSD_EGDNA_INC_INC', 'DF_INC_INC', 'data/raw/economy/oecd_inc_inc.csv');
const con = get('DSD_EGDNA_CONS_INC', 'DF_CONS_INC', 'data/raw/economy/oecd_cons_inc.csv');
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
const income = new Map(); // iso|year -> QG -> disposable income
for (const r of inc) {
  if (r.TRANSACTION === 'B6G' && r.UNIT_MEASURE === 'XDC' && r.OBS_VALUE !== '' && r.INCOME_GROUP.startsWith('QG')) {
    const k = r.REF_AREA + '|' + r.TIME_PERIOD;
    if (!income.has(k)) {
      income.set(k, new Map());
    }
    income.get(k).set(r.INCOME_GROUP, Number(r.OBS_VALUE));
  }
}
const spend = new Map();
const n = new Map(); // how many of the twelve spending classes were read for one fifth
for (const r of con) {
  if (r.TRANSACTION === 'P31DC' && /^CP(0[1-9]|1[0-2])$/.test(r.EXPENDITURE) && r.UNIT_MEASURE === 'XDC' && r.OBS_VALUE !== '' && r.INCOME_GROUP.startsWith('QG')) {
    const k = r.REF_AREA + '|' + r.TIME_PERIOD;
    if (!spend.has(k)) {
      spend.set(k, new Map());
    }
    spend.get(k).set(r.INCOME_GROUP, (spend.get(k).get(r.INCOME_GROUP) ?? 0) + Number(r.OBS_VALUE));
    n.set(k + r.INCOME_GROUP, (n.get(k + r.INCOME_GROUP) ?? 0) + 1);
  }
}
const QS = ['QG1', 'QG2', 'QG3', 'QG4', 'QG5'];
const newest = new Map();
for (const [k, m] of income) {
  const [iso = '', y = ''] = k.split('|');
  const s = spend.get(k);
  if (keep.has(iso) && s && QS.every((g) => m.has(g) && s.has(g) && n.get(k + g) === 12) && (!newest.has(iso) || Number(y) > newest.get(iso))) {
    newest.set(iso, Number(y));
  }
}
const facts = [];
const checks = [];
const loc = 'OECD Distributional National Accounts: DF_INC_INC B6G (disposable income) and DF_CONS_INC P31DC (consumption), unit XDC, income group ';
for (const [iso, y] of [...newest].sort()) {
  const m = income.get(iso + '|' + y);
  const s = spend.get(iso + '|' + y);
  const totalS = QS.reduce((a, g) => a + (s.get(g) ?? 0), 0);
  let shareSum = 0;
  QS.forEach((g, i) => {
    const rate = 1 - (s.get(g) ?? 0) / (m.get(g) ?? NaN);
    // the fifth's spending goes to its two tenths in proportion to their income (task 385); the saving rate stays the fifth's
    const { parts } = splitFifth(SHARES, iso, i + 1, (s.get(g) ?? 0) / totalS);
    for (const [half, b] of ['d' + (2 * i + 1), 'd' + (2 * i + 2)].entries()) {
      const share = parts[half] ?? 0;
      shareSum += share;
      facts.push([iso, 'saving_rate_by_band', b, +rate.toFixed(4), 'share', y, 'oecd_dna', loc + g + '; 1 - consumption / disposable income', 'modelled', 'm_quintile_to_decile', 'The OECD gives fifths of the population: both tenths of a fifth get its rate. Negative means spending more than income, paid from savings or loans'].map(q).join(','));
      facts.push([iso, 'consumption_share_by_band', b, +share.toFixed(5), 'share', y, 'oecd_dna', loc + g + '; share of household consumption, divided over its two tenths by their income', 'modelled', 'm_quintile_to_decile', 'The fifth\'s share of all household consumption, divided over its two tenths in proportion to their income'].map(q).join(','));
    }
    checks.push([iso, 'saving_rate_by_band', 'd' + (2 * i + 1), 'range', '', '', '', rate > -1.5 && rate < 0.8 ? 'agrees' : 'differs_open', 'job-shock-research-2', today, 'Between -150% and 80% of income'].map(q).join(','));
    checks.push([iso, 'saving_rate_by_band', 'd' + (2 * i + 2), 'range', '', '', '', rate > -1.5 && rate < 0.8 ? 'agrees' : 'differs_open', 'job-shock-research-2', today, 'Between -150% and 80% of income'].map(q).join(','));
  });
  for (let b = 1; b <= 10; b++) {
    checks.push([iso, 'saving_rate_by_band', 'd' + b, 'second_source', '', '', '', 'no_second_source', 'job-shock-research-2', today, 'Only the OECD series was read'].map(q).join(','));
    checks.push([iso, 'consumption_share_by_band', 'd' + b, 'total', '', +shareSum.toFixed(4), ((shareSum - 1) * 100).toFixed(3), Math.abs(shareSum - 1) < 0.001 ? 'agrees' : 'differs_open', 'job-shock-research-2', today, 'The ten shares add up to 1'].map(q).join(','));
    checks.push([iso, 'consumption_share_by_band', 'd' + b, 'second_source', '', '', '', 'no_second_source', 'job-shock-research-2', today, 'Only the OECD series was read'].map(q).join(','));
  }
}
writeFileSync('data/facts/economy_bands.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_bands.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('countries', newest.size);
