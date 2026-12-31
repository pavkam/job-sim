// Independent consistency checks of the labour facts: arithmetic, shares, ranges, world against sum of countries. Prints findings.
import { readCsv, save, writeCsv } from './lib.mjs';
const outRows = [];
const today = new Date().toISOString().slice(0, 10);
const orow = (iso3, indicator, category, check, second_value, difference_pct, result, note) =>
  outRows.push({
    iso3,
    indicator,
    category,
    check,
    second_source_id: '',
    second_value,
    difference_pct,
    result,
    checked_by: 'reviewer-1',
    checked_on: today,
    note,
  });
const A = readCsv('data/facts/labour.csv'),
  B = readCsv('data/facts/labour_source.csv');
const by = {};
for (const r of [...A, ...B]) {
  (by[r.iso3] ??= []).push(r);
}
const find = [];
const num = (iso, ind, cat = '') => by[iso].find(r => r.indicator === ind && r.category === cat);
let sumEmp = 0,
  sumLf = 0;
const groups = new Set(A.filter(r => r.indicator === 'employment_by_group').map(r => r.category));
for (const iso of Object.keys(by)) {
  const e = num(iso, 'employment'),
    l = num(iso, 'workforce'),
    p = num(iso, 'participation_rate'),
    u = num(iso, 'unemployment_rate');
  if (!e) {
    find.push([iso, 'no employment']);
    continue;
  }
  const E = +e.value,
    L = +l.value;
  if (iso !== 'WLD') {
    sumEmp += E;
    sumLf += L;
  }
  if (E > L) {
    find.push([iso, 'employment above workforce']);
  }
  if (Math.abs(1 - E / L - +u.value) > 5e-5) {
    find.push([iso, 'unemployment_rate not 1-E/L', u.value, 1 - E / L]);
  }
  if (!(+u.value >= 0 && +u.value < 0.6)) {
    find.push([iso, 'unemployment out of range', u.value]);
  }
  if (!(+p.value > 0.2 && +p.value < 0.95)) {
    find.push([iso, 'participation out of range', p.value]);
  }
  for (const ind of ['employment_by_isco', 'employment_by_isic_section']) {
    const rows = by[iso].filter(r => r.indicator === ind);
    if (!rows.length) {
      continue;
    }
    const s = rows.reduce((a, r) => a + +r.value, 0);
    if (Math.abs(s / E - 1) > 0.002) {
      find.push([iso, ind + ' sum differs from employment', (s / E - 1) * 100]);
    }
    if (rows.some(r => +r.value < 0)) {
      find.push([iso, 'negative ' + ind]);
    }
  }
  const g = by[iso].filter(r => r.indicator === 'employment_by_group');
  if (g.length) {
    if (g.length !== 8) {
      find.push([iso, 'group count', g.length]);
    }
    const s = g.reduce((a, r) => a + +r.value, 0);
    if (Math.abs(s - 1) > 0.002) {
      find.push([iso, 'group shares sum', s]);
    }
    const sec = by[iso].filter(r => r.indicator === 'employment_by_isic_section');
    const tot = sec.reduce((a, r) => a + +r.value, 0);
    const agr = sec.find(r => r.category === 'A');
    const farm = g.find(r => r.category === 'farming');
    if (agr && farm && +farm.value > (+agr.value / tot) * 1.15 + 0.01) {
      find.push([iso, 'farming share above agriculture share', farm.value, agr.value / tot]);
    }
    if (agr && farm && +farm.value < (+agr.value / tot) * 0.5 - 0.01) {
      find.push([iso, 'farming share far below agriculture share', farm.value, agr.value / tot]);
    }
    orow(
      iso,
      'employment_by_group',
      '',
      'total',
      1,
      ((s - 1) * 100).toFixed(4),
      Math.abs(s - 1) <= 0.002 ? 'agrees' : 'differs_open',
      'Eight group shares add up to one.',
    );
    if (agr && farm) {
      const a = agr.value / tot,
        f = +farm.value;
      const bad = f > a * 1.15 + 0.01 || f < a * 0.5 - 0.01;
      orow(
        iso,
        'employment_by_group',
        'farming',
        'range',
        a.toFixed(6),
        ((f - a) * 100).toFixed(2),
        bad ? 'differs_open' : 'agrees',
        'Farming share against the ISIC section A share of the same ILO model (agriculture, forestry, fishing); expected within about 15 percent of it. Difference in percentage points. In these countries the ILO model itself disagrees with itself (ISCO 6+9 against ISIC A).',
      );
    }
    const ex = g.find(r => r.category === 'executive');
    if (ex && +ex.value > 0.15) {
      find.push([iso, 'executive share large', ex.value]);
    }
    for (const r of g) {
      if (r.quality === 'estimated' && !r.method_id) {
        find.push([iso, 'estimated without method', r.category]);
      }
    }
    if (g.some(r => !r.locator && r.quality !== 'estimated')) {
      find.push([iso, 'group row without locator']);
    }
  } else if (iso !== 'WLD') {
    find.push([iso, 'no employment_by_group']);
  }
}
const W = num('WLD', 'employment'),
  WL = num('WLD', 'workforce');
console.warn(
  'WLD employment',
  W.value,
  'sum of countries',
  sumEmp,
  ((sumEmp / W.value - 1) * 100).toFixed(2) + '%',
);
console.warn(
  'WLD workforce',
  WL.value,
  'sum of countries',
  sumLf,
  ((sumLf / WL.value - 1) * 100).toFixed(2) + '%',
);
console.warn('groups', [...groups].join(','), 'countries', Object.keys(by).length);
console.warn(find.length + ' findings');
for (const f of find) {
  console.warn(f.join(' | '));
}
// every record needs provenance
const src = new Set(readCsv('data/sources/labour.csv').map(r => r.source_id)),
  meth = new Set(readCsv('data/methods/labour.csv').map(r => r.method_id));
let bad = 0;
for (const r of [...A, ...B]) {
  if (!src.has(r.source_id) && r.quality !== 'estimated') {
    bad++;
  }
  if (r.method_id && !meth.has(r.method_id)) {
    bad++;
    console.warn('unknown method', r.method_id);
  }
  if (!['measured', 'modelled', 'estimated'].includes(r.quality)) {
    bad++;
    console.warn('quality', r.quality);
  }
  if (!r.locator) {
    bad++;
  }
}
console.warn('provenance gaps', bad);
writeCsv(
  'data/checks/labour_review_internal.csv',
  [
    'iso3',
    'indicator',
    'category',
    'check',
    'second_source_id',
    'second_value',
    'difference_pct',
    'result',
    'checked_by',
    'checked_on',
    'note',
  ],
  outRows,
);
await save();
