// Reads a Stata file (formats 117 to 119) into names, labels and rows. The file is data only: nothing in it runs.
import { readFileSync } from 'node:fs';
export function readStata(path) {
  const b = readFileSync(path);
  const release = Number(/<release>(\d+)/.exec(b.toString('latin1', 0, 200))?.[1]);
  if (!(release >= 117 && release <= 119)) {throw new Error(path + ': not a Stata file that we read (' + release + ')');}
  const little = /<byteorder>LSF/.test(b.toString('latin1', 0, 200));
  if (!little) {throw new Error(path + ': byte order');}
  const at = (tag, from = 0) => { const i = b.indexOf('<' + tag + '>', from, 'latin1'); if (i < 0) {throw new Error(path + ': no ' + tag);} return i + tag.length + 2; };
  const k = release === 119 ? b.readUInt32LE(at('K')) : b.readUInt16LE(at('K'));
  const n = release === 117 ? b.readUInt32LE(at('N')) : Number(b.readBigUInt64LE(at('N')));
  const w = release === 117 ? { name: 33, label: 81 } : { name: 129, label: 321 };
  const text = (p, len) => { const e = b.indexOf(0, p); return b.toString(release === 117 ? 'latin1' : 'utf8', p, e < 0 || e > p + len ? p + len : e); };
  const t0 = at('variable_types'); const types = Array.from({ length: k }, (_, i) => b.readUInt16LE(t0 + 2 * i));
  const n0 = at('varnames'); const names = types.map((_, i) => text(n0 + w.name * i, w.name));
  const l0 = at('variable_labels'); const labels = types.map((_, i) => text(l0 + w.label * i, w.label));
  const size = (t) => t <= 2045 ? t : { 32768: 8, 65526: 8, 65527: 4, 65528: 4, 65529: 2, 65530: 1 }[t];
  let p = at('data');
  const rows = [];
  for (let r = 0; r < n; r++) {
    const row = {};
    for (let i = 0; i < k; i++) {
      const t = types[i]; let v;
      if (t <= 2045) {v = text(p, t);}
      else if (t === 65526) { v = b.readDoubleLE(p); if (v >= 2 ** 1023) {v = null;} }
      else if (t === 65527) { v = b.readFloatLE(p); if (v >= 2 ** 127) {v = null;} }
      else if (t === 65528) { v = b.readInt32LE(p); if (v > 2147483620) {v = null;} }
      else if (t === 65529) { v = b.readInt16LE(p); if (v > 32740) {v = null;} }
      else if (t === 65530) { v = b.readInt8(p); if (v > 100) {v = null;} }
      else {v = undefined;}
      row[names[i]] = v; p += size(t);
    }
    rows.push(row);
  }
  return { names, labels, rows };
}
