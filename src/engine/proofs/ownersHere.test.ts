/** What people spend who aren't short of money when the rate moves, in whole runs of real countries. Equations: docs/model/equations.md. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type Country, type IndicatorId, type Run } from '../../contract';
import { ownersOf } from '../model/ownersHere';
import { beginOwnersSpend } from '../model/ownersSpend';
import type { NewRules } from '../model/simulation';
import { aiStory, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, runOf, heldAt } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const WITHOUT: NewRules = { rate: 'comes back', interest: 'from who pays to who gets it' };
const RULES: NewRules = { ...WITHOUT, owners: 'bonds run for years' };
const COUNTRIES = ['BRA', 'TUR', 'USA', 'DEU', 'FIN', 'ESP'];
const MOVES = 0.35;

const spentByRate = ({ metrics: { consumption } }: Run, month: number): number =>
  consumption.causes.find(({ id }) => id === 'rate')!.values[month]!;
const without = (country: Country, missing: IndicatorId): Country => ({
  ...country,
  facts: Object.fromEntries(
    Object.entries(country.facts).filter(([key]) => key.split(':')[0] !== missing),
  ),
});
/** The same country with other values. */
const withValues = (country: Country, values: Readonly<Record<string, number>>): Country => ({
  ...country,
  facts: {
    ...country.facts,
    ...Object.fromEntries(
      Object.entries(values).map(([key, value]) => [
        key,
        { ...country.facts.household_wealth!, value },
      ]),
    ),
  },
});
/** Every country with all the facts. */
const known = async (): Promise<Country[]> => {
  const all = await Promise.all((await places()).map(where => library.country(where)));
  return all.filter(country => 'setup' in ownersOf(country, MOVES, 'bonds run for years'));
};

