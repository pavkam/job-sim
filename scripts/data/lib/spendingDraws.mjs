// How sure the middle spending responses are: the same countries drawn again and again. See docs/research/spending_uncertainty.md.
import { KIND_CODES } from './buying.mjs';

const FIFTHS = ['QU1', 'QU2', 'QU3', 'QU4', 'QU5'];
/** The newest complete table of each, in the order of scripts/data/labour_buys.mjs. The draws depend on this order. */
export const COUNTRIES = ['BE', 'BG', 'CZ', 'DK', 'DE', 'EE', 'IE', 'EL', 'ES', 'FR', 'HR', 'IT', 'CY', 'LV', 'LT', 'LU', 'HU', 'MT', 'NL', 'AT', 'PL', 'PT', 'RO', 'SI', 'SK', 'FI', 'SE', 'NO', 'UK', 'ME', 'MK', 'RS', 'TR', 'XK'];
export const KINDS = [...Object.keys(KIND_CODES), 'other'];
const HALVES = { lower: [0, 1], upper: [2, 3] };

/** A reader of one Eurostat JSON-stat table: the value at given codes, or undefined. */
export function reader(table) {
  const index = table.id.map(d => table.dimension[d].category.index);
  return codes => {
    let place = 0;
    for (const [i, d] of table.id.entries()) {
      const at = index[i][codes[d]];
      if (at === undefined) {
        return undefined;
      }
      place = place * table.size[i] + at;
    }
    return table.value[String(place)] ?? undefined;
  };
}

/** Each country with all kinds: its year and, for every kind and half, the steps between neighbouring fifths that count. */
export function countrySteps(sharesTable, totalsTable) {
  const [share, total] = [reader(sharesTable), reader(totalsTable)];
  const sharesOf = (geo, time) => {
    const rows = FIFTHS.map(quant_inc => {
      const row = {};
      let sum = 0;
      for (const [kind, codes] of Object.entries(KIND_CODES)) {
        const parts = codes.map(coicop => share({ freq: 'A', quant_inc, coicop, unit: 'PM', geo, time }));
        if (parts.includes(undefined)) {
          return undefined;
        }
        row[kind] = parts.reduce((a, b) => a + b / 1000, 0);
        sum += row[kind];
      }
      row.other = 1 - sum;
      return row.other < 0 ? undefined : row;
    });
    return rows.includes(undefined) ? undefined : rows;
  };
  const found = [];
  for (const geo of COUNTRIES) {
    for (const time of ['2020', '2015', '2010']) {
      const shares = sharesOf(geo, time);
      const totals = FIFTHS.map(quant_inc => total({ freq: 'A', quant_inc, unit: 'PPS_AE', geo, time }));
      if (!shares || !totals.every(Boolean)) {
        continue;
      }
      const steps = {};
      for (const kind of KINDS) {
        for (const [half, places] of Object.entries(HALVES)) {
          steps[kind + '_' + half] = places.flatMap(i => {
            const [a, b] = [shares[i][kind], shares[i + 1][kind]];
            const step = 1 + Math.log(b / a) / Math.log(totals[i + 1] / totals[i]);
            return a > 0.003 && b > 0.003 && Number.isFinite(step) ? [step] : [];
          });
        }
      }
      found.push({ geo, time, steps });
      break;
    }
  }
  return found;
}

const sorted = values => Float64Array.from(values).sort();
const middle = s => (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2);
/** The value at a part of the way from the first to the last, with the position rounded down. */
const placed = (s, part) => s[Math.floor(part * (s.length - 1))];

/** Which countries each draw takes, as positions. Lehmer's generator: multiply first, then read. */
export function drawCountries(count, draws, seed = 20270101) {
  let state = seed;
  return Array.from({ length: draws }, () =>
    Array.from({ length: count }, () => {
      state = (state * 16807) % 2147483647;
      return Math.floor((state / 2147483647) * count);
    }),
  );
}

/** For one column of steps by country: what the steps say, and how the middle moves when other countries are drawn. */
export function uncertainty(byCountry, samples) {
  const all = sorted(byCountry.flat());
  const medians = [];
  for (const sample of samples) {
    const drawn = sorted(sample.flatMap(i => byCountry[i]));
    if (drawn.length) {
      medians.push(middle(drawn));
    }
  }
  const mean = medians.reduce((a, b) => a + b, 0) / medians.length;
  const spread = medians.reduce((a, b) => a + (b - mean) ** 2, 0) / (medians.length - 1);
  const ordered = sorted(medians);
  return {
    countries: byCountry.filter(steps => steps.length).length,
    steps: all.length,
    median: middle(all),
    stepsLow: placed(all, 0.25),
    stepsHigh: placed(all, 0.75),
    error: Math.sqrt(spread),
    low: placed(ordered, 0.025),
    high: placed(ordered, 0.975),
    unsupported: samples.length - medians.length,
  };
}

/** Cheap places and full service against eating out as a whole, for each half of the fifths: how much faster each one moves. */
export function withinEatingOut(cheap, full) {
  const of = part =>
    [0, 1, 2, 3].map(i => Math.log(part[i + 1] / part[i]) / Math.log((cheap[i + 1] + full[i + 1]) / (cheap[i] + full[i])));
  const found = {};
  for (const [name, steps] of Object.entries({ cheap: of(cheap), full: of(full) })) {
    for (const [half, places] of Object.entries(HALVES)) {
      found[name + '_' + half] = places.reduce((sum, i) => sum + steps[i], 0) / places.length;
    }
  }
  return found;
}

/** The factors that give all three stored numbers of a part of eating out, each rounded to two digits. */
export function factorBetween({ median, stepsLow, stepsHigh }, stored) {
  const pairs = [[median, stored.default], [stepsLow, stored.low], [stepsHigh, stored.high]];
  const low = Math.max(...pairs.map(([whole, part]) => (part - 0.005) / whole));
  const high = Math.min(...pairs.map(([whole, part]) => (part + 0.005) / whole));
  if (!(low <= high)) {
    throw new Error('No factor gives the stored ' + stored.id);
  }
  return { low, high };
}
