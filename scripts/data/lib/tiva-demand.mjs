// In DF_MAINLV, W is the whole world. Bilateral partners and regional subtotals overlap it.
export function worldDemand(rows) {
  const values = new Map();
  for (const r of rows) {
    if (
      r.TIME_PERIOD !== '2022' ||
      r.ACTIVITY !== '_T' ||
      r.COUNTERPART_AREA !== 'W' ||
      !['DFD_FVA', 'FD_VA'].includes(r.MEASURE) ||
      !r.OBS_VALUE
    ) {
      continue;
    }
    const iso = r.REF_AREA;
    if (!/^[A-Z]{3}$/.test(iso)) {
      continue;
    }
    if (r.UNIT_MEASURE !== 'USD' || r.UNIT_MULT !== '6' || !Number.isFinite(Number(r.OBS_VALUE))) {
      throw new Error('Expected TiVA in millions of dollars for ' + iso);
    }
    if (!values.has(iso)) {
      values.set(iso, {});
    }
    const pair = values.get(iso);
    if (Object.hasOwn(pair, r.MEASURE)) {
      throw new Error('Duplicate TiVA total for ' + iso + ' ' + r.MEASURE);
    }
    pair[r.MEASURE] = Number(r.OBS_VALUE);
  }
  const shares = new Map();
  for (const [iso, pair] of values) {
    if (pair.DFD_FVA > 0 && pair.FD_VA > 0) {
      shares.set(iso, pair.DFD_FVA / pair.FD_VA);
    }
  }
  if (!shares.size) {
    throw new Error('Missing world totals for 2022 TiVA final demand');
  }
  return shares;
}
