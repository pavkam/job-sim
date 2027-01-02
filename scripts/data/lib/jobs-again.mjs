// Sums behind the second reading of contracts, hours, mining, empty places and years in the job. Nothing here reads files.
export const places = (value, count) => Number(value.toFixed(count));
export const sumOf = list => list.reduce((sum, one) => sum + one, 0);
export function median(list) {
  const sorted = list.toSorted((a, b) => a - b);
  const half = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
}
/** The mean of pairs of a value and its weight. */
export const weighted = pairs => sumOf(pairs.map(([value, weight]) => value * weight)) / sumOf(pairs.map(([, weight]) => weight));

const EDGE = 0.0005;
/** Log of the odds. Nobody and everybody are kept a little inside, as they have no odds. */
export function logOdds(share) {
  const inside = Math.min(1 - EDGE, Math.max(EDGE, share));
  return Math.log(inside) - Math.log(1 - inside);
}
export const fromOdds = log => 1 / (1 + Math.exp(-log));

/** Shares of groups with these log odds, moved together by one factor until all people in them come to the whole share. */
export function movedTogether(odds, people, whole) {
  const all = sumOf(people);
  const shares = by => odds.map(one => fromOdds(one + by));
  let [low, high] = [-20, 20];
  while (high - low > 1e-13) {
    const half = (low + high) / 2;
    if (half === low || half === high) {
      break;
    }
    [low, high] = sumOf(shares(half).map((share, i) => share * people[i])) / all < whole ? [half, high] : [low, half];
  }
  return shares((low + high) / 2);
}

/** What one line of accounts gives to mining and to power and water. Mining gets at least what the ground earns. */
export function minesAndPower(line, rents, miners, power) {
  const mining = Math.max(rents, Math.min(miners, 0.01));
  const over = line - mining - power;
  if (over < 0) {
    const fit = line / (mining + power);
    return { mining: mining * fit, utilities: power * fit, fit };
  }
  return rents >= 0.01 ? { mining: mining + over, utilities: power, fit: 1 } : { mining, utilities: power + over, fit: 1 };
}

/** Months that a place stays empty: open places over a twelfth of those who start in a year, each year counted once. */
export const monthsEmpty = years => sumOf(years.map(({ open, started }) => (12 * open) / started)) / years.length;
