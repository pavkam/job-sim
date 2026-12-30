/** Rows of a CSV file as records by column name. Quoted fields may hold commas, quotes and line ends. */
export function parseCsv(text: string): Record<string, string>[] {
  const records: Record<string, string>[] = [];
  let head: string[] | undefined;
  let row: string[] = [];
  /** The row above. A cell that says the same shares its text, which saves most of the memory in a long table. */
  let above: string[] = [];
  const endField = (): void => {
    const same = above[row.length];
    row.push(field === same ? same : field);
    field = '';
  };
  let field = '';
  /** Where the part of the field begins that isn't in `field` yet. Whole stretches are cut out, since there are millions. */
  let from = 0;
  const endRow = (): void => {
    if (row.length > 1 || (row[0] ?? '') !== '') {
      if (head === undefined) {
        head = row;
      } else {
        const record: Record<string, string> = {};
        for (let c = 0; c < head.length; c++) {
          record[head[c]!] = row[c] ?? '';
        }
        records.push(record);
      }
    }
    above = row;
    row = [];
  };
  for (let k = 0; k < text.length; k++) {
    const code = text.charCodeAt(k);
    if (code !== COMMA && code !== LINE_END && code !== QUOTE && code !== RETURN) {
      continue;
    }
    field += text.slice(from, k);
    if (code === QUOTE) {
      // Up to the quote that closes. Two in a row are one inside the field.
      for (;;) {
        const next = text.indexOf('"', k + 1);
        const end = next === -1 ? text.length : next;
        field += text.slice(k + 1, end);
        k = end;
        if (text.charCodeAt(k + 1) !== QUOTE) {
          break;
        }
        field += '"';
        k++;
      }
    } else if (code !== RETURN) {
      endField();
      if (code === LINE_END) {
        endRow();
      }
    }
    from = k + 1;
  }
  field += text.slice(from);
  if (field !== '' || row.length > 0) {
    endField();
    endRow();
  }
  return records;
}

const COMMA = 44;
const LINE_END = 10;
const QUOTE = 34;
const RETURN = 13;
