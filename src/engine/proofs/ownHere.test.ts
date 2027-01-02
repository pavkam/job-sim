/**
 * What people own against what they want to own, in a run (ownHere.ts): the limits that were written before the first run. The rule alone is
 * in ownBook.test.ts, what each country wants to own in wantsToOwn.test.ts. See docs/model/lasting-shortage.md.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  METRIC_IDS,
  type Country,
  type MetricId,
  type Run,
  type Scenario,
} from '../../contract';
import { leftForOwners, lendingOf } from '../accounts';
import type { Book } from '../model/book';
import { readEffects } from '../model/effects';
import { beginOwnHere } from '../model/ownHere';
import { simulate } from '../model/run';
import type { NewRules } from '../model/simulation';
import { wantsLack } from '../model/wantsToOwn';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** Rich and not, with a money of their own and in a union, whose companies belong to people abroad and not. */
const PLACES = ['USA', 'DEU', 'BRA', 'IND', 'IRL', 'JPN'] as const;
const WAYS = NEW_RULES.flatMap(rules =>
  (['as surveys say', 'to who owns'] as const).flatMap(wants =>
    ([undefined, 'late'] as const).map(state => ({
      name: `profit goes ${wants}, the rate ${rules.rate}, the state answers: ${state}`,
      rules: { ...rules, wants, ...(state && { state }) } satisfies NewRules,
    })),
  ),
).concat(
  // Only where companies hire do they know that orders end, and with them who earns on those (comesOnce.ts).
  NEW_RULES.map(rules => ({
    name: `companies hire for customers, the rate ${rules.rate}`,
    rules: { ...rules, hiring: 'where customers wait', wants: 'as surveys say' } satisfies NewRules,
  })),
);
/** 2% of all jobs go in each of three years, and all that they made is still made. */
const losing = (where: string): Scenario => {
  const quiet = emptyScenario(where, 2027, 2046);
  return {
    ...quiet,
    outputKept: 1,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 3 ? 0.02 : 0)),
    })),
  };
};
const runOf = async (scenario: Scenario, newRules: NewRules): Promise<[Run, Country]> => {
  const country = await library.country(scenario.where);
  const probe = { alone: true, newRules };
  const effects = await library.effects();
  return [simulate(country, scenario, effects, TAXONOMY, undefined, undefined, probe), country];
};

/** The part of the capital of companies that they replace in a year at the start, from the facts of the country: what they invest over what is there. */
function replacedAYear(country: Country, records: Parameters<typeof readEffects>[0]): number {
  const { sectors } = prepare(country, readEffects(records, country), TAXONOMY);
  const each = TAXONOMY.sectors.map(
    ({ id }, s) =>
      sectors.valueAdded[s]! * (factOf(country, 'capital_per_value_added', id)?.value ?? 0),
  );
  const state = TAXONOMY.sectors.findIndex(({ id }) => id === 'public_admin');
  const ofCompanies = 1 - each[state]! / each.reduce((sum, one) => sum + one, 0);
  const byState = Math.max(
    0,
    factOf(country, 'state_investment_share_gdp')!.value - sectors.building[3]!,
  );
  return (
    (sectors.invested - byState) / (factOf(country, 'business_capital_to_gdp')!.value * ofCompanies)
  );
}

