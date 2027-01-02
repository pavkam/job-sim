// The annual importer and partial updates must use the same donor pool,
// units (percentage points) and out-of-sample error calculation.
import { median } from './fill.mjs';
/** A loan rate of an earlier year is old: central banks have moved since. */
export const FRESH = 2024;
/** Fewer countries of an income level than this say nothing. */
const ENOUGH = 4;

const tenth = (list, part) => [...list].sort((a, b) => a - b)[Math.floor(list.length * part)];
export const score = tried => {
  const points = key => tried.map(one => Math.abs(one[key] - one.true));
  const part = tried.map(one => Math.abs(one.guess / one.true - 1));
  return {
    count: tried.length,
    middle: median(points('guess')),
    most: tenth(points('guess'), 0.9),
    instead: median(points('left')),
    within: Math.min(0.9, tenth(part, 0.8)),
  };
};

const p1 = value => value.toFixed(1);
export const words = one =>
  `half were off by less than ${p1(one.middle)} percentage points and nine in ten by less than ${p1(one.most)}`;

export function comparison(loan, policy, level) {
  const percent = row => 100 * Number(row.value);
  /** Countries that publish a rate of these years, and by how much it stands above the central bank's. */
  const known = [...loan.values()]
    .filter(row => row.quality === 'measured' && Number(row.year) >= FRESH && policy.has(row.iso3))
    .map(row => ({
      iso3: row.iso3,
      rate: percent(row),
      bank: percent(policy.get(row.iso3)),
      gap: percent(row) - percent(policy.get(row.iso3)),
    }));
  /** The usual gap of a country's income level, without the country itself. */
  function usual(iso3) {
    const others = known.filter(one => one.iso3 !== iso3);
    const like = others.filter(one => level.get(one.iso3) === level.get(iso3));
    const from = like.length >= ENOUGH ? like : others;
    return { gap: median(from.map(one => one.gap)), count: from.length };
  }

  const triedUsual = known.map(one => ({
    guess: one.bank + usual(one.iso3).gap,
    left: median(
      known
        .filter(other => other !== one && level.get(other.iso3) === level.get(one.iso3))
        .map(other => other.rate),
    ),
    true: one.rate,
  }));

  const usualScore = score(triedUsual);
  const method = {
    method_id: 'm_loan_rate_usual_gap',
    title: 'What companies pay for a loan, from the usual gap',
    explanation: `No recent rate is published, or no central bank rate of that year could be read. So we take the central bank’s rate of today and add the middle gap between both rates in countries with the same income level. In poorer countries banks ask for more on top.\n\nHow far off it can be\nWe tried it on ${usualScore.count} countries whose rate is known: ${words(usualScore)}. The middle rate of the income level, which we used before, was off by ${p1(usualScore.instead)} points in the middle.`,
    formula: 'rate = central bank rate now + middle gap of countries with the same income level',
    inputs: 'policy_rate|lending_rate_companies',
  };
  return { usual, usualScore, method };
}