describe('what people spend who own something, in a run', () => {
  it('OW10 while nothing happens nobody spends more or less, in every country with the facts', async () => {
    const countries = await known();
    expect(countries.length).toBeGreaterThan(20);
    for (const country of countries) {
      const run = await runOf(emptyScenario(country.iso3, 2027, 2029), country, RULES);
      const gdp = run.metrics.gdp.baseline;
      for (const more of run.ownersMoved!.spending) {
        expect(Math.abs(more / gdp), country.iso3).toBeLessThan(1e-12);
      }
    }
  });

  // Accounting: what they spend is taken from an income that is the same that month, so the rest of it is saved.
  it('OW11 in the first month that the rate moves, pay and benefits are as without the rule, and spending differs by just its dollars', async () => {
    for (const where of COUNTRIES) {
      const country = await library.country(where);
      const [plain, ruled] = [
        await heldAt(country, 0.01, WITHOUT, 1),
        await heldAt(country, 0.01, RULES, 1),
      ];
      const month = ruled.ownersMoved!.spending.findIndex(more => more !== 0);
      expect(month, where).toBeGreaterThan(0);
      const gdp = plain.metrics.gdp.baseline;
      for (const id of ['labourIncome', 'welfareCost'] as const) {
        expect(ruled.metrics[id].values[month], `${where} ${id}`).toBe(
          plain.metrics[id].values[month],
        );
      }
      const more = spentByRate(ruled, month) - spentByRate(plain, month);
      expect(more / gdp, where).toBeCloseTo(ruled.ownersMoved!.spending[month]! / gdp, 12);
    }
  });

  it('OW12 where a fact is missing the rate moves nothing that owners spend, the run says which, and no old rule steps in', async () => {
    const country = without(await library.country('BRA'), 'wealth_by_asset');
    const [plain, ruled] = [
      await heldAt(country, 0.01, WITHOUT, 2),
      await heldAt(country, 0.01, RULES, 2),
    ];
    expect(ruled.ownersMoved!.missing).toEqual(['wealth_by_asset']);
    expect(ruled.metrics.consumption.values).toEqual(plain.metrics.consumption.values);
  });

  // Theory: owners who ask for nothing for ever would pay any price. Nobody can believe in a rate that brings that about.
  it('OW13 where the rate comes back what people own always has a worth, in every country, also when work goes for good', async () => {
    for (const country of await known()) {
      const run = await runOf(aiStory(country.iso3), country, RULES);
      expect(run.ownersMoved!.missing, country.iso3).toEqual([]);
    }
  });

  it('OW14 how far people look ahead, for their own life or that of their children too, moves GDP by less than 0.1%', async () => {
    for (const where of COUNTRIES) {
      const country = await library.country(where);
      const years = factOf(country, 'years_left_at_middle_age')!;
      const longer: Country = {
        ...country,
        facts: { ...country.facts, years_left_at_middle_age: { ...years, value: 2 * years.value } },
      };
      const [near, far] = [
        await runOf(aiStory(where), country, RULES),
        await runOf(aiStory(where), longer, RULES),
      ];
      const gdp = near.metrics.gdp.baseline;
      const most = near.metrics.gdp.values.reduce(
        (worst, value, m) => Math.max(worst, Math.abs(value - far.metrics.gdp.values[m]!)),
        0,
      );
      expect(most / gdp, where).toBeLessThan(0.001);
    }
  });

  it('OW15 without the path of the rate, or with the old line still on, the run stops', async () => {
    const quiet = emptyScenario('USA', 2027, 2028);
    await expect(
      runOf(quiet, undefined, { rate: 'comes back', owners: 'bonds run for years' }),
    ).rejects.toThrow('interest');
    await expect(runOf(quiet, undefined, { owners: 'bonds run for years' })).rejects.toThrow(
      'rate',
    );
  });

  // Accounting: whatever somebody goes on spending is paid for by what they own and by what still comes in.
  it('OW19 what owners have and what still comes in pay for just what they spend, and where they would own more than that the run stops', async () => {
    for (const country of await known()) {
      const owners = ownersOf(country, MOVES, 'bonds run for years');
      if (!('setup' in owners)) {
        throw new Error(`${country.iso3} lacks a fact`);
      }
      const { owned, asked } = owners.setup;
      const spend = owners.part * factOf(country, 'household_consumption')!.value;
      const paid = owned.reduce((sum, { amount0 }) => sum + amount0, 0) * asked;
      expect(paid, country.iso3).toBeCloseTo(spend, 9);
      const stillToCome = owned.at(-1)!;
      expect(stillToCome.years, country.iso3).toBe(Infinity);
      expect(stillToCome.amount0, country.iso3).toBeGreaterThanOrEqual(0);
    }
    const country = await library.country('USA');
    const wealth = factOf(country, 'household_wealth')!;
    const richer = {
      ...country,
      facts: { ...country.facts, household_wealth: { ...wealth, value: 3 * wealth.value } },
    };
    expect(() => ownersOf(richer, MOVES, 'bonds run for years')).toThrow('USA');
  });

  // Accounting: whoever owes a loan at the rate of the day and has as much more in the bank pays and gets the same interest.
  it('OW20 a loan at the rate of the day and as much more in the bank change nothing that they spend, however the rate moves', async () => {
    const paths = [-0.03, -0.01, 0.02].flatMap(moved =>
      [2, 10, Infinity].map(years => ({
        rateMoved: (ahead: number): number => (ahead <= years ? moved : (moved * years) / ahead),
        inflationMoved: () => 0,
      })),
    );
    for (const known0 of await known()) {
      const country = withValues(without(known0, 'loans_in_foreign_currency_by_borrower'), {
        mortgage_debt: 0,
        consumer_debt: 0,
      });
      const of = (id: IndicatorId): number => factOf(country, id)!.value;
      const owed = 0.4;
      const wealth = of('household_wealth');
      const more = owed / (1 - of('short_of_money_part_of_wealth'));
      const kinds = Object.keys(country.facts).filter(key => key.startsWith('wealth_by_asset:'));
      const both = withValues(country, {
        mortgage_debt: owed,
        home_loans_owed_moving_rate: 1,
        short_of_money_owe_home_loans: 0,
        household_wealth: wealth + more,
        ...Object.fromEntries(
          kinds.map(key => [
            key,
            (country.facts[key]!.value * wealth + (key.endsWith(':deposits') ? more : 0)) /
              (wealth + more),
          ]),
        ),
      });
      const [neither, withBoth] = [country, both].map(one => {
        const owners = ownersOf(one, MOVES, 'bonds run for years');
        if (!('setup' in owners)) {
          throw new Error(`${country.iso3} lacks a fact`);
        }
        return beginOwnersSpend(owners.setup);
      });
      for (const path of paths) {
        expect(withBoth!(path).spending, country.iso3).toBeCloseTo(neither!(path).spending, 12);
      }
    }
  });

  // Law: whoever has such a loan pays the same for it whatever the bank does, so there is nothing to win or to lose.
  it('OW21 a loan whose rate the law sets changes nothing in how they answer the bank', async () => {
    for (const known0 of await known()) {
      const country = withValues(known0, {
        household_loans_moving_rate: 0,
        home_loans_owed_moving_rate: 0,
        home_loans_set_anew: 0.3,
        household_loans_set_anew: 0.3,
        home_loans_rate_by_law: 1,
        short_of_money_owe_home_loans: 0,
      });
      const spends = [0, 0.4].map(mortgage_debt => {
        const owners = ownersOf(
          withValues(country, { mortgage_debt }),
          MOVES,
          'bonds run for years',
        );
        if (!('setup' in owners)) {
          throw new Error(`${country.iso3} lacks a fact`);
        }
        const spendsWith = beginOwnersSpend(owners.setup);
        return spendsWith({ rateMoved: () => -0.02, inflationMoved: () => 0 }).spending;
      });
      expect(spends[1], country.iso3).toBeCloseTo(spends[0]!, 12);
    }
  });
});

