// Small CSV helpers without dependencies: one-line parser, quoting writer, streaming reader.
import {lists,taxonomyRows} from '../../../model/kit/taxonomy/index.ts';
import { createReadStream } from 'node:fs';
import { readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';

export function parseLine(line) {
  const out = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') {quoted = false;}
      else {cur += c;}
    } else if (c === '"') {quoted = true;}
    else if (c === ',') { out.push(cur); cur = ''; }
    else {cur += c;}
  }
  out.push(cur);
  return out;
}

export function quote(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

export function toCsv(header, rows) {
  const lines = [header.join(',')];
  for (const r of rows) {lines.push(header.map((h) => quote(r[h])).join(','));}
  return lines.join('\n') + '\n';
}

// The data scripts address the lists by their historic names. All cells come from the typed objects.
export function listAt(path){
  const name=/(?:^|[/\\])data[/\\]taxonomy[/\\](\w+)\.csv$/.exec(String(path))?.[1];
  return name&&Object.hasOwn(lists,name)?name:undefined;
}

export function asText(name){
  const rows=taxonomyRows(name);
  return toCsv(Object.keys(rows[0]),rows);
}

/** The text of each record. A cell in quotes may go on over several lines, as the explanation of a method does. */
function recordsOf(text) {
  const out = [];
  let open = null;
  for (const line of text.split(/\r?\n/)) {
    const whole = open === null ? line : open + '\n' + line;
    // Quotes come in pairs in a record that is complete.
    const odd = line.includes('"') && (line.split('"').length - 1) % 2 === 1;
    if (odd !== (open !== null)) { open = whole; }
    else { open = null; if (whole.length > 0) { out.push(whole); } }
  }
  if (open !== null) { throw new Error('A quote is never closed: ' + open.slice(0, 200)); }
  return out;
}

/** `wanted` may pass over lines before they are taken apart, which is what takes the time. */
export function readTable(path, wanted, read = readFileSync) {
  const list=listAt(path);
  if(list&&wanted===undefined){return taxonomyRows(list);}
  const lines = recordsOf(list?asText(list):read(path, 'utf8'));
  const header = parseLine(lines[0]);
  return lines.slice(1).filter((l) => !wanted||wanted(l)).map((l) => {
    const cells = parseLine(l);
    return Object.fromEntries(header.map((h, i) => [h, cells[i] ?? '']));
  });
}

export function writeTable(path, header, rows) {
  writeFileSync(path, toCsv(header, rows));
}

/** Calls onRow(object) for every data row of a large CSV, without loading it whole. */
export async function streamTable(path, onRow) {
  const rl = createInterface({ input: createReadStream(path), crlfDelay: Infinity });
  let header = null;
  for await (const line of rl) {
    if (!line) {continue;}
    const cells = parseLine(line);
    if (!header) { header = cells; continue; }
    const row = {};
    for (let i = 0; i < header.length; i++) {row[header[i]] = cells[i] ?? '';}
    onRow(row);
  }
}
