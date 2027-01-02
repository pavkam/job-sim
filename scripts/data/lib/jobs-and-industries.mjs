// Sums behind the second reading of job and industry shares that changed on 2 January 2027. Nothing here reads files.
export const digits = (value, places) => Number(value.toPrecision(places));
export const places = (value, count) => Number(value.toFixed(count));
export const sumOf = list => list.reduce((sum, one) => sum + one, 0);
export function median(list) {
  const sorted = list.toSorted((a, b) => a - b);
  const half = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
}

/** A total handed out by weight. All of it goes, and nobody with no weight gets any. */
export function handOut(total, weights) {
  const all = sumOf(weights);
  if (!(all > 0) || weights.some(one => !(one >= 0))) {
    throw new Error('No weights to share by');
  }
  return weights.map(one => (total * one) / all);
}

/** Who works where: the mix of each business, scaled in turn until both its workers and those of each group come out. */
export function fitted(perBusiness, perGroup, mix, rounds) {
  const byBusiness = perBusiness.map(() => 1);
  let byGroup = perGroup.map(() => 1);
  // Each cell is the mix times one factor of its business and one of its group, so only the factors need to be kept.
  const settle = () =>
    mix.forEach((row, b) => {
      const held = sumOf(row.map((part, g) => part * byGroup[g]));
      byBusiness[b] = held > 0 ? perBusiness[b] / held : 0;
    });
  for (let round = 0; round < rounds; round++) {
    settle();
    byGroup = perGroup.map((people, g) => {
      const held = sumOf(mix.map((row, b) => row[g] * byBusiness[b]));
      return held > 0 ? people / held : 0;
    });
  }
  settle();
  return mix.map((row, b) => row.map((part, g) => part * byBusiness[b] * byGroup[g]));
}

/** What the workers of each group add, by the pay they take home in each business. Farmers can't add more than farming does. */
export function addedBy(jobs, pay, added, farming, farms) {
  const shares = pay.map(() => 0);
  jobs.forEach((row, b) => {
    const bill = row.map((people, g) => people * pay[g]);
    const all = sumOf(bill);
    bill.forEach((one, g) => {
      shares[g] += all > 0 ? (added[b] * one) / all : 0;
    });
  });
  const whole = sumOf(shares);
  const most = added[farms] / sumOf(added);
  const found = shares.map(one => one / whole);
  const limited = found[farming] > most;
  const rest = (1 - most) / (1 - found[farming]);
  return { limited, before: found[farming], shares: limited ? found.map((one, g) => (g === farming ? most : one * rest)) : found };
}

/** The mean of countries, each counted by its workers. */
export function meanBy(rows) {
  const used = rows.filter(({ value, weight }) => Number.isFinite(value) && weight > 0);
  return { mean: sumOf(used.map(({ value, weight }) => value * weight)) / sumOf(used.map(({ weight }) => weight)), count: used.length };
}