describe('owners as indirect borrowers', () => {
  it('a dollar of company debt and a dollar lent to it cancel, as do an equal public bond and future tax bill', async () => {
    const usa = without(await library.country('USA'), 'loans_in_foreign_currency_by_borrower');
    const base = withValues(without(usa, 'state_debt_in_currency'), {
      bank_loans_companies: 0,
      company_loans_moving_rate: 1,
      company_loans_rate_by_law: 0,
      profit_owned_abroad: 0,
      short_of_money_part_of_wealth: 0,
      short_of_money_part_of_income: 0,
      public_debt: 0,
      state_debt_floating: 1,
      'state_debt_in_currency:USD': 1,
    });
    const loan = 0.2;
    const wealth = factOf(base, 'household_wealth')!.value;
    const add = Object.fromEntries(
      Object.keys(base.facts)
        .filter(k => k.startsWith('wealth_by_asset:'))
        .map(k => [
          k,
          (base.facts[k]!.value * wealth + (k.endsWith(':deposits') ? loan : 0)) / (wealth + loan),
        ]),
    );
    const withDeposit = withValues(base, { ...add, household_wealth: wealth + loan });
    const plans = [
      base,
      withValues(withDeposit, { bank_loans_companies: loan }),
      withValues(withDeposit, { public_debt: loan }),
    ].map(one => {
      const result = ownersOf(one, MOVES, 'bonds run for years', 'companies and taxpayers');
      if (!('setup' in result)) {
        throw new Error(result.missing.join(','));
      }
      return beginOwnersSpend(result.setup);
    });
    for (const direction of [-0.02, 0.02]) {
      const spending = plans.map(
        plan =>
          plan({ rateMoved: years => direction / (1 + years), inflationMoved: () => 0 }).spending,
      );
      expect(spending[1]).toBeCloseTo(spending[0]!, 12);
      expect(spending[2]).toBeCloseTo(spending[0]!, 12);
    }
  });
  it('reaches spending once through value, without adding interest receipts a second time', async () => {
    const scenario = aiStory('USA');
    const off = await runOf(scenario, undefined, RULES);
    const on = await runOf(scenario, undefined, { ...RULES, borrowers: 'companies and taxpayers' });
    expect(on.ownersMoved!.missing).toEqual([]);
    expect(on.ownersMoved!.spending).not.toEqual(off.ownersMoved!.spending);
    await expect(runOf(scenario, undefined, { borrowers: 'companies' })).rejects.toThrow('owners');
  });
});
