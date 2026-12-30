// The text of a PDF for scripts that check quotes: pdftotext where it is installed, else PDFKit on a Mac. The two break lines and
// words differently, so quotes are compared without spaces and hyphens. The file is only parsed, never run.
import { execFileSync } from 'node:child_process';

const PDFKIT = `ObjC.import('PDFKit');
function run(argv) {
  const doc = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(argv[0]));
  return ObjC.unwrap(doc.string);
}`;

/** The same with the words of each row together, from left to right: a row is what stands at the same height of the page. */
const PDFKIT_ROWS = `ObjC.import('PDFKit');
function run(argv) {
  const doc = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(argv[0]));
  const out = [];
  for (let p = 0; p < Number(doc.pageCount); p++) {
    const page = doc.pageAtIndex(p);
    const text = ObjC.unwrap(page.string) || '';
    const words = [...text.matchAll(/\\S+/g)].map((m) => {
      const { origin, size } = page.selectionForRange($.NSMakeRange(m.index, m[0].length)).boundsForPage(page);
      return { word: m[0], x: origin.x, y: origin.y + size.height / 2, h: size.height };
    }).sort((a, b) => b.y - a.y);
    const rows = [];
    for (const w of words) {
      const row = rows.at(-1);
      if (row && Math.abs(row[0].y - w.y) < Math.min(row[0].h, w.h) / 3) {
        row.push(w);
      } else {
        rows.push([w]);
      }
    }
    out.push(rows.map((row) => row.sort((a, b) => a.x - b.x).map((w) => w.word).join(' ')).join('\\n'));
  }
  return out.join('\\n');
}`;

const installed = (command) => {
  try {
    execFileSync('which', [command], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
};

/** With `rows` the words of a table stay in their rows. */
export const pdfText = (path, rows = false) =>
  execFileSync(
    installed('pdftotext') ? 'pdftotext' : 'osascript',
    installed('pdftotext') ? [...(rows ? ['-layout'] : []), '-q', path, '-'] : ['-l', 'JavaScript', '-e', rows ? PDFKIT_ROWS : PDFKIT, path],
    { maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] },
  ).toString();

const bare = (text) =>
  text.replace(/ﬀ/g, 'ff').replace(/ﬁ/g, 'fi').replace(/ﬂ/g, 'fl').replace(/[\s\u00ad-]+/g, '');

/** Gives the quote back if the text has it, and stops the script if not. */
export const quoteFrom = (text, who, words) => {
  if (!bare(text).includes(bare(words))) {
    throw new Error(who + ' does not say: ' + words);
  }
  return words;
};
