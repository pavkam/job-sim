// The totals are from the locally recorded GDD edition. This review tests the splits only.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readTable } from './csv.mjs';
import { middle, total } from './review-edition.mjs';
const countries = readTable('data/taxonomy/countries.csv');
const country = new Map(countries.map(r => [r.iso3, r]));
const income = iso => country.get(iso).income_level;
const raw = 'data/raw/who_owes/';
export const debt = ['consumer_debt', 'mortgage_debt'];
export function splitLoans(parts, owner) {
  const paired = new Map();
  for (const { iso, period, kind, value } of parts) {
    assert(iso && period && Number.isFinite(value) && value >= 0);
    const k = iso + '|' + period;
    if (!paired.has(k)) {
      paired.set(k, { iso, period });
    }
    assert.equal(paired.get(k)[kind], undefined, k + ' ' + kind);
    paired.get(k)[kind] = value;
  }
  const result = new Map();
  for (const { iso, period, homes, all } of paired.values()) {
    if (!(homes > 0 && all > 0) || result.get(iso)?.period >= period) {
      continue;
    }
    assert(homes <= all, iso);
    result.set(iso, { period, source: owner, ratio: homes / all, homes, all });
  }
  return result;
}
const codeByGeo = Object.fromEntries(
  'AT AUT BE BEL BG BGR CY CYP CZ CZE DE DEU DK DNK EE EST ES ESP FI FIN FR FRA GB GBR GR GRC HR HRV HU HUN IE IRL IT ITA LT LTU LU LUX LV LVA MT MLT NL NLD PL POL PT PRT RO ROU SE SWE SI SVN SK SVK'
    .match(/\b[A-Z]{2} [A-Z]{3}\b/g)
    .map(entry => entry.split(' ')),
);
function pairedShare() {
  const oecd = readTable(raw + 't7hh.csv')
    .filter(
      r =>
        r.FREQ === 'Q' &&
        r.SECTOR === 'S1M' &&
        r.TRANSACTION === 'LE' &&
        r.ACCOUNTING_ENTRY === 'L' &&
        r.UNIT_MEASURE === 'USD' &&
        r.OBS_VALUE &&
        ((r.INSTR_ASSET === 'F4' && r.MATURITY === 'T') ||
          (r.INSTR_ASSET === 'F4B' && r.MATURITY === 'L')),
    )
    .map(r => ({
      iso: r.REF_AREA,
      period: r.TIME_PERIOD,
      kind: r.INSTR_ASSET === 'F4' ? 'all' : 'homes',
      value: +r.OBS_VALUE,
    }));
  const ecb = readTable(raw + 'bsi-homes.csv')
    .filter(
      r =>
        ['A20', 'A22'].includes(r.BS_ITEM) &&
        r.COUNT_AREA === 'U6' &&
        r.BS_COUNT_SECTOR === '2250' &&
        r.OBS_VALUE,
    )
    .map(r => ({
      iso: codeByGeo[r.REF_AREA],
      period: r.TIME_PERIOD,
      kind: r.BS_ITEM === 'A20' ? 'all' : 'homes',
      value: +r.OBS_VALUE,
    }));
  const statistics = JSON.parse(readFileSync(raw + 'ssb8101.json', 'utf8'));
  assert.deepEqual(statistics.size, [4, 3, 1, 1, 1]);
  assert.equal(statistics.dimension.Tid.category.index['2025M12'], 0);
  const column = key =>
    total(
      statistics.value.filter(
        (v, i) => v !== null && i % 3 === statistics.dimension.Utlanstype.category.index[key],
      ),
    );
  const norway = splitLoans(
    [
      { kind: 'homes', value: column('30') + column('70') },
      { kind: 'all', value: column('00b') },
    ].map(r => ({ ...r, iso: 'NOR', period: '2025-12' })),
    'ssb_loans',
  );
  const korea = {
    source: 'korea_household_credit',
    period: '2026-09',
    homes: 1202.3,
    all: 2030.5,
    ratio: 1202.3 / 2030.5,
  };
  // Prefer the broad all-lender total over the bank-only stock when both exist.
  const known = new Map([
    ['KOR', korea],
    ...norway,
    ...splitLoans(ecb, 'ecb_bsi'),
    ...splitLoans(oecd, 'oecd_household_loans'),
  ]);
  assert.equal(known.size, 39);
  assert(!known.has('BRA'));
  return known;
}

export function householdReview({ facts, state, known, add }) {
  const measured = pairedShare();
  const lower = [...measured.keys()].filter(k => income(k) !== 'High income');
  assert.deepEqual(lower.toSorted(), ['MEX', 'TUR']);
  const loans = facts.filter(
    f =>
      debt.includes(f.indicator) && f.method_id === 'm_household_split' && state(f) === 'expired',
  );
  const counts = {};
  let small = 0;
  for (const f of loans) {
    const iso = f.iso3;
    const [whole, mirror] = debt.map(k => known(iso, k));
    assert.equal(whole.year, mirror.year, iso);
    const base = row => Number(row.locator.match(/all household debt ([\d.]+) of GDP/)[1]);
    assert.equal(base(whole), base(mirror));
    const split =
      iso === 'BRA'
        ? {
            source: 'bcb_credit_quoted',
            period: '2026-11',
            homes: 1475985,
            all: 4756827,
            ratio: 1475985 / 4756827,
          }
        : measured.get(iso);
    let share, note, source, year;
    if (split) {
      share = split.ratio;
      note =
        'Home loans divided by the total, ' +
        split.homes +
        ' / ' +
        split.all +
        ' in ' +
        split.period +
        '. ';
      source = split.source;
      year = split.period.slice(0, 4);
      assert(f.note.endsWith(split.period), iso);
    } else {
      const high = [...measured.keys()].filter(k => income(k) === 'High income');
      const nearby = high.filter(k => country.get(k).region === country.get(iso).region);
      const donors = income(iso) !== 'High income' ? lower : nearby.length >= 3 ? nearby : high;
      assert(!donors.includes(iso) && !donors.includes('BRA'));
      share = middle(donors.map(k => measured.get(k).ratio));
      assert(f.note.includes('median of ' + donors.length + ' countries'), iso + ' ' + f.note);
      if (donors === lower) {
        small++;
      }
      note =
        'Median home loan share from ' +
        donors.length +
        ' of the 39 donors. ' +
        (donors === lower
          ? 'Only Mexico and Türkiye supply the split below high income. '
          : 'Used high income lenders' + (donors === nearby ? ' in the same region. ' : '. ')) +
        'Brazil is excluded. The split and the debt total can refer to different years. ';
      source = f.source_id;
      year = f.year;
    }
    assert(f.note.includes((share * 100).toFixed(1) + '%'), iso);
    const result = base(f) * (f.indicator === 'consumer_debt' ? 1 - share : share);
    const k = split?.source ?? 'median';
    counts[k] = (counts[k] ?? 0) + 1;
    add(
      f,
      result,
      note +
        'Applied ' +
        (f.indicator === 'consumer_debt' ? 'the remaining share' : 'the home share') +
        ' to the recorded ' +
        f.year +
        ' household debt ratio ' +
        base(f) +
        '. The original IMF total was unavailable for a separate reading.',
      { source, year, rounded: +result.toPrecision(5) },
    );
  }
  assert.deepEqual(counts, {
    oecd_household_loans: 50,
    ecb_bsi: 13,
    ssb_loans: 2,
    korea_household_credit: 2,
    bcb_credit_quoted: 2,
    median: 90,
  });
  console.log('Loan amounts', counts, 'of which based on only two donors', small);
}
