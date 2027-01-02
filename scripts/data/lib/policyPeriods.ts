/** BIS WS_CBPOL, in annual percentage points. Only the month-end observation can close a year. */
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';
import { parseLine } from './csv.mjs';

export interface Rate {
  readonly period: string;
  readonly value: number;
  readonly name: string;
}
export interface PolicyFile {
  readonly monthly: Map<string, Rate>;
  readonly daily: Map<string, Rate>;
  readonly ends: Map<string, number>;
}
export function emptyPolicyFile(): PolicyFile {
  return { monthly: new Map(), daily: new Map(), ends: new Map() };
}

export function observe(file: PolicyFile, line: string, lastMonth: string) {
  if (!line.startsWith('dataflow,')) {
    return;
  }
  const [, flow, , freq, label, period, amount, unit, scale] = parseLine(line);
  if (!flow?.startsWith('BIS:WS_CBPOL(') || !label || !period || !amount?.trim()) {
    return;
  }
  const monthly = freq === 'M: Monthly';
  if (!monthly && freq !== 'D: Daily') {
    return;
  }
  if (!(monthly ? /^\d{4}-(0[1-9]|1[012])$/ : /^\d{4}-(0[1-9]|1[012])-\d{2}$/).test(period)) {
    return;
  }
  const month = period.slice(0, 7);
  const value = Number(amount);
  if (month > lastMonth || !Number.isFinite(value)) {
    return;
  }
  if (!monthly && month < lastMonth.slice(0, 4) + '-01') {
    return;
  }
  const [area, name] = label.split(': ');
  if (!area || !name || unit !== '368: Per cent per year' || scale !== '0: Units') {
    throw new Error('Review the BIS area or rate units for ' + label);
  }
  const target = monthly ? file.monthly : file.daily;
  const prior = target.get(area);
  if (prior?.period === period && prior.value !== value) {
    throw new Error('Conflicting rates for ' + area + ' ' + period);
  }
  if (!prior || period > prior.period) {
    target.set(area, { period, value, name });
  }
  if (monthly && month.endsWith('-12')) {
    const key = area + '/' + period.slice(0, 4);
    if (file.ends.has(key) && file.ends.get(key) !== value) {
      throw new Error('Conflicting rates for ' + key);
    }
    file.ends.set(key, value);
  }
}
export async function readPolicyFile(path: string, lastMonth: string) {
  const file = emptyPolicyFile();
  const lines = createInterface({ input: createReadStream(path, 'utf8'), crlfDelay: Infinity });
  for await (const line of lines) {
    if (
      line.includes(',M: Monthly,') ||
      (line.includes(',D: Daily,') && line.includes(',' + lastMonth.slice(0, 4) + '-'))
    ) {
      observe(file, line, lastMonth);
    }
  }
  if (!file.monthly.size) {
    throw new Error('No monthly BIS policy rates in ' + path);
  }
  return file;
}
export function atYearEnd(file: PolicyFile, area: string, year: number) {
  const percent = file.ends.get(area + '/' + year);
  return percent === undefined ? undefined : percent / 100;
}
// The areas used by the December 2026 edition, including the euro area once.
// Keep stopped series visible until their replacements have been reviewed.
const AREAS =
  'AR AU BR CA CH CL CN CO CZ DK GB HK HU ID IL IN IS JP KR KW MA MK MX MY NO NZ PE PH PL RO RS RU SA SE TH TR US XM ZA'.split(
    ' ',
  );
export function missingRates(file: PolicyFile, month: string, areas: readonly string[] = AREAS) {
  return areas.filter(area => file.monthly.get(area)?.period !== month);
}
export function requireMonth(file: PolicyFile, month: string, areas?: readonly string[]) {
  const missing = missingRates(file, month, areas);
  if (missing.length) {
    throw new Error(
      'Incomplete BIS month ' +
        month +
        '. Review missing or discontinued series before updating any rates. ' +
        missing.join(' '),
    );
  }
}
