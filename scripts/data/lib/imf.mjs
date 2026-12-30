// The IMF's CSV carries long quoted descriptions on every row, more than a gigabyte for the large surveys. This keeps only
// the columns needed and writes them as a plain CSV, reading the download as a stream.
import { createReadStream, writeFileSync } from 'node:fs';

export async function slim(file, out, cols) {
  let head = null;
  let row = [];
  let field = '';
  let quoted = false;
  const lines = [];
  const emit = () => {
    if (!head) {
      head = row;
    } else if (row.length > 5) {
      lines.push(cols.map((c) => row[head.indexOf(c)] ?? '').join(','));
    }
    row = [];
  };
  for await (const chunk of createReadStream(file, { encoding: 'utf8', highWaterMark: 1 << 20 })) {
    for (const ch of chunk) {
      if (ch === '"') {
        quoted = !quoted; // a doubled quote inside a field switches twice
      } else if (quoted) {
        if (field.length < 80) {
          field += ch;
        }
      } else if (ch === ',') {
        row.push(field.length > 60 ? '' : field);
        field = '';
      } else if (ch === '\n') {
        row.push(field);
        field = '';
        emit();
      } else if (ch !== '\r') {
        field += ch;
      }
    }
  }
  if (!head || cols.some((c) => !head.includes(c))) {
    throw new Error(file + ': columns missing, found ' + (head ?? []).join(' ').slice(0, 300));
  }
  writeFileSync(out, cols.join(',') + '\n' + lines.join('\n') + '\n');
}
