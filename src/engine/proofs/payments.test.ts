import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf, type Country } from '../../contract';
import { lendingOf } from '../accounts';
import { beginInWorld, linkCountries } from '../links';
import { sumOf } from '../model/numbers';
import { beginRun } from '../model/run';
import type { Abroad, NewRules } from '../model/simulation';
import { linkPayments } from '../payments';
import { TAXONOMY } from '../taxonomy';
import { aiStory, openProofs } from './cases';

const { library, places } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
const peers = ['IRL', 'USA', 'NLD', 'LUX', 'SGP', 'DEU'];
const selected = () => Promise.all(peers.map(iso => library.country(iso)));
const both = { profits: 'by owner and shares', interest: 'by lender' } as const;

describe('payments to owners and lenders abroad', () => {
  it('uses the ultimate owners for Irish controlled companies and distinguishes small holdings', async () => {
    const countries = await selected();
    const direct = linkPayments(countries, { profits: 'by owner' }).profits!;
    const split = linkPayments(countries, both).profits!;
    const sent = [100, 0, 0, 0, 0, 0];
    expect(direct.pass(sent)[1]).toBeCloseTo(82.25, 8);
    expect(split.pass(sent)[1]).not.toBeCloseTo(82.25, 3);
    expect(split.recipients[0]!.basis).toContain('income paid abroad');
    expect(split.recipients[4]!.basis).toContain('foreign holdings');
    expect(direct.recipients[4]!.known).toBe(0);
    expect(split.recipients[4]!.known).toBeGreaterThan(0);
    expect(direct.recipients[0]!.to.find(one => one.iso3 === 'USA')!.reported).toBeCloseTo(
      0.8225,
      8,
    );
  });
  it('each dollar from every country goes out once and never returns to the sender, also for a loss', async () => {
    const countries = await Promise.all((await places()).map(iso => library.country(iso)));
    const { profits, interest } = linkPayments(countries, both);
    for (const route of [
      profits!,
      interest!,
      linkPayments(countries, { profits: 'by owner' }).profits!,
    ]) {
      const sent = countries.map((_, i) => (i % 2 ? -i : i));
      expect(sumOf(route.pass(sent))).toBeCloseTo(sumOf(sent), 7);
      route.recipients.forEach(({ known, to }, i) => {
        expect(known).toBeGreaterThanOrEqual(0);
        expect(known).toBeLessThanOrEqual(1);
        expect(sumOf(to.map(one => one.share))).toBeCloseTo(1, 11);
        expect(to.some(one => one.iso3 === countries[i]!.iso3)).toBe(false);
      });
    }
  });
  it('delivers changes only in the following month, balances both countries and replays one country exactly', async () => {
    const countries = await selected();
    const effects = await library.effects();
    const months = 36;
    const start = (payments?: NewRules['payments']) => (country: Country, abroad: Abroad) =>
      beginRun(country, aiStory(country.iso3), effects, TAXONOMY, abroad, {
        newRules: { ...(payments && { payments }) },
      });
    const world = linkCountries(countries, months, start(both));
    const old = linkCountries(countries, months, start());
    let profits = 0;
    let interest = 0;
    for (let m = 1; m <= months; m++) {
      world.step(m);
      old.step(m);
      const received = world.abroad.map(one => one.interestReceived![m]!);
      expect(sumOf(received)).toBeCloseTo(interest, 2);
      expect(sumOf(world.abroad.map(one => one.profitsReceived![m]!))).toBeCloseTo(profits, 2);
      interest = sumOf(world.running.map(one => one.interestSent!()));
      profits = sumOf(world.running.map(one => one.profitsSent()));
    }
    expect(Math.abs(interest)).toBeGreaterThan(1);
    expect(Math.abs(profits)).toBeGreaterThan(1);
    const replay = beginInWorld('IRL', world.keep(), start(both));
    for (let m = 1; m <= months; m++) {
      replay.step(m);
    }
    const again = replay.run.finish(months);
    const irl = world.running[0]!.finish(months);
    expect(again.metrics.consumption.values).toEqual(irl.metrics.consumption.values);
    expect(again.recipients).toEqual(irl.recipients);
    for (const [i, country] of countries.entries()) {
      const run = world.running[i]!.finish(months);
      const previous = old.running[i]!.finish(months);
      expect(previous.recipients).toBeUndefined();
      expect(run.recipients!.profits!.known).toBeGreaterThan(0);
      expect(run.metrics.consumption.values.at(-1)).not.toBe(
        previous.metrics.consumption.values.at(-1),
      );
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      for (let m = 1; m <= months; m++) {
        const { households, state, abroad, nobodyGets } = lendingOf(run, m, bought);
        expect(Math.abs(nobodyGets.interest) / run.metrics.gdp.baseline).toBeLessThan(1e-10);
        expect(Math.abs(households + state - abroad) / run.metrics.gdp.baseline).toBeLessThan(1e-9);
        expect(run.metrics.interestHere.causes.find(one => one.id === 'abroad')!.values[m]).toBe(
          world.abroad[i]!.interestReceived![m],
        );
      }
    }
  });
});
