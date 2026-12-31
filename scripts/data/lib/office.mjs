// Minimal readers for .xlsx and .xls (BIFF8) tables without dependencies. They return the first sheet as an array of rows (arrays of strings).
import { readFileSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';

function unzip(buf) {
  let end = buf.length - 22;
  while (end >= 0 && buf.readUInt32LE(end) !== 0x06054b50) { end--; }
  const count = buf.readUInt16LE(end + 10); let p = buf.readUInt32LE(end + 16);
  const files = new Map();
  for (let i = 0; i < count; i++) {
    const method = buf.readUInt16LE(p + 10); const csize = buf.readUInt32LE(p + 20);
    const nlen = buf.readUInt16LE(p + 28); const elen = buf.readUInt16LE(p + 30); const clen = buf.readUInt16LE(p + 32); const off = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nlen);
    const lh = off + 30 + buf.readUInt16LE(off + 26) + buf.readUInt16LE(off + 28);
    const data = buf.subarray(lh, lh + csize);
    files.set(name, () => (method === 0 ? data : inflateRawSync(data)));
    p += 46 + nlen + elen + clen;
  }
  return files;
}
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const colNum = (ref) => { let n = 0; for (const c of ref.replace(/\d+/g, '')) { n = n * 26 + c.charCodeAt(0) - 64; } return n - 1; };

export function readXlsx(path, sheetName = 'xl/worksheets/sheet1.xml') {
  const files = unzip(readFileSync(path));
  const shared = [];
  if (files.has('xl/sharedStrings.xml')) {
    for (const m of files.get('xl/sharedStrings.xml')().toString('utf8').matchAll(/<si>([\s\S]*?)<\/si>/g)) { shared.push(unesc([...m[1].replace(/<rPh [\s\S]*?<\/rPh>/g, '').matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join(''))); }
  }
  const xml = files.get(sheetName)().toString('utf8'); const rows = [];
  for (const rm of xml.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)) {
    const row = [];
    for (const cm of rm[1].matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const ref = cm[1].match(/r="([A-Z]+\d+)"/)[1]; const type = cm[1].match(/t="(\w+)"/)?.[1];
      const v = cm[2]?.match(/<v>([\s\S]*?)<\/v>/)?.[1]; const is = cm[2]?.match(/<t[^>]*>([\s\S]*?)<\/t>/)?.[1];
      row[colNum(ref)] = type === 's' ? shared[+v] : type === 'inlineStr' ? unesc(is ?? '') : v === undefined ? '' : unesc(v);
    }
    rows.push(Array.from(row, (x) => x ?? ''));
  }
  return rows;
}