describe('what people own against what they want to own, in a run (1658)', () => {
  it.each(WAYS)(
    'OH1 without a shock nobody puts aside more, and all is as without the rule: $name',
    async ({ rules }) => {
      for (const where of PLACES) {
        const quiet = emptyScenario(where, 2027, 2036);
        const [[run], [without]] = await Promise.all([
          runOf(quiet, rules),
          runOf(quiet, { ...rules, wants: undefined }),
        ]);
        expect(
          run.owned!.owned.every(own => own === 0),
          where,
        ).toBe(true);
        for (const id of METRIC_IDS) {
          expect(run.metrics[id].values, `${where}, ${id}`).toEqual(without.metrics[id].values);
        }
      }
    },
  );

  // Accounting: what somebody owns stands there or is owed by somebody. The right side is read from the books of the run alone: what was built and is
  // still there, what the state borrowed, what other countries paid, less what the state paid for things that nobody in a run gets.
  it.each(WAYS)(
    'OH2 what people own more was built or is owed, in every month: $name',
    async one => {
      for (const where of PLACES) {
        const [run, country] = await runOf(losing(where), one.rules);
        const effects = await library.effects();
        const fact = (id: Parameters<typeof factOf>[1]): number => factOf(country, id)?.value ?? 0;
        const { owned, inCompanies, inHomes, byState } = run.owned!;
        const gdp = run.metrics.gdp.baseline;
        const change = (id: MetricId, m: number): number =>
          run.metrics[id].values[m]! - run.metrics[id].baseline;
        const bought = { state: fact('government_consumption'), exports: fact('exports') };
        const replaced = replacedAYear(country, effects);
        const grows = one.rules.state ? fact('trend_growth_real') : 0;
        const wears = 1 - 1 / ((1 + fact('inflation_expected')) * (1 + grows));
        for (let m = 1; m <= run.months; m++) {
          const { state, abroad, nobodyGets } = lendingOf(run, m, bought);
          const nobody = Object.values(nobodyGets).reduce((sum, part) => sum + part, 0);
          const builtByCompanies = 12 * (inCompanies[m]! - inCompanies[m - 1]!);
          const builtHomes = 12 * (inHomes[m]! - inHomes[m - 1]!);
          const homes = run.metrics.investment.causes.find(({ id }) => id === 'homes')!.values[m]!;
          // What stands in homes is what was built less what wore out of it.
          const standing =
            builtHomes - (homes - (fact('dwellings_wear') + grows) * inHomes[m - 1]!);
          expect(Math.abs(standing) / gdp, `${where}, homes, month ${m}`).toBeLessThan(1e-9);
          const upkeep = replaced * inCompanies[m - 1]!;
          const added = builtByCompanies - (change('investment', m) - homes - upkeep);
          expect(Math.abs(added) / gdp, `${where}, companies, month ${m}`).toBeLessThan(1e-9);
          const ofOwnersAbroad = fact('profit_owned_abroad') * (leftForOwners(run, m) - upkeep);
          // Growth is taken once from everything: from what stands there in what it needs to stay, from the rest here.
          const claims = owned[m - 1]! - byState[m]! - inCompanies[m - 1]! - inHomes[m - 1]!;
          const worn = wears * byState[m]! + grows * claims;
          const right =
            builtByCompanies + builtHomes + abroad - state - nobody - ofOwnersAbroad - worn;
          const left = 12 * (owned[m]! - owned[m - 1]!);
          expect(
            Math.abs(left - right) / gdp,
            `${where}, month ${m}: ${left / gdp} ${right / gdp}`,
          ).toBeLessThan(1e-9);
        }
      }
    },
  );

  // Nothing is filled inside the engine: where research has no fact, the rule says which one and today's rule stays.
  it('OH3 a country whose wants nobody knows names what is missing', async () => {
    const all = await library.all();
    const without = all.filter(country => wantsLack(country).length > 0);
    const covered = all.filter(country => wantsLack(country).length === 0);
    // Each new estimate supplies a total only. The rule must still reject every missing total.
    expect(covered.map(c => c.iso3)).toEqual(
      all.filter(c => factOf(c, 'household_wealth') !== undefined).map(c => c.iso3),
    );
    const withComposition = covered.filter(c =>
      Object.keys(c.facts).some(k => k.startsWith('wealth_by_asset:')),
    );
    expect(withComposition).toHaveLength(48);
    expect(
      covered
        .filter(c => !withComposition.includes(c))
        .map(c => c.iso3)
        .sort(),
    ).toEqual('ALB ARE CHN CRI HKG KAZ MKD MUS MYS SAU THA'.split(' '));
    const country = without[0]!;
    const lack = wantsLack(country)[0]!;
    await expect(
      runOf(emptyScenario(country.iso3, 2027, 2028), { ...NEW_RULES[0], wants: 'as surveys say' }),
    ).rejects.toThrow(String(lack));
  });

  // Accounting: who builds once and from then on earns and invests just what that needs to stay owns what was built, with growth counted or not.
  it.each([
    ['companies', 0],
    ['companies', 0.03],
    ['homes', 0],
    ['homes', 0.03],
  ] as const)(
    'OH4 what was built once and is kept up stays owned: %s, growth %d',
    (where, grows) => {
      const wear = 0.05;
      const months = 120;
      const book = beginOwnHere({
        perOwned: 0,
        grows,
        months,
        abroad: 0,
        fromAbroad: undefined,
        homesWear: wear,
      });
      const built = 12;
      // Built in the first month. What stands there is 1 from then on, and takes its wear and its growth a year.
      const invested = (month: number): number => (month === 1 ? built : wear + grows);
      for (let month = 1; month <= months; month++) {
        const moved: Partial<Record<string, number>> = {
          profits: invested(month),
          investment: invested(month),
        };
        const of = {
          change: (id: string) => moved[id] ?? 0,
          part: (id: string, cause: string) =>
            where === 'homes' && id === 'investment' && cause === 'homes' ? invested(month) : 0,
        } as unknown as Book;
        book.close(of, month, wear + grows, { owed: 0, worn: 0 });
      }
      for (const month of [1, 2, 60, months]) {
        expect(book.run.owned[month], `month ${month}`).toBeCloseTo(1, 12);
      }
    },
  );
});
