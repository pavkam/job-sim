// Second source for the national accounts shares: UN Statistics Division, "GDP and its breakdown at current prices in US Dollars"
// (https://unstats.un.org/unsd/snaama/downloads, file 2). The UN publishes it as an Excel file; we only parse it (never run it).
// Usage: node tests/evidence/un_sna_reread.mjs data/raw/un_sna/f2.bin
// Compares household_consumption, government_consumption, investment, exports, imports (shares of GDP) with the UN's own shares in the same year.
import { readFileSync, writeFileSync } from '../../scripts/data/lib/tables.mjs';
import { parseCsv, save, wdi, pool } from './lib.mjs';
import { loadUn } from './un_sna_lib.mjs';

const { un, iso, unmatched } = loadUn(process.argv[2]);
const DEN = 'Gross Domestic Product (GDP)';
const parts = {
  household_consumption:
    'Household consumption expenditure (including Non-profit institutions serving households)',
  government_consumption: 'General government final consumption expenditure',
  investment: 'Gross fixed capital formation (including Acquisitions less disposals of valuables)',
  exports: 'Exports of goods and services',
  imports: 'Imports of goods and services',
};
const facts = parseCsv(readFileSync('data/facts/economy.csv', 'utf8')).filter(
  f => parts[f.indicator] && f.quality !== 'estimated',
);
const WB = {
  household_consumption: 'NE.CON.PRVT.ZS',
  government_consumption: 'NE.CON.GOVT.ZS',
  investment: 'NE.GDI.FTOT.ZS',
  exports: 'NE.EXP.GNFS.ZS',
  imports: 'NE.IMP.GNFS.ZS',
};
const rows = [];
const stats = { agrees: 0, differs_explained: 0, differs_open: 0, none: 0 };
for (const f of facts) {
  const un1 = un[iso[f.iso3]];
  const y = Number(f.year);
  let uy = y;
  if (!un1?.[DEN]?.[uy] && un1?.[DEN]?.[uy - 1]) {
    uy = y - 1; // the UN file ends one year before ours
  }
  const gdp = un1?.[DEN]?.[uy];
  const v = un1?.[parts[f.indicator]]?.[uy];
  if (!gdp || v === undefined) {
    stats.none++;
    continue;
  }
  const ours = Number(f.value);
  const theirs = v / gdp;
  rows.push({ f, y, uy, ours, theirs, gap: uy !== y });
}
// Where the two differ, ask the World Bank's own series for the year the UN has: if there the two agree, the difference is a change over a year.
const open = rows.filter(r => Math.abs(r.theirs - r.ours) * 100 > (r.gap ? 2 : 1));
const IDENT = [
  'NE.CON.PRVT.ZS',
  'NE.CON.GOVT.ZS',
  'NE.GDI.TOTL.ZS',
  'NE.EXP.GNFS.ZS',
  'NE.IMP.GNFS.ZS',
];
await pool(open, 6, async r => {
  const s = await wdi(WB[r.f.indicator], r.f.iso3);
  r.wbAtUn = s?.[r.uy] === undefined ? undefined : s[r.uy] / 100;
  const series = await Promise.all(IDENT.map(i => wdi(i, r.f.iso3)));
  if (series.every(s => s?.[r.uy] !== undefined)) {
    r.wbSum =
      (series[0][r.uy] + series[1][r.uy] + series[2][r.uy] + series[3][r.uy] - series[4][r.uy]) /
      100;
  }
  const u = un[iso[r.f.iso3]];
  const g = u['Gross Domestic Product (GDP)'][r.uy];
  r.unSum =
    (u['Final consumption expenditure'][r.uy] +
      u['Gross capital formation'][r.uy] +
      u['Exports of goods and services'][r.uy] -
      u['Imports of goods and services'][r.uy]) /
    g;
});
const out = [
  'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note',
];
const pct = x => (x * 100).toFixed(1) + '%';
const left = [];
for (const r of rows) {
  const pp = (r.theirs - r.ours) * 100;
  const rel = r.ours === 0 ? 0 : ((r.theirs - r.ours) / r.ours) * 100;
  const limit = r.gap ? 2 : 1;
  let result = 'agrees';
  const where = r.gap
    ? 'UN national accounts (current US dollars) end one year earlier: ' +
      r.uy +
      ' against our ' +
      r.y +
      '. '
    : 'UN national accounts (current US dollars), same year ' + r.y + '. ';
  let note = where + 'Within ' + limit + ' percentage point' + (limit > 1 ? 's' : '') + ' of GDP.';
  if (Math.abs(pp) > limit) {
    const wbPp = r.wbAtUn === undefined ? undefined : (r.theirs - r.wbAtUn) * 100;
    if (r.gap && wbPp !== undefined && Math.abs(wbPp) <= 1) {
      result = 'differs_explained';
      note =
        where +
        'Differs by ' +
        pp.toFixed(1) +
        ' percentage points of GDP. For ' +
        r.uy +
        ' the World Bank series itself (' +
        pct(r.wbAtUn) +
        ') and the UN (' +
        pct(r.theirs) +
        ') agree, so the difference is a year of change or the World Bank first estimate for ' +
        r.y +
        '.';
    } else {
      const uOk = r.unSum !== undefined && Math.abs(r.unSum - 1) <= 0.03;
      const wOk = r.wbSum !== undefined && Math.abs(r.wbSum - 1) <= 0.03;
      const sums =
        r.wbSum === undefined
          ? ''
          : 'In ' +
            r.uy +
            ' consumption + investment + exports - imports add up to ' +
            pct(r.wbSum) +
            ' of GDP in the World Bank series and ' +
            pct(r.unSum) +
            ' in the UN series. ';
      const base =
        where +
        'Differs by ' +
        pp.toFixed(1) +
        ' percentage points of GDP. ' +
        (wbPp === undefined
          ? 'No World Bank value for ' + r.uy + ' to compare. '
          : 'For ' +
            r.uy +
            ' the World Bank series gives ' +
            pct(r.wbAtUn) +
            ' and the UN ' +
            pct(r.theirs) +
            '. ') +
        sums;
      if (wOk && !uOk) {
        result = 'differs_explained';
        note =
          base +
          'The UN parts do not add up to its GDP, the World Bank parts do: we keep the World Bank figure.';
      } else if (uOk && !wOk) {
        result = 'differs_open';
        note =
          base +
          'The World Bank parts do not add up to its GDP, the UN parts do: the UN figure is the consistent one and should replace ours.';
        left.push([
          r.f.iso3,
          r.f.indicator,
          r.y,
          pct(r.ours),
          pct(r.theirs),
          pp.toFixed(1),
          'TAKE_UN',
        ]);
      } else {
        if (uOk && wOk) {
          result = 'differs_explained';
          note =
            base +
            'Both series add up, so they are two consistent versions of the national accounts (different revisions or sources behind them). We keep the World Bank figure and show the UN figure beside it.';
        } else {
          result = 'differs_open';
          note = base + 'Not yet explained.';
        }
        left.push([
          r.f.iso3,
          r.f.indicator,
          r.y,
          pct(r.ours),
          pct(r.theirs),
          pp.toFixed(1),
          uOk && wOk ? 'BOTH_CONSISTENT' : 'OTHER',
        ]);
      }
    }
  }
  stats[result]++;
  out.push(
    [
      r.f.iso3,
      r.f.indicator,
      '',
      'second_source',
      'un_sna_main_aggregates',
      r.theirs.toFixed(6),
      rel.toFixed(3),
      result,
      'reviewer-1',
      '2026-12-29',
      '"' + note + '"',
    ].join(','),
  );
}
writeFileSync('data/checks/economy_review_sna.csv', out.join('\n') + '\n');
process.stdout.write(
  JSON.stringify({
    facts: facts.length,
    ...stats,
    unmatched,
    unCountries: Object.keys(un).length,
  }) + '\n',
);
left.sort((a, b) => Math.abs(b[5]) - Math.abs(a[5]));
process.stdout.write(
  left
    .slice(0, 45)
    .map(w => w.join(' '))
    .join('\n') + '\n',
);
await save();
