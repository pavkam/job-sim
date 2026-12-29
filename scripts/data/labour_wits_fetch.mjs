// Downloads goods exports of each country to each partner from the World Bank's WITS (UN Comtrade data) for one year, as a second source for exports_to.
// Writes data/raw/wits/<ISO3>.json (not in Git). Usage: node scripts/data/labour_wits_fetch.mjs [year]
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { readTable } from './lib/csv.mjs';

const year = process.argv[2] ?? '2022';
mkdirSync('data/raw/wits', { recursive: true });
const isos = [...new Set(readTable('data/facts/economy_sectors.csv').map((r) => r.iso3))].filter((i) => i !== 'WLD');
const exporters = [...new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3))].filter((i) => i !== 'WLD' && isos.includes(i));
let next = 0; let ok = 0; let miss = 0;
async function worker() {
  while (next < exporters.length) {
    const iso = exporters[next++]; const file = `data/raw/wits/${iso}_${year}.json`; if (existsSync(file)) { ok++; continue; }
    try {
      const r = await fetch(`https://wits.worldbank.org/API/V1/SDMX/V21/datasource/tradestats-trade/reporter/${iso}/year/${year}/partner/all/product/Total/indicator/XPRT-TRD-VL?format=JSON`, { headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0' }, signal: AbortSignal.timeout(120000) });
      const t = await r.text(); if (r.ok && t.startsWith('{')) { writeFileSync(file, t); ok++; } else { miss++; writeFileSync(file, '{}'); }
    } catch { miss++; }
  }
}
await Promise.all([worker(), worker(), worker()]);
console.warn('downloaded', ok, 'missing', miss, 'of', exporters.length);
