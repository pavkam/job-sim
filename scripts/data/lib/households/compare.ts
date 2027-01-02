/** Sensitivity to survey choice. All inputs to one estimate belong to a single edition. */
import { KINDS, usable, type Cell, type Edition } from './surveys.ts';

const keys = Object.keys(KINDS) as (keyof typeof KINDS)[];
const probability = (cell?: Cell) =>
  cell && Number.isFinite(cell.value) && cell.value >= 0 && cell.value <= 1
    ? cell.value
    : undefined;
const required = ['women|K', 'men|K', 'women|C', 'men|C', ...keys.map(k => 'all|' + k)];

/** Complete for national estimates. A withheld sex-specific cell can still be missing. */
export function complete(one: Edition) {
  return (
    usable(one) &&
    ['TOTAL', ...keys].every(
      k => Number.isFinite(one.people[k]?.value) && one.people[k]!.value > 0,
    ) &&
    required.every(k => probability(one.atWork[k]) !== undefined)
  );
}

export function nationalShares(one: Edition) {
  if (!complete(one)) {
    throw new Error('Incomplete household survey ' + one.iso3 + ' ' + one.survey + ' ' + one.year);
  }
  const numbers: Record<string, number | undefined> = {};
  const size = keys.reduce((sum, k) => sum + one.people[k]!.value, 0);
  let workers = 0,
    supported = 0;
  for (const k of keys) {
    const count = one.people[k]!.value;
    const rate = one.atWork['all|' + k]!.value;
    const women = probability(one.atWork['women|' + k]);
    const men = probability(one.atWork['men|' + k]);
    numbers[KINDS[k]] = count / size;
    numbers['women|' + KINDS[k]] = women;
    numbers['men|' + KINDS[k]] = men;
    const atWork = count * rate;
    workers += atWork;
    if (k === 'C' || k === 'K') {
      // Assuming independence between partners, both at work divided by workers in the pair.
      supported += (atWork * 2 * women! * men!) / (women! + men!);
    } else if (k === 'E') {
      supported += atWork * rate;
    }
  }
  if (!(workers > 0)) {
    throw new Error('No workers in the survey');
  }
  numbers.other_earner_share = supported / workers;
  return numbers;
}

export function changesOf(selected: Edition, earlier: Edition) {
  if (selected.iso3 !== earlier.iso3 || selected.year <= earlier.year) {
    throw new Error('Need the same country and an earlier year');
  }
  const current = nationalShares(selected),
    previous = nationalShares(earlier);
  return Object.entries(current).map(([field, now]) => {
    const before = previous[field];
    return {
      field,
      now,
      before,
      points: now === undefined || before === undefined ? undefined : 100 * (now - before),
    };
  });
}

/** Use the last prior complete year. The biggest earlier sample, which triggered the warning, can differ. */
export function alternatives(all: readonly Edition[], selected: Edition) {
  const earlier = all
    .filter(row => row.iso3 === selected.iso3 && row.year < selected.year && complete(row))
    .sort((a, b) => b.year - a.year || b.survey.localeCompare(a.survey));
  const prior = earlier[0];
  const largest = earlier.toSorted((a, b) => b.people.TOTAL!.value - a.people.TOTAL!.value)[0];
  return { prior, largest };
}
