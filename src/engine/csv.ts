/** Rows of a CSV file as records by column name. Quoted fields may hold commas, quotes and line ends. */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [[]];
  let field = '';
  let quoted = false;
  const endField = (): void => {
    rows[rows.length - 1]!.push(field);
    field = '';
  };
  for (let k = 0; k < text.length; k++) {
    const c = text.charAt(k);
    if (quoted) {
      if (c !== '"') {
        field += c;
      } else if (text.charAt(k + 1) === '"') {
        field += c;
        k++;
      } else {
        quoted = false;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ',') {
      endField();
    } else if (c === '\n') {
      endField();
      rows.push([]);
    } else if (c !== '\r') {
      field += c;
    }
  }
  if (field !== '' || rows[rows.length - 1]!.length > 0) {
    endField();
  }
  const [head = [], ...body] = rows.filter(row => row.length > 1 || (row[0] ?? '') !== '');
  return body.map(row => Object.fromEntries(head.map((name, k) => [name, row[k] ?? ''])));
}
