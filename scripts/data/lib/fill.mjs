// The one way to fill a gap from similar countries (m_fill_median, lead's decision on task 385, 2026-12-29).
// Every economy script takes its median and its donors from here; none has a median of its own.

/** World Bank income levels, poorest first. */
export const LEVELS = ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income'];

/** The middle value; for an even count the mean of the two middle ones. Undefined for none. */
export function median(values) {
  const s = values.filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
  const n = s.length;
  if (n === 0) {
    return undefined;
  }
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}

/** The income level and the one or two next to it. */
export function nearLevels(income) {
  const i = LEVELS.indexOf(income);
  return i < 0 ? [] : LEVELS.slice(Math.max(0, i - 1), i + 2);
}

/**
 * The countries a gap is filled from, in four steps, each needing at least `least` countries:
 * (a) same ILO region and income level, (b) same income level, (c) same income level and the ones next to it, (d) all.
 * `values` holds only figures that are not themselves filled (the caller leaves those out); the country itself and the
 * world row are never donors. `meta`: iso3 -> { region, income }.
 * Returns { d: [{ c, v }], level, label }.
 */
export function donors(iso, values, meta, least = 4) {
  const m = meta.get(iso) ?? { region: '', income: '' };
  const pool = [...values]
    .filter(([c, v]) => c !== iso && c !== 'WLD' && meta.has(c) && Number.isFinite(v))
    .map(([c, v]) => ({ c, v }));
  const of = (c) => meta.get(c) ?? { region: '', income: '' };
  const near = nearLevels(m.income);
  const steps = m.income
    ? [
        ['region_income', (x) => x.region === m.region && x.income === m.income, m.region + ', ' + m.income],
        ['income', (x) => x.income === m.income, m.income],
        ['income_near', (x) => near.includes(x.income), near.join(' or ')],
      ]
    : [];
  for (const [level, pred, label] of steps) {
    const d = pool.filter((p) => pred(of(p.c)));
    if (d.length >= least) {
      return { d, level, label };
    }
  }
  return { d: pool, level: 'all', label: 'all countries' };
}

/** The method's own words, shown in the app. */
export const FILL_EXPLANATION =
  'Where no figure exists for a country, we took the middle value (median) of the countries that have their own figure and are in the same ILO region and the same World Bank income level. If fewer than four such countries have a figure we used all countries of the same income level, then the same income level together with the levels next to it (low with lower-middle, lower-middle with low and upper-middle, upper-middle with both, high with upper-middle), and only then all countries. A country whose figure is itself filled this way is never used, nor is the world as a whole. For an even number of countries the median is the mean of the two middle values. Shares that must add up (the ten income bands, the sources of income) are scaled so that they do. A guessed total of taxes is never more than all the state takes in (its spending plus its balance), and the kinds of tax are scaled down with it. Where some parts of GDP are published and others guessed, the guessed parts are scaled so that household and government consumption, investment and exports less imports make 100%: the guessed parts are multiplied and guessed imports divided by the same number, so none becomes zero, and only while that number stays between 0.5 and 1.5; otherwise the medians stay as they are. This is a guess, not a measurement: it says what is typical for similar countries.';
export const FILL_FORMULA =
  'value = median(values of donor countries); donors = same region and income level, else same income level, else same and neighbouring income levels, else all; at least 4 at each step; filled countries and the world are never donors';
