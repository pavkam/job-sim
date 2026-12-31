// Share of each kind of business's sales that go to households, and what each kind of business buys from the others, for the countries outside Europe whose
// supply-and-use tables the OECD publishes (domestic use at basic prices, DF_USEBP_T1611): household consumption (P3S14DC) over total use (TU) of the products
// of the kind of business, and flows of products into industries (P2, products made in the country) over the industry's output (P1 of DF_USEVA_T1600).
// Only current prices (PRICE_BASE V) and basic prices (VALUATION B) count, and of the products and industries only the finest set of codes that doesn't overlap:
// the tables also list totals and sections, and for some countries last year's prices. The guard at the end of each country stops the script if the sums don't fit.
// Codes that group several of our kinds of business give the same household share to each; their input flows are shared by the number of ISIC divisions.
// Run after economy_sectors.mjs: node scripts/data/economy_sut.mjs. Writes data/facts/economy_sut.csv and data/checks/economy_sut.csv.
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import process from 'node:process';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const SECTION_DIVS = { A: [1, 2, 3], B: [5, 6, 7, 8, 9], C: Array.from({ length: 24 }, (_, i) => 10 + i), D: [35], E: [36, 37, 38, 39], F: [41, 42, 43], G: [45, 46, 47], H: [49, 50, 51, 52, 53], I: [55, 56], J: [58, 59, 60, 61, 62, 63], K: [64, 65, 66], L: [68], M: [69, 70, 71, 72, 73, 74, 75], N: [77, 78, 79, 80, 81, 82], O: [84], P: [85], Q: [86, 87, 88], R: [90, 91, 92, 93], S: [94, 95, 96], T: [97, 98], U: [99] };
const codeDivs = (code) => {
  const base = SECTION_DIVS[code[0] ?? ''] ?? [];
  const m = [...code.slice(1).matchAll(/(\d\d)(?:T(\d\d)|_(\d\d))?/g)];
  if (m.length === 0) {
    return base;
  }
  const out = [];
  for (const x of m) {
    const a = Number(x[1]);
    const b = x[2] ? Number(x[2]) : a;
    for (let d = a; d <= b; d++) {
      out.push(d);
    }
    if (x[3]) {
      out.push(Number(x[3]));
    }
  }
  return [...new Set(out)].filter((d) => base.includes(d));
};
const SECTOR_DIVS = {};
for (const l of readFileSync('data/taxonomy/sectors.csv', 'utf8').split('\n').slice(1).filter(Boolean)) {
  const c = l.match(/^([a-z_0-9]+),(?:"[^"]*"|[^,]*),([A-Z0-9;]+),/);
  if (c) {
    SECTOR_DIVS[c[1]] = c[2].split(';').map((x) => Number(x.slice(1)));
  }
}
const SECT = Object.keys(SECTOR_DIVS);
/**
 * The finest set of codes that takes each ISIC division exactly once: per section the most codes that together hold all its divisions, else the section itself.
 * (C10T12 stays in use where C10 and C11 are given and C12 is not.) Two codes for one division, L68A and L68B, are its two halves and count together.
 */
const cover = (codes) => {
  const chosen = [];
  for (const [sec, divs] of Object.entries(SECTION_DIVS)) {
    const sets = new Map(); // the divisions -> the codes that hold exactly these
    for (const a of codes.filter((code) => code[0] === sec && code.length > 1)) {
      const d = codeDivs(a);
      const key = d.join('-');
      if (d.length > 0) {
        sets.set(key, [...(sets.get(key) ?? []), { a, d }]);
      }
    }
    const known = new Map();
    const best = (open) => {
      if (open.length === 0) {
        return [];
      }
      const key = open.join('-');
      if (!known.has(key)) {
        let found;
        for (const same of sets.values()) {
          const d = same[0].d;
          if (d.includes(open[0]) && d.every((x) => open.includes(x))) {
            const rest = best(open.filter((x) => !d.includes(x)));
            if (rest && (!found || rest.length + same.length > found.length)) {
              found = [...same, ...rest];
            }
          }
        }
        known.set(key, found);
      }
      return known.get(key);
    };
    const fine = best(divs);
    if (fine) {
      chosen.push(...fine);
    } else if (codes.includes(sec)) {
      chosen.push({ a: sec, d: divs });
    } else if (sec !== 'T' && sec !== 'U') {
      return null;
    }
  }
  return chosen;
};
const keep = new Set(readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => l.split(',')[0] ?? ''));
const eu = new Set(readFileSync('data/facts/economy_sector_households.csv', 'utf8').split('\n').filter((l) => l.includes(',eurostat_naio,')).map((l) => l.split(',')[0] ?? ''));
// output, all inputs and value added of each industry at current prices, from the use table with value added
const USEVA = 'data/raw/economy/useva_output.csv';
if (!existsSync(USEVA)) {
  writeFileSync(USEVA, curl(['-s', '-f', '-m', '200', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_USEVA_T1600,/A..P1+P2+B1G........?startPeriod=2019'], { maxBuffer: 1 << 28 }));
}
const va = new Map(); // iso|year|transaction|industry
{
  const [head, ...lines] = readFileSync(USEVA, 'utf8').trim().split('\n').map((l) => l.split(','));
  const at = (c, name) => c[head.indexOf(name)];
  for (const c of lines) {
    if (at(c, 'PRICE_BASE') === 'V' && at(c, 'UNIT_MEASURE') === 'XDC' && at(c, 'PRODUCT') === '_T' && at(c, 'OBS_VALUE') !== '') {
      va.set([at(c, 'REF_AREA'), at(c, 'TIME_PERIOD'), at(c, 'TRANSACTION'), at(c, 'ACTIVITY')].join('|'), Number(at(c, 'OBS_VALUE')));
    }
  }
}
/** Stops the script where two figures that must fit are more than 3% apart. */
const mustFit = (what, value, whole, slack) => {
  if (Math.abs(value - whole) > 0.03 * Math.abs(slack ?? whole)) {
    throw new Error(what + ': ' + value.toFixed(0) + ' does not fit ' + whole.toFixed(0));
  }
};
const isos = [...new Set([...va.keys()].map((k) => k.split('|')[0] ?? ''))].filter((i) => keep.has(i) && !eu.has(i)).sort();
const facts = [];
const checks = [];
const chk = (iso, ind, cat, check, res, note) => checks.push([iso, ind, cat, check, '', '', '', res, 'researcher-2', today, note].map(q).join(','));
const overlap = (code, s) => {
  const d = codeDivs(code);
  const o = d.filter((x) => (SECTOR_DIVS[s] ?? []).includes(x));
  return d.length ? o.length / d.length : 0;
};
const done = [];
for (const iso of isos) {
  const file = 'data/raw/economy/sut_' + iso + '.csv';
  if (!existsSync(file) && process.env.CACHED_ONLY === '1') {
    continue;
  }
  if (!existsSync(file)) {
    for (let attempt = 0; attempt < 6 && !existsSync(file); attempt++) {
      try {
        writeFileSync(file, curl(['-s', '-f', '-m', '200', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_USEBP_T1611/A.' + iso + '.......?startPeriod=2019&dimensionAtObservation=AllDimensions'], { maxBuffer: 1 << 29 }));
      } catch {
        execFileSync('sleep', ['8']); // the OECD answers 429 when asked too fast
      }
    }
    if (!existsSync(file)) {
      continue;
    }
    execFileSync('sleep', ['15']);
  }
  const ls = readFileSync(file, 'utf8').split('\n');
  const h = (ls[0] ?? '').split(',');
  const ix = (n) => h.indexOf(n);
  const byYear = new Map();
  for (const l of ls.slice(1)) {
    const c = l.split(',');
    if (c.length < h.length || c[ix('OBS_VALUE')] === '' || c[ix('UNIT_MEASURE')] !== 'XDC' || c[ix('PRICE_BASE')] !== 'V' || c[ix('VALUATION')] !== 'B') {
      continue;
    }
    const y = c[ix('TIME_PERIOD')] ?? '';
    (byYear.get(y) ?? byYear.set(y, []).get(y)).push({ t: c[ix('TRANSACTION')], a: c[ix('ACTIVITY')], p: (c[ix('PRODUCT')] ?? '').replace('CPA08_', ''), v: Number(c[ix('OBS_VALUE')]) });
  }
  for (const y of [...byYear.keys()].sort().reverse()) {
    const rows = byYear.get(y) ?? [];
    const prods = cover([...new Set(rows.filter((r) => r.t === 'TU').map((r) => r.p))]);
    const acts = cover([...new Set(rows.filter((r) => r.t === 'P2').map((r) => r.a))]);
    if (!prods || !acts) {
      continue;
    }
    const tu = new Map(rows.filter((r) => r.t === 'TU').map((r) => [r.p, r.v]));
    const hh = new Map(rows.filter((r) => r.t === 'P3S14DC').map((r) => [r.p, r.v]));
    // household shares
    const out = [];
    for (const s of SECT) {
      let num = 0;
      let den = 0;
      let spanning = false;
      for (const p of prods) {
        const w = overlap(p.a, s);
        if (w > 0) {
          num += (hh.get(p.a) ?? 0) * w;
          den += (tu.get(p.a) ?? 0) * w;
          spanning = spanning || w < 1 || p.d.some((d) => !(SECTOR_DIVS[s] ?? []).includes(d));
        }
      }
      if (!(den > 0)) {
        out.length = 0;
        break;
      }
      out.push([s, num / den, spanning]);
    }
    if (out.length === 0) {
      continue;
    }
    for (const [s, x, sp] of out) {
      facts.push([iso, 'sector_household_share', s, +Math.min(1, x).toPrecision(5), 'share', y, 'oecd_nasu_use', 'OECD DF_USEBP_T1611 (domestic use at basic prices): P3S14DC over TU for the products of this kind of business', sp ? 'modelled' : 'measured', sp ? 'm_sector_shared_code' : '', (sp ? 'The OECD groups this kind of business with another: both get the group figure. Only what households pay themselves' : 'Only what households pay themselves; care and schooling paid by the state do not count') + (s === 'real_estate' ? '. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on' : '')].map(q).join(','));
      chk(iso, 'sector_household_share', s, 'range', x >= 0 && x <= 1.2 ? 'agrees' : 'differs_open', 'Between 0 and 100% of sales');
      chk(iso, 'sector_household_share', s, 'second_source', 'no_second_source', 'Only the OECD table was read');
    }
    // inputs: flows from products into industries over the industry's output
    // private households as employers buy nothing for it, so some countries leave them out of the table, but their output counts
    for (const a of ['T', 'U']) {
      if (!acts.some((x) => x.a[0] === a) && va.has([iso, y, 'P1', a].join('|'))) {
        acts.push({ a, d: SECTION_DIVS[a] ?? [] });
      }
    }
    const whole = new Set(prods.map((p) => p.a));
    const p2all = rows.filter((r) => r.t === 'P2');
    const p2 = p2all.filter((r) => whole.has(r.p));
    const outAct = new Map();
    const read = (transaction, a) => va.get([iso, y, transaction, a].join('|'));
    let worst = 0;
    for (const a of acts) {
      const output = read('P1', a.a);
      const inputs = read('P2', a.a) ?? (a.a === 'T' || a.a === 'U' ? 0 : undefined);
      const added = read('B1G', a.a);
      if (output === undefined || inputs === undefined || added === undefined) {
        throw new Error(iso + ' ' + y + ' ' + a.a + ': no output, inputs or value added');
      }
      const domestic = p2.filter((r) => r.a === a.a).reduce((p, r) => p + r.v, 0);
      const total = p2all.find((r) => r.a === a.a && r.p === '_T')?.v;
      const direct = p2all.find((r) => r.a === a.a && r.p === '_X')?.v ?? 0; // not given to a product
      // what the industry buys at home, plus its imports and the taxes on both, plus value added, is its output
      mustFit(iso + ' ' + a.a + ' inputs and value added against output', inputs + added, output);
      if (total !== undefined) {
        mustFit(iso + ' ' + a.a + ' products against their total', domestic + direct, total, output);
      }
      if (domestic > inputs * 1.03 && domestic - inputs > 0.03 * output) {
        throw new Error(iso + ' ' + a.a + ' buys more at home (' + domestic + ') than in all (' + inputs + ')');
      }
      worst = Math.max(worst, output > 0 ? domestic / output : 0);
      outAct.set(a.a, output);
    }
    mustFit(iso + ' industries against all output', [...outAct.values()].reduce((p, x) => p + x, 0), read('P1', '_T') ?? 0);
    // everything used of the country's own products is what it made (the total row of Albania is 11% too low for its own products, so output is the measure)
    mustFit(iso + ' products against all output', prods.reduce((p, x) => p + (tu.get(x.a) ?? 0), 0), read('P1', '_T') ?? 0);
    console.log(iso, y, 'most bought at home by one industry: ' + (worst * 100).toFixed(0) + '% of its output');
    const flow = new Map();
    const outB = new Map();
    for (const a of acts) {
      for (const b of SECT) {
        const wa = overlap(a.a, b);
        if (wa <= 0) {
          continue;
        }
        outB.set(b, (outB.get(b) ?? 0) + (outAct.get(a.a) ?? 0) * wa);
        for (const r of p2.filter((x) => x.a === a.a)) {
          for (const p of prods) {
            if (p.a !== r.p) {
              continue;
            }
            for (const s of SECT) {
              const wp = overlap(p.a, s);
              if (wp > 0) {
                flow.set(b + '|' + s, (flow.get(b + '|' + s) ?? 0) + r.v * wa * wp);
              }
            }
          }
        }
      }
    }
    for (const b of SECT) {
      for (const s of SECT) {
        const o = outB.get(b) ?? 0;
        const raw = o > 0 ? (flow.get(b + '|' + s) ?? 0) / o : 0;
        const v = Math.max(0, raw);
        const below = raw <= -0.00005 ? '. The table has a negative number here (' + raw.toPrecision(2) + ' of output, a correction in the accounts), shown as 0' : '';
        facts.push([iso, 'sector_inputs', b + '|' + s, +v.toPrecision(4), 'share', y, 'oecd_nasu_use', 'OECD DF_USEBP_T1611: flow of the seller products into the buyer industry (P2), products made in the country only, at current basic prices, over the output of the buyer (P1 of DF_USEVA_T1600)', 'modelled', 'm_sut_split', 'Where the OECD groups several of our kinds of business in one code, its flow is shared by the number of ISIC divisions each takes' + below].map(q).join(','));
        chk(iso, 'sector_inputs', b + '|' + s, 'range', v >= 0 && v < 1.5 ? 'agrees' : 'differs_open', 'Between 0 and 150% of the buyer sales');
        chk(iso, 'sector_inputs', b + '|' + s, 'second_source', 'no_second_source', 'Only the OECD table was read');
      }
    }
    done.push(iso + ':' + y);
    break;
  }
}
writeFileSync('data/facts/economy_sut.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_sut.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('countries', done.length, done.join(' '));
await save();
