// Sums behind the second reading of company balance sheets and rates corrected on 2 January 2027. Nothing here reads files.
export const digits = (value, places) => Number(value.toPrecision(places));
export const places = (value, count) => Number(value.toFixed(count));
export function median(list) {
  const sorted = list.toSorted((a, b) => a - b);
  const half = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
}

/**
 * One amount of a balance sheet at the end of a period, in national money. The unit is what it is counted in. The denomination says which
 * contracts it covers: `_T` is all of them, `XDC` only those in national money. Undefined for none, an error for two that differ.
 */
export function amount(rows, { country, period, item, side, denomination = '_T' }) {
  const found = rows.filter(
    r =>
      r.REF_AREA === country &&
      r.TIME_PERIOD === period &&
      r.INSTR_ASSET === item &&
      r.ACCOUNTING_ENTRY === side &&
      r.CURRENCY_DENOM === denomination &&
      r.SECTOR === 'S11' &&
      r.COUNTERPART_AREA === 'W' &&
      r.COUNTERPART_SECTOR === 'S1' &&
      r.TRANSACTION === 'LE' &&
      r.UNIT_MEASURE === 'XDC' &&
      ['T', '_Z'].includes(r.MATURITY) &&
      r.OBS_VALUE !== '',
  );
  const values = new Set(found.map(r => Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT)));
  if (values.size > 1) {
    throw new Error([country, period, item, denomination].join(' ') + ' has ' + values.size + ' amounts');
  }
  return [...values][0];
}

/** Loans and bonds over those and shares. Undefined where one of the three is missing. */
export function borrowed({ loans, bonds, shares }) {
  const parts = [loans, bonds, shares];
  return parts.every(one => Number.isFinite(one)) && loans + bonds + shares > 0 ? (loans + bonds) / (loans + bonds + shares) : undefined;
}

const LEVELS = ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income'];
/** The countries like this one that have a figure: same region and income, same income, incomes next to it, all. Four at least. */
export function alike(iso3, known, countries) {
  const here = countries.get(iso3);
  const others = [...known].filter(one => one !== iso3 && countries.has(one));
  const near = one => Math.abs(LEVELS.indexOf(countries.get(one).income) - LEVELS.indexOf(here.income)) <= 1;
  const same = one => countries.get(one).income === here.income;
  const steps = here?.income ? [one => same(one) && countries.get(one).region === here.region, same, near] : [];
  return steps.map(step => others.filter(step)).find(group => group.length >= 4) ?? others;
}