export function readXls(path) {
  const buf = readFileSync(path);
  const ss = 1 << buf.readUInt16LE(30); const mss = 1 << buf.readUInt16LE(32);
  const sector = (n) => buf.subarray((n + 1) * ss, (n + 2) * ss);
  const difat = []; for (let i = 0; i < 109; i++) { const v = buf.readUInt32LE(76 + i * 4); if (v < 0xfffffffa) { difat.push(v); } }
  let nd = buf.readUInt32LE(68); let ndc = buf.readUInt32LE(72);
  while (ndc-- > 0 && nd < 0xfffffffa) { const s = sector(nd); for (let i = 0; i < ss / 4 - 1; i++) { const v = s.readUInt32LE(i * 4); if (v < 0xfffffffa) { difat.push(v); } } nd = s.readUInt32LE(ss - 4); }
  const fat = []; for (const d of difat) { const s = sector(d); for (let i = 0; i < ss / 4; i++) { fat.push(s.readUInt32LE(i * 4)); } }
  const chain = (start) => { const out = []; for (let n = start; n < 0xfffffffa && out.length < 1e6; n = fat[n]) { out.push(sector(n)); } return Buffer.concat(out); };
  const dir = chain(buf.readUInt32LE(48)); let wbStart = -1; let wbSize = 0;
  for (let i = 0; i < dir.length / 128; i++) { const nl = dir.readUInt16LE(i * 128 + 64); const name = dir.toString('utf16le', i * 128, i * 128 + nl - 2); if (name === 'Workbook' || name === 'Book') { wbStart = dir.readUInt32LE(i * 128 + 116); wbSize = dir.readUInt32LE(i * 128 + 120); } }
  void mss;
  const wb = chain(wbStart).subarray(0, wbSize);
  const recs = []; for (let p = 0; p + 4 <= wb.length;) { const id = wb.readUInt16LE(p); const len = wb.readUInt16LE(p + 2); recs.push({ id, data: wb.subarray(p + 4, p + 4 + len) }); p += 4 + len; }
  // shared strings (with CONTINUE records)
  const sst = []; const si = recs.findIndex((r) => r.id === 0x00fc);
  if (si >= 0) {
    const parts = [recs[si].data]; for (let i = si + 1; recs[i]?.id === 0x003c; i++) { parts.push(recs[i].data); }
    let pi = 0; let o = 8; const cur = () => parts[pi]; const total = recs[si].data.readUInt32LE(4);
    const need = (n) => { while (pi < parts.length - 1 && o + n > cur().length && o >= cur().length) { pi++; o = 0; } };
    for (let k = 0; k < total; k++) {
      need(3); const cch = cur().readUInt16LE(o); const fl = cur()[o + 2]; o += 3;
      let rich = 0; let ext = 0; if (fl & 8) { rich = cur().readUInt16LE(o); o += 2; } if (fl & 4) { ext = cur().readUInt32LE(o); o += 4; }
      let wide = fl & 1; let str = ''; let left = cch;
      while (left > 0) {
        if (o >= cur().length) { pi++; o = 0; wide = cur()[o] & 1; o++; }
        const avail = Math.min(left, Math.floor((cur().length - o) / (wide ? 2 : 1)));
        str += wide ? cur().toString('utf16le', o, o + avail * 2) : cur().toString('latin1', o, o + avail); o += avail * (wide ? 2 : 1); left -= avail;
      }
      o += rich * 4 + ext; sst.push(str);
    }
  }
  const cells = new Map(); let maxR = 0; let maxC = 0; let sheetNo = 0;
  const put = (r, c, v) => { cells.set(r + ':' + c, v); maxR = Math.max(maxR, r); maxC = Math.max(maxC, c); };
  const rk = (v) => { let x; if (v & 2) { x = v >> 2; } else { const b = Buffer.alloc(8); b.writeUInt32LE((v & 0xfffffffc) >>> 0, 4); x = b.readDoubleLE(0); } return v & 1 ? x / 100 : x; };
  for (const { id, data } of recs) {
    if (id === 0x0809 && data.readUInt16LE(2) === 0x0010) { sheetNo++; }
    if (sheetNo > 1 && id === 0x0809) { break; }
    if (sheetNo !== 1 && !(sheetNo === 0)) { continue; }
    if (id === 0x00fd) { put(data.readUInt16LE(0), data.readUInt16LE(2), sst[data.readUInt32LE(6)] ?? ''); }
    else if (id === 0x0203) { put(data.readUInt16LE(0), data.readUInt16LE(2), String(data.readDoubleLE(6))); }
    else if (id === 0x027e) { put(data.readUInt16LE(0), data.readUInt16LE(2), String(rk(data.readUInt32LE(6)))); }
    else if (id === 0x00bd) { const r = data.readUInt16LE(0); let c = data.readUInt16LE(2); for (let p = 4; p + 6 <= data.length - 2; p += 6) { put(r, c++, String(rk(data.readUInt32LE(p + 2)))); } }
    else if (id === 0x0204) { const n = data.readUInt16LE(6); const fl = data[8]; put(data.readUInt16LE(0), data.readUInt16LE(2), fl & 1 ? data.toString('utf16le', 9, 9 + n * 2) : data.toString('latin1', 9, 9 + n)); }
  }
  const rows = []; for (let r = 0; r <= maxR; r++) { const row = []; for (let c = 0; c <= maxC; c++) { row.push(cells.get(r + ':' + c) ?? ''); } rows.push(row); }
  return rows;
}
