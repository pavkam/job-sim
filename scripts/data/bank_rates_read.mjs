// The rate of central banks that aim at prices and that neither the file of the BIS nor our other script has.
// Each is one sentence of the bank's own newest statement, looked up again in it word for word.
// Paraguay's bank refuses programs, and the page of Zambia's holds no text without a browser: both stay without.
// Run: node scripts/data/bank_rates_read.mjs (DRY=1 only checks the sentences)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { pdfText } from './lib/pdf.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/currency_aim/';
mkdirSync(RAW, { recursive: true });
const FOUND = [
  ['TZA', 0.0625, 'bot_report_2026_10', 'Bank of Tanzania', 'Monetary policy report, October 2026', 'https://www.bot.go.tz/Publications/Regular/Monetary%20policy%20report/en/2026101312511941.pdf', 'met on 7th October 2026 and decided to maintain Central Bank Rate (CBR) at 6.25 percent'],
  ['UGA', 0.12, 'bou_statement_2026_11', 'Bank of Uganda', 'Monetary policy statement for November 2026', 'https://bou.or.ug/uploads/MPS_November_2026_e6a59d9364.pdf', 'at its meeting held on 9 November 2026, maintained the Central Bank Rate (CBR) at 12 percent'],
  ['URY', 0.0625, 'bcu_statements', 'Banco Central del Uruguay', 'Committees: statements on monetary policy (in Spanish)', 'https://www.bcu.gub.uy/Acerca-de-BCU/Paginas/Comites.aspx', '23 de diciembre de 2026 El BCU incrementa la Tasa de Política Monetaria a 6,25%'],
];
const plain = text => text.replaceAll('\u200b', '').replace(/&nbsp;|&#160;/g, ' ').replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code))).replace(/\s+/g, ' ');
for (const [iso3, , source, , , url, sentence] of FOUND) {
  const path = RAW + source;
  if (!existsSync(path)) {
    curl(['-o', path, url]);
  }
  const isPdf = readFileSync(path).subarray(0, 4).toString() === '%PDF';
  const text = isPdf ? [await pdfText(path)].flat().join(' ') : readFileSync(path, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ');
  if (!plain(text).includes(sentence)) {
    throw new Error(`${iso3}: not on its page: ${sentence}`);
  }
}
console.log(FOUND.length, 'rates, each found in the words of its bank');
if (process.env.DRY !== '1') {
  const places = new Set(FOUND.map(([iso3]) => iso3));
  await keep({
    by: WHO,
    mine: row => row.indicator === 'policy_rate' && places.has(row.iso3),
    facts: FOUND.map(([iso3, value, source_id, , , , sentence]) => ({ iso3, indicator: 'policy_rate', category: '', value, unit: 'share', year: 2026, source_id, locator: `“${sentence}”`, quality: 'measured', method_id: '', note: '' })),
    checks: FOUND.map(([iso3]) => ({ iso3, indicator: 'policy_rate', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: WHO, checked_on: READ, note: 'Between -1% and 100% a year. The bank itself is the only source that we have read' })),
    sources: FOUND.map(([, , source_id, publisher, title, url]) => ({ source_id, title, publisher, url, accessed: READ, licence: 'quoted for a single finding, one sentence of an official text' })),
  });
}
