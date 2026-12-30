// Downloads physicians and nurses-and-midwives per 1,000 people, population, and primary and pre-primary teachers (numbers) from the World Bank (WDI) into data/raw/wb/ (not in Git).
// Licence of all series (SE.PRM.TCHR and SE.PRE.TCHR carry UNESCO data) per their own metadata (api.worldbank.org/v2/sources/2/series/<code>/metadata): CC BY-4.0.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fetchOpen } from './lib/download.mjs';

mkdirSync('data/raw/wb', { recursive: true });
for (const code of ['SH.MED.PHYS.ZS', 'SH.MED.NUMW.P3', 'SP.POP.TOTL', 'SE.PRM.TCHR', 'SE.PRE.TCHR']) {
  const r = await fetchOpen('https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&date=2010:2024', { headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0' }, signal: AbortSignal.timeout(120000) });
  const j = await r.json();
  writeFileSync('data/raw/wb/' + code + '.json', JSON.stringify(j[1]));
  console.warn(code, j[0].total, 'rows');
}
