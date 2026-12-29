// Second reading of Dev 2's corrected sector_value_added (task 385, 10:11): OECD DF_USEVA_T1600, B1G, PRICE_BASE V (current prices).
// Each sector is read again as the sum of the most detailed published activities that make it up. GDP comes from another table
// (DF_TABLE1_OUTPUT), so the check is that every sector implies the same GDP: value / share. A sector agrees when its implied GDP is
// within 0.5% of the country's median implied GDP. Sectors that need a split of a published section (retail from G) are not read here; divisions not published count as 0.
// Run: node scripts/data/again/oecd_nasu_sectors.mjs <facts-file>. Writes data/checks/again_dev3_sectors.csv.
import { download, readCsv, TODAY, writeChecks } from './lib.mjs';
import { median } from '../lib/fill.mjs';

const WANT = { CMR: ['2024', null], CPV: ['2023', null], POL: ['2022', ['transport', 'logistics']], CAN: ['2022', ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh', 'legal_account', 'prof_other']], ZAF: ['2021', ['health', 'social_care']] };
const url = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_USEVA_T1600,/A.CMR+CPV+CAN+POL+ZAF..........?startPeriod=2021&format=csvfile';
const raw = readCsv(download(url, 'useva_five.csv')).filter((r) => r.TRANSACTION === 'B1G' && r.PRICE_BASE === 'V' && r.OBS_VALUE !== '');
const sectors = readCsv('data/taxonomy/sectors.csv');
// divisions of a code: A01 -> [1]; C10T12 -> [10,11,12]; C31_32 -> [31,32]; a section letter -> every division of the sector list with that letter
const allDiv = new Map();
for (const s of sectors) {
  for (const c of s.isic4.split(';')) {
    allDiv.set(Number(c.slice(1)), c[0]);
  }
}
const divs = (code) => {
  if (/^[A-U]$/.test(code)) {
    return [...allDiv].filter(([, l]) => l === code).map(([d]) => d);
  }
  let m = code.match(/^[A-U](\d\d)T(\d\d)$/);
  if (m) {
    return [...allDiv.keys()].filter((d) => d >= Number(m[1]) && d <= Number(m[2]));
  }
  m = code.match(/^[A-U](\d\d)(?:_(\d\d))?$/);
  return m ? [Number(m[1]), ...(m[2] ? [Number(m[2])] : [])].filter((d) => allDiv.has(d) || d === 99) : null;
};
const facts = readCsv(process.argv[2] ?? 'data/facts/economy_sectors.csv').filter((r) => r.indicator === 'sector_value_added' && r.source_id === 'oecd_nasu' && r.iso3 in WANT && r.year === WANT[r.iso3][0]);
const rows = [];
for (const [iso, [year, only]] of Object.entries(WANT)) {
  const codes = raw.filter((r) => r.REF_AREA === iso && r.TIME_PERIOD === year && r.ACTIVITY !== '_T').map((r) => ({ code: r.ACTIVITY, d: divs(r.ACTIVITY), v: Number(r.OBS_VALUE) })).filter((c) => c.d && c.d.length);
  const read = new Map();
  for (const s of sectors) {
    const want = new Set(s.isic4.split(';').map((c) => Number(c.slice(1))));
    const fit = codes.filter((c) => c.d.every((d) => want.has(d))).sort((a, b) => b.d.length - a.d.length); // coarsest first, finer codes fill what is left
    const got = new Set();
    const used = [];
    for (const c of fit) {
      if (c.d.every((d) => !got.has(d))) {
        c.d.forEach((d) => got.add(d));
        used.push(c);
      }
    }
    // readable unless a published code reaches over the sector's edge and nothing finer covers its part inside the sector
    const straddle = codes.some((c) => c.d.some((d) => want.has(d)) && c.d.some((d) => !want.has(d)) && c.d.some((d) => want.has(d) && !got.has(d)));
    if (used.length && !straddle) {
      read.set(s.id, { v: used.reduce((a, c) => a + c.v, 0), codes: used.map((c) => c.code).join(' ') });
      continue;
    }
    // else: a published code X over the sector, less the published codes that cover the rest of X
    for (const x of codes.filter((c) => [...want].every((d) => c.d.includes(d) || !c.d.some((e) => want.has(e))) && c.d.some((d) => want.has(d)) && c.d.some((d) => !want.has(d))).sort((a, b) => a.d.length - b.d.length)) {
      const rest = new Set(x.d.filter((d) => !want.has(d)));
      const sub = [];
      const cov = new Set();
      for (const c of codes.filter((c) => c.d.every((d) => rest.has(d))).sort((a, b) => b.d.length - a.d.length)) {
        if (c.d.every((d) => !cov.has(d))) {
          c.d.forEach((d) => cov.add(d));
          sub.push(c);
        }
      }
      if ([...rest].every((d) => cov.has(d))) {
        read.set(s.id, { v: x.v - sub.reduce((a, c) => a + c.v, 0), codes: x.code + (sub.length ? ' less ' + sub.map((c) => c.code).join(' ') : '') });
        break;
      }
    }
  }
  const mine = facts.filter((f) => f.iso3 === iso);
  const implied = mine.filter((f) => read.has(f.category) && Number(f.value) > 0).map((f) => read.get(f.category).v / Number(f.value));
  const gdp = median(implied);
  const gva = raw.find((r) => r.REF_AREA === iso && r.TIME_PERIOD === year && r.ACTIVITY === '_T');
  for (const f of mine.filter((x) => !only || only.includes(x.category))) {
    const r = read.get(f.category);
    const base = { iso3: iso, indicator: f.indicator, category: f.category, check: 'source_reread', second_source_id: 'oecd_nasu', checked_by: 'job-shock-dev-3', checked_on: TODAY };
    if (!r) {
      rows.push({ ...base, second_value: '', difference_pct: '', result: 'no_second_source', note: 'Needs a split of a published section; not read again here' + (f.quality === 'estimated' ? ' (ours is ' + f.method_id + ')' : '') });
      continue;
    }
    const second = r.v / gdp;
    const diff = (Number(f.value) / second - 1) * 100;
    rows.push({ ...base, second_value: +second.toPrecision(6), difference_pct: diff.toFixed(3), result: Math.abs(diff) <= 0.5 ? 'agrees' : 'differs_open',
      note: (f.quality === 'estimated' ? 'Ours is ' + f.method_id + ' (estimated) although the OECD publishes ' + r.codes + ' for it; ' : '') + 'B1G V ' + year + ' ' + r.codes + ' = ' + r.v + ' over GDP ' + gdp.toPrecision(7) + ' (median GDP implied by ' + implied.length + ' sectors; GVA ' + (gva?.OBS_VALUE ?? '?') + ')' });
  }
}
writeChecks('data/checks/again_dev3_sectors.csv', rows);
const by = (res) => rows.filter((r) => r.result === res).length;
console.log(JSON.stringify({ rows: rows.length, agrees: by('agrees'), differs: rows.filter((r) => r.result === 'differs_open').map((r) => r.iso3 + ' ' + r.category + ' ' + r.difference_pct), split: rows.filter((r) => r.result === 'no_second_source').map((r) => r.iso3 + ' ' + r.category) }, null, 1));
