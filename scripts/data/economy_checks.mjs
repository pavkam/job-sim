// Second-source check of the core macro figures: IMF World Economic Outlook against the World Bank value of the same year.
// Run after economy.mjs: node scripts/data/economy_checks.mjs. Writes data/checks/economy.csv.
import { mkdirSync } from 'node:fs';
import { fetchOpen } from './lib/download.mjs';
import { readFileSync, save, writeFileSync } from './lib/tables.mjs';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
// our indicator -> IMF WEO code, factor to our unit, tolerance (% difference) for "agrees"
const MAP = {
    gdp: { imf: 'NGDPD', factor: 1, tol: 5 },
    population: { imf: 'LP', factor: 1, tol: 3 },
    gdp_ppp: { imf: 'PPPGDP', factor: 1, tol: 5 },
    gdp_growth: { imf: 'NGDP_RPCH', factor: 0.01, tol: -0.01 },
    inflation: { imf: 'PCPIPCH', factor: 0.01, tol: -0.01 },
    public_debt: { imf: 'GGXWDG_NGDP', factor: 0.01, tol: -0.05 },
};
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
const RANGES = { population: [1e3, 2e9], gdp: [1e7, 2e14], gdp_ppp: [1e7, 2e14], population_by_age: [0, 0.75], gdp_growth: [-0.6, 1], inflation: [-0.1, 20],
    household_consumption: [0.1, 1.3], investment: [0, 0.8], government_consumption: [0, 0.6], exports: [0, 4.5], imports: [0, 4.5], tax_revenue: [0, 0.7], government_spending: [0, 1.5], gini: [0.15, 0.7], income_share_by_band: [0, 0.6],
    bad_loans: [0, 0.6], health_spending: [0.002, 0.3] };
function rangeOf(ind, v, cat) {
    const r = RANGES[ind];
    if (!r) {
        throw new Error('no plausible range for ' + ind + ': add one to RANGES');
    }
    const ok = Number.isFinite(v) && v >= r[0] && v <= r[1];
    return { ok, note: 'Plausible range ' + r[0] + ' to ' + r[1] + (cat ? ' (' + cat + ')' : '') };
}
const q = (s) => /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
async function main() {
    mkdirSync('data/raw/economy', { recursive: true });
    const codes = [...new Set(Object.values(MAP).map(m => m.imf))].join('+');
    const url = 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.' + codes + '.A?startPeriod=2000&endPeriod=2025';
    let text = '';
    for (let a = 0; a < 4 && !text; a++) {
        const r = await fetchOpen(url, { headers: { 'User-Agent': UA, Accept: 'application/vnd.sdmx.data+csv;version=1.0.0' } });
        if (r.ok)
            {text = await r.text();}
        else
            {await new Promise(r => setTimeout(r, 2000));}
    }
    if (!text)
        {throw new Error('IMF download failed');}
    writeFileSync('data/raw/economy/imf_weo.csv', text);
    const rows = parseCsv(text);
    const h = rows[0] ?? [];
    const ix = (n) => h.indexOf(n);
    const imf = new Map();
    for (const r of rows.slice(1))
        {if (r[ix('OBS_VALUE')] !== '' && r.length > 6)
            {imf.set(r[ix('COUNTRY')] + '|' + r[ix('INDICATOR')] + '|' + r[ix('TIME_PERIOD')], { v: Number(r[ix('OBS_VALUE')]), scale: Number(r[ix('SCALE')] || 0) });}}
    const facts = readFileSync('data/facts/economy.csv', 'utf8').trim().split('\n').slice(1).map(l => parseCsv(l)[0] ?? []);
    const out = ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note'];
    const count = {};
    for (const [iso = '', ind = '', cat = '', val = '', , year = ''] of facts) {
        const rg = rangeOf(ind, Number(val), cat);
        out.push([iso, ind, cat, 'range', '', '', '', rg.ok ? 'agrees' : 'differs_open', 'researcher-2', today, rg.note].map(q).join(','));
        const m = MAP[ind];
        if (!m) {
            if (ind === 'health_spending') {
                continue; // its second source is in economy_cofog.mjs
            }
            out.push([iso, ind, cat, 'second_source', '', '', '', 'no_second_source', 'researcher-2', today, 'Only the World Bank series was read; no second publisher series was compared'].map(q).join(','));
            continue;
        }
        const s = imf.get(iso + '|' + m.imf + '|' + year);
        if (!s) {
            out.push([iso, ind, cat, 'second_source', 'imf_weo', '', '', 'no_second_source', 'researcher-2', today, 'IMF WEO has no value for this country and year'].map(q).join(','));
            count.none = (count.none ?? 0) + 1;
            continue;
        }
        const sv = s.v * m.factor;
        const v = Number(val);
        let diff, res;
        // difference_pct is always the gap relative to our value, in per cent; shares are judged by their gap in points instead.
        diff = v === 0 ? 0 : (sv - v) / Math.abs(v) * 100;
        res = (m.tol < 0 ? Math.abs(sv - v) <= -m.tol : Math.abs(diff) <= m.tol) ? 'agrees' : 'differs_open';
        count[res] = (count[res] ?? 0) + 1;
        out.push([iso, ind, cat, 'second_source', 'imf_weo', String(sv), diff.toFixed(2), res, 'researcher-2', today,
            m.tol < 0 ? 'gap of ' + (sv - v).toFixed(4) + ' in the share; agrees within ' + (-m.tol) : 'agrees within ' + m.tol + '%'].map(q).join(','));
    }
    const byIso = new Map();
    for (const [iso = '', ind = '', cat = '', val = ''] of facts) {
        if (!byIso.has(iso)) {byIso.set(iso, {});}
        byIso.get(iso)[ind + (cat ? ':' + cat : '')] = Number(val);
    }
    for (const [iso, d] of byIso) {
        if (d['population_by_age:0_14'] !== undefined && d['population_by_age:15_64'] !== undefined && d['population_by_age:65_plus'] !== undefined) {
            const s = d['population_by_age:0_14'] + d['population_by_age:15_64'] + d['population_by_age:65_plus'];
            out.push([iso, 'population_by_age', '15_64', 'total', '', String(+s.toFixed(4)), ((s - 1) * 100).toFixed(2), Math.abs(s - 1) < 0.01 ? 'agrees' : 'differs_open', 'researcher-2', today, 'The three age shares add up to 1'].map(q).join(','));
        }
        const parts = ['household_consumption', 'government_consumption', 'investment', 'exports', 'imports'];
        if (parts.every(p => d[p] !== undefined)) {
            const s = d.household_consumption + d.government_consumption + d.investment + d.exports - d.imports;
            out.push([iso, 'household_consumption', '', 'total', '', String(+s.toFixed(4)), ((s - 1) * 100).toFixed(2), Math.abs(s - 1) < 0.1 ? 'agrees' : Math.abs(s - 1) < 0.25 ? 'differs_explained' : 'differs_open', 'researcher-2', today,
                'Consumption + government + fixed investment + exports - imports should be near 1 of GDP; the gap is changes in stocks and a statistical discrepancy, which the World Bank does not list here'].map(q).join(','));
        }
    }
    mkdirSync('data/checks', { recursive: true });
    writeFileSync('data/checks/economy.csv', out.join('\n') + '\n');
    console.log(count);
}
await main();
await save();
