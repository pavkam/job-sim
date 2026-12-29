// Fetches the abstract of every effect source from OpenAlex and Crossref (by DOI), and PDFs where the source is one. Writes DIR/<source_id>.txt
// Usage: node tests/evidence/effects_fetch.mjs DIR
import { writeFileSync, existsSync } from 'node:fs';
import { readCsv, getJson, pool } from './lib.mjs';
const dir = process.argv[2];
const src = readCsv('data/sources/effects.csv');
const abstractOf = w => {
  if (!w?.abstract_inverted_index) {
    return '';
  }
  const words = [];
  for (const [word, pos] of Object.entries(w.abstract_inverted_index)) {
    for (const p of pos) {
      words[p] = word;
    }
  }
  return words.join(' ');
};
const log = [];
await pool(src, 6, async s => {
  const f = dir + '/' + s.source_id + '.txt';
  if (existsSync(f)) {
    return;
  }
  const m = /^https?:\/\/doi\.org\/(.+)$/.exec(s.url);
  let text = '';
  let title = '';
  if (m) {
    const doi = decodeURIComponent(m[1]);
    const oa = await getJson('https://api.openalex.org/works/doi:' + encodeURIComponent(doi), 2);
    text = abstractOf(oa);
    title = oa?.title ?? '';
    if (!text) {
      const cr = await getJson('https://api.crossref.org/works/' + encodeURIComponent(doi), 2);
      text = (cr?.message?.abstract ?? '').replace(/<[^>]+>/g, ' ');
      title = title || (cr?.message?.title?.[0] ?? '');
    }
  }
  writeFileSync(f, title + '\n' + text + '\n');
  log.push(s.source_id + ' ' + text.length);
});
console.warn(log.sort().join('\n'));
