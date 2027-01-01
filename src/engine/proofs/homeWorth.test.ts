import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { join } from 'node:path';
import { factOf } from '../../contract';
import { openProofs } from './cases';
import { worthOf, type HomeFacts, type Outlook } from '../model/homeWorth';
import { random } from '../random';

const STILL: Outlook = { rent: 1, rentLasts: 0, rate: () => 0, rateBack: 0 };
const SEEDS = Array.from({ length: 200 }, (_, k) => k + 1);
/** Homes and an outlook as they could be: net yields from 1% to 9%, rents from half to one and a half, rates up to 4 points away. */
function drawn(seed: number): { facts: HomeFacts; outlook: Outlook; away: number; months: number } {
  const next = random(seed);
  const upkeep = 0.015 * next();
  const facts = { rentYield: upkeep + 0.01 + 0.08 * next(), upkeep };
  const [away, months] = [0.08 * (next() - 0.5), Math.floor(240 * next())];
  const rate = (ahead: number): number => (ahead < months ? away * (1 - ahead / months) : 0);
  const outlook = {
    rent: 0.5 + next(),
    rentLasts: Math.floor(360 * next()),
    rate,
    rateBack: months,
  };
  return { facts, outlook, away, months };
}

describe('what a home is worth', () => {
  it('HW1 without a shock the price stays, however far people look', () => {
    for (const seed of SEEDS) {
      const { facts } = drawn(seed);
      const worth = worthOf(facts, { ...STILL, rentLasts: 600, rateBack: 900 });
      expect(Math.abs(worth - 1), `seed ${seed}`).toBeLessThan(1e-11);
    }
  });

  it('HW2 rents that change for good move the price by as much, and by more where upkeep takes a part of the rent', () => {
    for (const seed of SEEDS) {
      const { facts, outlook } = drawn(seed);
      const { rentYield, upkeep } = facts;
      const worth = worthOf(facts, { ...STILL, rent: outlook.rent, rentLasts: 36_000 });
      const whole = Math.max(0, 1 + ((outlook.rent - 1) * rentYield) / (rentYield - upkeep));
      expect(Math.abs(worth - whole), `seed ${seed}`).toBeLessThan(1e-9);
    }
  });

  it('HW3 rents that change for a time move the price by no more than the rents that are missed or gained', () => {
    for (const seed of SEEDS) {
      const { facts, outlook } = drawn(seed);
      const { rent, rentLasts } = outlook;
      const moved = worthOf(facts, { ...STILL, rent, rentLasts }) - 1;
      const missed = ((rent - 1) * facts.rentYield * rentLasts) / 12;
      expect(Math.abs(moved), `seed ${seed}`).toBeLessThanOrEqual(Math.abs(missed) + 1e-12);
      expect(moved * missed, `seed ${seed}`).toBeGreaterThanOrEqual(0);
    }
  });

  it('HW4 a rate that is away for a time moves the price the other way, by no more than all its months together', () => {
    for (const seed of SEEDS) {
      const { facts, outlook, away, months } = drawn(seed);
      const worth = worthOf(facts, { ...outlook, rent: 1, rentLasts: 0 });
      let sum = 0;
      for (let ahead = 0; ahead < months; ahead++) {
        sum += Math.log(1 + outlook.rate(ahead) / 12);
      }
      const furthest = Math.exp(-sum);
      const [low, high] = away > 0 ? [furthest, 1] : [1, furthest];
      expect(worth, `seed ${seed}`).toBeGreaterThanOrEqual(low - 1e-11);
      expect(worth, `seed ${seed}`).toBeLessThanOrEqual(high + 1e-11);
    }
  });

  it('HW5 nobody gains by waiting: who buys now and sells next month as expected earns what everyone asks for', () => {
    for (const seed of SEEDS) {
      const { facts, outlook } = drawn(seed);
      const { rent, rentLasts, rate, rateBack } = outlook;
      const later = {
        rent,
        rentLasts: Math.max(0, rentLasts - 1),
        rate: (k: number) => rate(k + 1),
        rateBack: Math.max(0, rateBack - 1),
      };
      const [now, next] = [worthOf(facts, outlook), worthOf(facts, later)];
      if (now > 0 && next > 0) {
        const { rentYield, upkeep } = facts;
        const earned = next - now + (rentYield * (rentLasts > 0 ? rent : 1) - upkeep) / 12;
        expect(earned, `seed ${seed}`).toBeCloseTo((now * (rentYield - upkeep + rate(0))) / 12, 10);
      }
    }
  });

  it('HW6 in countries with all three facts a home brings more than its upkeep and its tax', async () => {
    const { library, places } = openProofs(path =>
      Promise.resolve(
        JSON.parse(
          readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
        ) as unknown,
      ),
    );
    let tested = 0;
    for (const iso of await places()) {
      const country = await library.country(iso);
      const rent = factOf(country, 'home_rent_yield')?.value;
      const upkeep = factOf(country, 'home_upkeep_share')?.value;
      const tax = factOf(country, 'home_tax_share')?.value;
      if (rent !== undefined && upkeep !== undefined && tax !== undefined) {
        tested++;
        expect(rent - upkeep - tax, iso).toBeGreaterThan(0);
      }
    }
    expect(tested).toBeGreaterThan(0);
  });
});
