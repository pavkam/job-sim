// The text of a PDF for scripts that check quotes: pdftotext where it is installed, else PDFKit on a Mac. The two break lines and
// words differently, so quotes are compared without spaces and hyphens. The file is only parsed, never run.
import { execFileSync } from 'node:child_process';

const PDFKIT = `ObjC.import('PDFKit');
function run(argv) {
  const doc = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(argv[0]));
  return ObjC.unwrap(doc.string);
}`;

const installed = (command) => {
  try {
    execFileSync('which', [command], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
};

export const pdfText = (path) =>
  execFileSync(
    installed('pdftotext') ? 'pdftotext' : 'osascript',
    installed('pdftotext') ? ['-q', path, '-'] : ['-l', 'JavaScript', '-e', PDFKIT, path],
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
