// Second-source check of labour facts against World Bank WDI (ILO modelled series republished by the Bank, read through Data360).
// Independent fetch path and vintage; not an independent measurement. Writes data/checks/labour_review_wdi.csv
import { readCsv, save, writeCsv, wdi, pool } from './lib.mjs';
const facts = readCsv('data/facts/labour.csv'),
  src = readCsv('data/facts/labour_source.csv');
const f = (iso, ind) => facts.find(r => r.iso3 === iso && r.indicator === ind && !r.category);
const isos = [...new Set(facts.map(r => r.iso3))].filter(x => x !== 'WLD');
const IND = [
  'SL.UEM.TOTL.ZS',
  'SL.TLF.CACT.ZS',
  'SL.TLF.TOTL.IN',
  'SL.EMP.TOTL.SP.ZS',
  'SL.AGR.EMPL.ZS',
  'SL.IND.EMPL.ZS',
  'SL.SRV.EMPL.ZS',
];
const wb = {};
await pool(isos, 8, async iso => {
  wb[iso] = {};
  for (const i of IND) {
    wb[iso][i] = await wdi(i, iso);
  }
});
const today = new Date().toISOString().slice(0, 10),
  rows = [];
function add(iso, ind, cat, mine, theirs, year, wbcode, note, rel = true, absTol = null) {
  if (theirs === null || !isFinite(theirs)) {
    rows.push({
      iso3: iso,
      indicator: ind,
      category: cat,
      check: 'second_source',
      second_source_id: 'worldbank_wdi_via_data360',
      second_value: '',
      difference_pct: '',
      result: 'no_second_source',
      checked_by: 'reviewer-1',
      checked_on: today,
      note: wbcode + ': no value for ' + year + ' in WDI.',
    });
    return;
  }
  const d = rel ? ((mine - theirs) / theirs) * 100 : mine - theirs;
  const limit = absTol ?? 2;
  rows.push({
    iso3: iso,
    indicator: ind,
    category: cat,
    check: 'second_source',
    second_source_id: 'worldbank_wdi_via_data360',
    second_value: theirs,
    difference_pct: d.toFixed(2),
    result: Math.abs(d) <= limit ? 'agrees' : 'differs_open',
    checked_by: 'reviewer-1',
    checked_on: today,
    note: wbcode + ' ' + year + '. ' + note,
  });
}
for (const iso of isos) {
  const w = wb[iso];
  const emp = f(iso, 'employment'),
    lf = f(iso, 'workforce'),
    pr = f(iso, 'participation_rate'),
    ur = f(iso, 'unemployment_rate');
  if (!emp) {
    continue;
  }
  const y = emp.year;
  const g = c => w[c]?.[y];
  if (ur) {
    add(
      iso,
      'unemployment_rate',
      '',
      ur.value * 100,
      g('SL.UEM.TOTL.ZS'),
      y,
      'SL.UEM.TOTL.ZS',
      'Percentage points difference.',
      false,
      0.5,
    );
  }
  if (pr) {
    add(
      iso,
      'participation_rate',
      '',
      pr.value * 100,
      g('SL.TLF.CACT.ZS'),
      y,
      'SL.TLF.CACT.ZS',
      'Percentage points difference.',
      false,
      0.5,
    );
  }
  if (lf) {
    add(
      iso,
      'workforce',
      '',
      Number(lf.value),
      g('SL.TLF.TOTL.IN'),
      y,
      'SL.TLF.TOTL.IN',
      'Relative difference.',
      true,
      2,
    );
  }
  if (emp && lf && pr) {
    add(
      iso,
      'employment',
      '',
      (emp.value / (lf.value / pr.value)) * 100,
      g('SL.EMP.TOTL.SP.ZS'),
      y,
      'SL.EMP.TOTL.SP.ZS',
      'Employment-to-population ratio worked out as employment / (workforce / participation). Percentage points.',
      false,
      0.5,
    );
  }
  const sec = src.filter(r => r.iso3 === iso && r.indicator === 'employment_by_isic_section');
  const tot = sec.reduce((s, r) => s + Number(r.value), 0);
  if (tot) {
    const sh = re =>
      (sec.filter(r => re.test(r.category)).reduce((s, r) => s + Number(r.value), 0) / tot) * 100;
    add(
      iso,
      'employment_by_isic_section',
      'A',
      sh(/^A$/),
      g('SL.AGR.EMPL.ZS'),
      y,
      'SL.AGR.EMPL.ZS',
      'Section A share of employment, percentage points.',
      false,
      1,
    );
    add(
      iso,
      'employment_by_isic_section',
      'B-F',
      sh(/^[B-F]$/),
      g('SL.IND.EMPL.ZS'),
      y,
      'SL.IND.EMPL.ZS',
      'Sections B to F share, percentage points.',
      false,
      1,
    );
    add(
      iso,
      'employment_by_isic_section',
      'G-U',
      sh(/^[G-U]$/),
      g('SL.SRV.EMPL.ZS'),
      y,
      'SL.SRV.EMPL.ZS',
      'Sections G to U share, percentage points.',
      false,
      1,
    );
  }
}
// The build ties each check to one fact row, so the two broad ISIC shares (B-F, G-U) are only reported, not written.
const written = rows.filter(r => r.category === '' || r.category === 'A');
writeCsv(
  'data/checks/labour_review_wdi.csv',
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
  written,
);
const tally = {};
rows.forEach(r => {
  const k = r.indicator + ' ' + r.category + ' ' + r.result;
  tally[k] = (tally[k] || 0) + 1;
});
console.warn(tally);
await save();
