// Where income comes from for each tenth of households (income_source_by_band) and each tenth's share of income tax (tax_share_by_band),
// from the OECD distributional national accounts (DF_INC_INC), unit national currency, 17 countries. The OECD gives fifths of households; each fifth's figures go to
// its two tenths (m_quintile_to_decile). Sources of income: wages (D1 received), self_employment (B3G mixed income), capital (B2G operating surplus, mostly the
// rent owners pay themselves, plus D4 property income received, or net where only net is given), benefits (D62 social benefits received, pensions included).
// The USA is given only B2A3G, own business and rent in one sum: it stands under capital, and self_employment stays empty. A 0 would say that nobody works for themselves.
// Tax: D5, current taxes on income and wealth paid. Newest year in which a country has all of these.
// Run: node scripts/data/economy_income.mjs. Writes data/facts/economy_income.csv and data/checks/economy_income.csv.
import { mkdirSync } from 'node:fs';
import { incomeShares, splitFifth } from './lib/split.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const SHARES = incomeShares();

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const FILE = 'data/raw/economy/dna_inc.csv';
if (!existsSync(FILE)) {
  writeFileSync(FILE, curl(['-s', '-m', '300', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_EGDNA_INC_INC@DF_INC_INC/all?startPeriod=2012&dimensionAtObservation=AllDimensions'], { maxBuffer: 1 << 30 }));
}
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
const lines = readFileSync(FILE, 'utf8').split('\n');
const h = (lines[0] ?? '').split(',');
const ix = (n) => h.indexOf(n);
const g = new Map(); // iso|year -> 'TRANSACTION/ENTRY/QGk' -> value
for (const l of lines.slice(1)) {
  const c = l.split(',');
  if (c.length < h.length || c[ix('UNIT_MEASURE')] !== 'XDC' || c[ix('OBS_VALUE')] === '' || !(c[ix('INCOME_GROUP')] ?? '').startsWith('QG')) {
    continue;
  }
  const k = c[ix('REF_AREA')] + '|' + c[ix('TIME_PERIOD')];
  (g.get(k) ?? g.set(k, new Map()).get(k)).set([c[ix('TRANSACTION')], c[ix('ACCOUNTING_ENTRY')], c[ix('INCOME_GROUP')]].join('/'), Number(c[ix('OBS_VALUE')]));
}
const facts = [];
const checks = [];
const chk = (iso, ind, cat, check, res, note, sv = '', diff = '') => checks.push([iso, ind, cat, check, '', sv, diff, res, 'researcher-2', today, note].map(q).join(','));
const QS = [1, 2, 3, 4, 5];
const seenInc = new Set();
const seenTax = new Set();
const loc = 'OECD Distributional National Accounts DF_INC_INC, national currency, income group ';
for (const k of [...g.keys()].sort().reverse()) {
  const [iso = '', y = ''] = k.split('|');
  if (!keep.has(iso)) {
    continue;
  }
  const m = g.get(k) ?? new Map();
  const v = (t, e, q5) => m.get(t + '/' + e + '/QG' + q5);
  if (!seenInc.has(iso) && QS.every((n) => v('D1', 'C', n) !== undefined && v('D62', 'C', n) !== undefined && (v('B3G', 'B', n) !== undefined || v('B2A3G', 'B', n) !== undefined))) {
    const rows = QS.map((n) => {
      const mixed = v('B3G', 'B', n);
      const surplus = v('B2G', 'B', n) ?? (mixed === undefined ? (v('B2A3G', 'B', n) ?? 0) : 0);
      const prop = v('D4', 'C', n) ?? v('D4', 'N', n) ?? 0;
      return { wages: v('D1', 'C', n) ?? 0, ...(mixed !== undefined && { self_employment: mixed }), capital: surplus + prop, benefits: v('D62', 'C', n) ?? 0 };
    });
    seenInc.add(iso);
    QS.forEach((n, i) => {
      const r = rows[i];
      const tot = Object.values(r ?? {}).reduce((p, c) => p + Math.max(0, c), 0);
      if (!(tot > 0) || !r) {
        return;
      }
      for (const [src, val] of Object.entries(r)) {
        for (const band of ['d' + (2 * n - 1), 'd' + 2 * n]) {
          facts.push([iso, 'income_source_by_band', band + '|' + src, +(Math.max(0, val) / tot).toPrecision(5), 'share', Number(y), 'oecd_dna', loc + 'QG' + n + '; ' + src, 'modelled', 'm_quintile_to_decile', 'Figure of the fifth of households this tenth belongs to. ' + (src === 'benefits' ? 'Benefits include pensions. ' : '') + (src === 'capital' ? 'Capital includes the rent owners are taken to pay themselves.' + (r.self_employment === undefined ? ' The source gives income from own work or business only in one sum with it, so both stand here.' : '') : '')].map(q).join(','));
          chk(iso, 'income_source_by_band', band + '|' + src, 'range', 'agrees', 'Between 0 and 100% of income');
          chk(iso, 'income_source_by_band', band + '|' + src, 'second_source', 'no_second_source', 'Only the OECD accounts were read');
        }
      }
    });
  }
  if (!seenTax.has(iso) && QS.every((n) => v('D5', 'D', n) !== undefined)) {
    const tot = QS.reduce((p, n) => p + (v('D5', 'D', n) ?? 0), 0);
    if (tot > 0) {
      seenTax.add(iso);
      QS.forEach((n) => {
        // the fifth's tax goes to its two tenths in proportion to their income: the same rate inside a fifth
        const { parts } = splitFifth(SHARES, iso, n, (v('D5', 'D', n) ?? 0) / tot);
        ['d' + (2 * n - 1), 'd' + 2 * n].forEach((band, half) => {
          facts.push([iso, 'tax_share_by_band', band, +(parts[half] ?? 0).toPrecision(5), 'share', Number(y), 'oecd_dna', loc + 'QG' + n + ', D5 current taxes on income and wealth paid', 'modelled', 'm_quintile_to_decile', 'Divided over the two tenths of the fifth in proportion to their income. Income and wealth taxes only: taxes on goods and social contributions are not included'].map(q).join(','));
          chk(iso, 'tax_share_by_band', band, 'range', 'agrees', 'Between 0 and 100% of the tax paid');
          chk(iso, 'tax_share_by_band', band, 'second_source', 'no_second_source', 'Only the OECD accounts were read');
        });
      });
    }
  }
}
writeFileSync('data/facts/economy_income.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_income.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('income countries', seenInc.size, 'tax countries', seenTax.size);
await save();
