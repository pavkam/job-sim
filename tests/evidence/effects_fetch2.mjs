// Second route for abstracts that OpenAlex and Crossref lack: Europe PMC by DOI, then the Semantic Scholar API, then a PDF through pdftotext.
// Usage: node tests/evidence/effects_fetch2.mjs DIR
import { writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { readCsv, getJson } from './lib.mjs';
const dir = process.argv[2];
const src = readCsv('data/sources/effects.csv');
for (const s of src) {
  const f = dir + '/' + s.source_id + '.txt';
  if (readFileSync(f, 'utf8').trim().split('\n').slice(1).join('').length > 50) {
    continue;
  }
  let text = '';
  const m = /^https?:\/\/doi\.org\/(.+)$/.exec(s.url);
  if (m) {
    const doi = decodeURIComponent(m[1]);
    const e = await getJson(
      'https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:%22' +
        encodeURIComponent(doi) +
        '%22&resultType=core&format=json',
      2,
    );
    text = (e?.resultList?.result?.[0]?.abstractText ?? '').replace(/<[^>]+>/g, ' ');
    if (!text) {
      const ss = await getJson(
        'https://api.semanticscholar.org/graph/v1/paper/DOI:' +
          encodeURIComponent(doi) +
          '?fields=title,abstract',
        2,
      );
      text = ss?.abstract ?? '';
    }
  } else if (/\.pdf/.test(s.url)) {
    const pdf = dir + '/' + s.source_id + '.pdf';
    try {
      execFileSync('curl', [
        '-sL',
        '-m',
        '120',
        '-A',
        'Mozilla/5.0 (X11; Linux x86_64)',
        '-o',
        pdf,
        s.url,
      ]);
      text = execFileSync('pdftotext', ['-l', '3', pdf, '-'], { encoding: 'utf8' }).slice(0, 6000);
    } catch {
      text = '';
    }
  }
  if (text) {
    writeFileSync(f, readFileSync(f, 'utf8').split('\n')[0] + '\n' + text + '\n');
  }
  console.warn(s.source_id, text.length);
}
