type Row = Record<string, string>;
export function parseLine(line: string): string[];
export function toCsv(header: readonly string[], rows: readonly Row[]): string;
export function readTable(
  path: string,
  wanted?: (line: string) => boolean,
  read?: (path: string, encoding: 'utf8') => string,
): Row[];
