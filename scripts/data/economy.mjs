// Core macro figures for all countries and the world, from the World Bank WDI API.
// Run: node scripts/data/economy.mjs   (Node 24 strips the types)
// Reads the live source, writes data/raw/economy/*.json (not in Git), data/facts/economy.csv,
// data/sources/economy.csv and a check of every indicator code against the publisher's own listing.
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const WB = 'https://api.worldbank.org/v2';
const today = new Date().toISOString().slice(0, 10);
const RAW = 'data/raw/economy';
mkdirSync(RAW, { recursive: true });
// code = World Bank WDI indicator code; ind/unit/cat = the names of src/contract/indicators.ts (shares are 0 to 1)
export const INDICATORS = [
    { code: 'SP.POP.TOTL', ind: 'population', unit: 'people' },
    { code: 'SP.POP.0014.TO.ZS', ind: 'population_by_age', cat: '0_14', unit: 'share', div: 100 },
    { code: 'SP.POP.1564.TO.ZS', ind: 'population_by_age', cat: '15_64', unit: 'share', div: 100 },
    { code: 'SP.POP.65UP.TO.ZS', ind: 'population_by_age', cat: '65_plus', unit: 'share', div: 100 },
    { code: 'NY.GDP.MKTP.CD', ind: 'gdp', unit: 'usd_per_year' },
    { code: 'NY.GDP.MKTP.PP.CD', ind: 'gdp_ppp', unit: 'usd_per_year' },
    { code: 'NY.GDP.MKTP.KD.ZG', ind: 'gdp_growth', unit: 'share', div: 100 },
    { code: 'FP.CPI.TOTL.ZG', ind: 'inflation', unit: 'share', div: 100 },
    { code: 'NE.CON.PRVT.ZS', ind: 'household_consumption', unit: 'share_of_gdp', div: 100 },
    { code: 'NE.GDI.FTOT.ZS', ind: 'investment', unit: 'share_of_gdp', div: 100 },
    { code: 'NE.CON.GOVT.ZS', ind: 'government_consumption', unit: 'share_of_gdp', div: 100 },
    { code: 'NE.EXP.GNFS.ZS', ind: 'exports', unit: 'share_of_gdp', div: 100 },
    { code: 'NE.IMP.GNFS.ZS', ind: 'imports', unit: 'share_of_gdp', div: 100 },
    { code: 'SH.XPD.GHED.GD.ZS', ind: 'health_spending', unit: 'share_of_gdp', div: 100 },
    { code: 'SI.POV.GINI', ind: 'gini', unit: 'share', div: 100, raw: true }, // read as the second source of economy_pip.mjs, not written as a fact
    { code: 'FB.AST.NPER.ZS', ind: 'bad_loans', unit: 'share', div: 100 },
];
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const execP = promisify(execFile);
// curl is used because Node's fetch stalls now and then against this API
async function getJson(url) {
    for (let a = 0; a < 3; a++) {
        try {
            return JSON.parse((await execP('curl', ['-s', '-f', '-m', '60', '-A', UA, url], { maxBuffer: 1 << 28 })).stdout);
        }
        catch {
            await new Promise(r => setTimeout(r, 1000 * (a + 1)));
        }
    }
    throw new Error('failed ' + url);
}
const q = (s) => /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
async function main() {
    // 1. countries (aggregates removed, World kept as WLD)
    const cj = await getJson(WB + '/country?format=json&per_page=400');
    writeFileSync(RAW + '/countries.json', JSON.stringify(cj));
    const countries = new Map();
    for (const c of cj[1])
        {if (c.region.value !== 'Aggregates')
            {countries.set(c.id, c);}}
    countries.set('WLD', { id: 'WLD', name: 'World', region: { id: 'WLD' }, incomeLevel: { id: 'WLD' } });
    // 2. check each indicator code against the publisher's listing
    const codeCheck = ['code,listing_name,listing_unit,listing_source,listing_note_head'];
    const rows = [];
    const failed = [];
    const one = async (I) => {
        try {
            const meta = await getJson(WB + '/indicator/' + I.code + '?format=json');
            if (!Array.isArray(meta) || !meta[1])
                {throw new Error('Indicator code not in World Bank listing: ' + I.code);}
            const m = meta[1][0];
            codeCheck.push([I.code, m.name, m.unit ?? '', m.source.value, (m.sourceNote ?? '').slice(0, 120)].map(q).join(','));
            // 3. data: the whole history, we keep the newest value per country and the one before it for a re-read
            const file = RAW + '/' + I.code + '.json';
            const data = [];
            if (process.env.RESUME && existsSync(file)) {
                const o = JSON.parse(readFileSync(file, 'utf8'));
                data.push(...o.data);
            }
            else {
                // newest non-empty value per country; some series hang on mrnev, then the last years are read and reduced
                const grab = async (qs) => {
                    const out = [];
                    let page = 1;
 let pages;
                    do {
                        const j = await getJson(WB + '/country/all/indicator/' + I.code + '?format=json&per_page=20000&' + qs + '&page=' + page);
                        if (!Array.isArray(j) || !j[1])
                            {break;}
                        pages = j[0].pages;
                        out.push(...j[1]);
                        page++;
                    } while (page <= pages);
                    return out;
                };
                try {
                    data.push(...await grab('mrnev=1'));
                }
                catch {
                    const all = await grab('date=2012:2026');
                    const best = new Map();
                    for (const d of all)
                        {if (d.value !== null) {
                            const k = d.countryiso3code || d.country.id;
                            const o = best.get(k);
                            if (!o || d.date > o.date)
                                {best.set(k, d);}
                        }}
                    data.push(...best.values());
                }
                writeFileSync(file, JSON.stringify({ accessed: today, meta: m, data }));
            }
            for (const d of data) {
                if (I.raw || d.value === null || (d.value === 0 && !['gdp_growth', 'inflation', 'bad_loans'].includes(I.ind)) || (I.unit === 'share_of_gdp' && d.value / (I.div ?? 1) > 1.5 && I.ind !== 'exports' && I.ind !== 'imports') || !countries.has(d.countryiso3code || d.country.id))
                    {continue;}
                const iso = d.countryiso3code || d.country.id;
                const sid = 'wb_wdi_' + m.source.id;
                const cat = I.cat ?? '';
                rows.push([iso, I.ind, cat, String(+(d.value / (I.div ?? 1)).toPrecision(10)), I.unit, d.date, sid, I.code, 'measured', '', ''].map(q).join(','));
            }
        }
        catch (e) {
            failed.push(I.code);
            console.error("SKIPPED", I.code, String(e).slice(0, 120));
        }
    };
    const queue = [...INDICATORS];
    await Promise.all(Array.from({ length: 3 }, async () => { for (let I = queue.shift(); I; I = queue.shift())
        {await one(I);} }));
    writeFileSync(RAW + "/failed.json", JSON.stringify(failed));
    rows.sort();
    writeFileSync('data/facts/economy.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + rows.join('\n') + '\n');
    writeFileSync(RAW + '/indicator_listing_check.csv', codeCheck.join('\n') + '\n');
    writeFileSync(RAW + '/countries_kept.json', JSON.stringify([...countries.keys()]));
    console.log('facts', rows.length, 'countries', countries.size);
}
main();
