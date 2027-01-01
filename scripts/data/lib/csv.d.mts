import type {lists} from '../../../model/kit/taxonomy/index.ts';
export function asText(name: keyof typeof lists):string;
export function listAt(path:string):keyof typeof lists|undefined;
type Row = Record<string, string>;
export function parseLine(line: string): string[];
export function toCsv(header: readonly string[], rows: readonly Row[]): string;
export function readTable(
  path: string,
  wanted?: (line: string) => boolean,
  read?: (path: string, encoding: 'utf8') => string,
): Row[];
