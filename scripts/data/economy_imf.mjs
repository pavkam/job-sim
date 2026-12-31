// Government debt and balance from the IMF World Economic Outlook (general government, all levels).
// Run: node scripts/data/economy_imf.mjs. Writes data/facts/economy_imf.csv and rows with no second source into data/checks/economy_imf.csv.
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { readFileSync, save, writeFileSync } from './lib/tables.mjs';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const MAP = [
    { code: 'GGXWDG_NGDP', ind: 'public_debt', what: 'General government gross debt, % of GDP' },
    { code: 'GGX_NGDP', ind: 'government_spending', what: 'General government total expenditure, % of GDP' },
    { code: 'GGXCNL_NGDP', ind: 'government_balance', what: 'General government net lending/borrowing, % of GDP' },
];
function parseCsv(t) {
    const out = [];
    let row = [], f = '', inq = false;
    for (let i = 0; i < t.length; i++) {
        const c = t[i];
        if (inq) {
            if (c === '"') {
                if (t[i + 1] === '"') {
                    f += '"';
                    i++;
                }
                else
                    {inq = false;}
            }
            else
                {f += c;}
        }
        else if (c === '"')
            {inq = true;}
        else if (c === ',') {
            row.push(f);
            f = '';
        }
        else if (c === '\n') {
            row.push(f);
            out.push(row);
            row = [];
            f = '';
        }
        else if (c !== '\r')
            {f += c;}
    }
    if (f || row.length) {
        row.push(f);
        out.push(row);
    }
    return out;
}
const q = (s) => /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
mkdirSync('data/raw/economy', { recursive: true });
const url = 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.' + MAP.map(m => m.code).join('+') + '.A?startPeriod=2015&endPeriod=2026';
let text = '';
for (let a = 0; a < 5 && !text; a++) {
    try {
        text = curl(['-s', '-f', '-m', '120', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', url], { maxBuffer: 1 << 28 }).toString();
    }
    catch { /* retry */ }
}
if (!text)
    {throw new Error('IMF download failed');}
writeFileSync('data/raw/economy/imf_weo_fiscal.csv', text);
const rows = parseCsv(text);
const h = rows[0] ?? [];
const ix = (n) => h.indexOf(n);
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
const best = new Map();
for (const r of rows.slice(1)) {
    const iso = r[ix('COUNTRY')] ?? '';
    const code = r[ix('INDICATOR')] ?? '';
    const v = r[ix('OBS_VALUE')] ?? '';
    if (!keep.has(iso) || v === '' || r.length < 10)
        {continue;}
    const y = Number(r[ix('TIME_PERIOD')]);
    const actual = Number(r[ix('LATEST_ACTUAL_ANNUAL_DATA')] || 0);
    if (y > 2025)
        {continue;} // later years are projections
    const k = iso + '|' + code;
    const o = best.get(k);
    if (!o || y > o.y)
        {best.set(k, { y, v: Number(v), actual });}
}
const facts = [];
const checks = [];
for (const [k, o] of [...best].sort()) {
    const [iso = '', code = ''] = k.split('|');
    const m = MAP.find(x => x.code === code);
    const est = o.actual && o.y > o.actual;
    facts.push([iso, m.ind, '', String(+(o.v / 100).toPrecision(8)), 'share_of_gdp', String(o.y), 'imf_weo', 'WEO ' + code + ': ' + m.what, est ? 'modelled' : 'measured', '', est ? 'IMF staff estimate: after the latest year the country reported' : ''].map(q).join(','));
    checks.push([iso, m.ind, '', 'source_reread', 'imf_weo', '', '', 'no_second_source', 'researcher-2', today, 'Only the IMF series was read; World Bank central government debt covers few countries'].map(q).join(','));
}
writeFileSync('data/facts/economy_imf.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_imf.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('imf facts', facts.length);
await save();
