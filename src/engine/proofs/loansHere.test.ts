/** Interest on loans that are running, in whole runs of real countries. Equations: docs/model/equations.md. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type Country, type IndicatorId, type Run } from '../../contract';
import { calmingOf } from '../model/calming';
import { referenceSchedule } from '../model/referenceRate';
import { loansOf } from '../model/loansHere';
import type { NewRules } from '../model/simulation';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, runOf, heldAt } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const RULES: NewRules = { rate: 'stays', interest: 'from who pays to who gets it' };
const COUNTRIES = ['BRA', 'TUR', 'USA', 'DEU', 'FIN', 'ESP'];
const POINT = 0.01;

const paidIn = ({ interestMoved }: Run, month: number): number =>
  (interestMoved!.paid.households?.[month] ?? 0) + (interestMoved!.paid.companies?.[month] ?? 0);
const spentByRate = ({ metrics: { consumption } }: Run, month: number): number =>
  consumption.causes.find(({ id }) => id === 'rate')!.values[month]!;
const without = (country: Country, ...missing: readonly IndicatorId[]): Country => ({
  ...country,
  facts: Object.fromEntries(
    Object.entries(country.facts).filter(([key]) => !missing.some(id => id === key)),
  ),
});

/**
 * The books of a lender of all of it, kept loan by loan: what each month signed, at which rate, and what is still owed of it. A
 * rate that is held a point higher for good is a point higher on every new loan.
 */
function booksOfLender(
  country: Country,
  run: Run,
  movement = POINT,
  borrower?: 'households' | 'companies',
): number[] {
  const usual = calmingOf(country, run.scenario.from);
  const level = run.money!.priceLevel.values;
  const rises =
    factOf(country, 'inflation_expected')?.value ?? factOf(country, 'inflation_target')?.value ?? 0;
  const books = loansOf(country, run.metrics.gdp.baseline)
    .filter(({ kind }) => !borrower || kind.owedBy === borrower)
    .map(({ kind }) => ({
      kind,
      /** Owed on loans of the start, and by month since. */
      signed: [kind.owed0 * (1 - kind.follows - kind.byLaw)],
    }));
  return Array.from({ length: run.months }, (_, k) => {
    const month = k + 1;
    const dearer =
      ((1 + (usual?.inflation(month) ?? rises)) ** (1 / 12) * level[month]!) / level[k]!;
    return books.reduce((sum, { kind, signed }) => {
      signed.forEach((owed, s) => (signed[s] = (owed / dearer) * (1 - kind.setAnew)));
      const left = signed.reduce((all, owed) => all + owed, 0);
      signed.push(kind.owed0 * (1 - kind.follows - kind.byLaw) - left);
      const ofNew = signed.slice(1).reduce((all, owed) => all + owed, 0);
      return sum + movement * (kind.owed0 * kind.follows + ofNew);
    }, 0);
  });
}

describe('interest on running loans in a run', () => {
  it('RL8 what borrowers pay more is what lenders get more, counted loan by loan from the side of the lender', async () => {
    for (const where of COUNTRIES) {
      const country = await library.country(where);
      const run = await heldAt(country, POINT, RULES);
      const gdp = run.metrics.gdp.baseline;
      booksOfLender(country, run).forEach((gets, k) => {
        const [paid, got] = [paidIn(run, k + 1), run.interestMoved!.got.lenders[k + 1]!];
        expect(got / gdp, `${where} month ${k + 1}`).toBeCloseTo(gets / gdp, 12);
        expect(paid / gdp, `${where} month ${k + 1}`).toBeCloseTo(got / gdp, 14);
      });
      expect(paidIn(run, 1), where).toBeGreaterThan(0);
    }
  });

  // Theory: who has something put aside answers to the rate itself, and nobody twice. So only the others cut, by what they pay more.
  it('RL9 only people who are short of money spend less, and none of them more than what they pay', async () => {
    const effects = await library.effects();
    const spends = effects.find(({ id, appliesTo }) => id === 'mpc_by_band' && appliesTo === 'd1')!;
    for (const where of COUNTRIES) {
      const country = await library.country(where);
      const run = await heldAt(country, POINT, RULES);
      const owedBy = (
        ['short_of_money_owe_home_loans', 'short_of_money_owe_other_loans'] as const
      ).map(id => factOf(country, id)!.value);
      for (let month = 1; month <= run.months; month++) {
        const part = -spentByRate(run, month) / run.interestMoved!.paid.households![month]!;
        expect(part, `${where} month ${month}`).toBeGreaterThanOrEqual(
          spends.default * Math.min(...owedBy) - 1e-12,
        );
        expect(part, `${where} month ${month}`).toBeLessThanOrEqual(
          spends.default * Math.max(...owedBy) + 1e-12,
        );
      }
    }
  });

  // The end that theory leaves: who has nothing put aside and pays a dollar less has a dollar more to spend.
  it('RL17 at the other end they spend all that they pay less, and still nobody else does', async () => {
    for (const where of COUNTRIES) {
      const country = await library.country(where);
      const run = await heldAt(country, -POINT, { ...RULES, shortSpend: 'all of it' });
      const owedBy = (
        ['short_of_money_owe_home_loans', 'short_of_money_owe_other_loans'] as const
      ).map(id => factOf(country, id)!.value);
      for (let month = 1; month <= run.months; month++) {
        const part = -spentByRate(run, month) / run.interestMoved!.paid.households![month]!;
        expect(part, `${where} month ${month}`).toBeGreaterThanOrEqual(Math.min(...owedBy) - 1e-12);
        expect(part, `${where} month ${month}`).toBeLessThanOrEqual(Math.max(...owedBy) + 1e-12);
      }
    }
  });

  it('RL10 where nobody knows which loans follow the bank, the rate moves no spending, and no old rule steps in', async () => {
    const country = without(
      await library.country('BRA'),
      'household_loans_moving_rate',
      'company_loans_moving_rate',
    );
    const run = await heldAt(country, POINT, RULES);
    expect(run.interestMoved!.paid).toEqual({});
    for (let month = 1; month <= run.months; month++) {
      expect(Math.abs(spentByRate(run, month)), `month ${month}`).toBe(0);
    }
  });

  it('RL11 where nobody knows how fast the others get a new rate, only loans that follow the bank count, which is less', async () => {
    const country = await library.country('BRA');
    const all = await heldAt(country, POINT, RULES);
    const nobodyKnows = without(
      country,
      'household_loans_set_anew',
      'other_household_loans_free_set_anew',
    );
    const less = await heldAt(nobodyKnows, POINT, RULES);
    for (let month = 1; month <= all.months; month++) {
      const [few, many] = [less, all].map(run => run.interestMoved!.paid.households![month]!);
      expect(few, `month ${month}`).toBeGreaterThan(0);
      expect(few, `month ${month}`).toBeLessThan(many!);
    }
  });

  it('RL12 no country owes more on its kinds of loans than its facts say, and no part lies outside 0 to 1', async () => {
    for (const where of await places()) {
      const country = await library.country(where);
      for (const { kind, byShort } of loansOf(country, 1)) {
        for (const part of [
          kind.follows,
          kind.byLaw,
          kind.follows + kind.byLaw,
          kind.setAnew,
          byShort,
        ]) {
          expect(part, where).toBeGreaterThanOrEqual(0);
          expect(part, where).toBeLessThanOrEqual(1 + 1e-12);
        }
      }
      const owed = loansOf(country, 1).reduce((sum, { kind }) => sum + kind.owed0, 0);
      const most = (['mortgage_debt', 'consumer_debt', 'bank_loans_companies'] as const).reduce(
        (sum, id) => sum + (factOf(country, id)?.value ?? 0),
        0,
      );
      expect(owed, where).toBeLessThanOrEqual(most + 1e-12);
    }
  });

  // What follows the bank is known for all that people owe. Where home loans can't be in it, the other loans hold it, and none is lost.
  it('RL15 loans with a rate by law take nothing from those that follow the bank, and a move of the bank reaches less', async () => {
    const country = await library.country('BRA');
    const facts = [
      'home_loans_rate_by_law',
      'other_household_loans_rate_by_law',
      'company_loans_rate_by_law',
    ] as const;
    const following = (one: Country): number =>
      loansOf(one, 1).reduce((sum, { kind }) => sum + kind.owed0 * kind.follows, 0);
    expect(following(country)).toBeCloseTo(following(without(country, ...facts)), 12);
    const [none, some] = [
      await heldAt(without(country, ...facts), POINT, RULES),
      await heldAt(country, POINT, RULES),
    ];
    for (const who of ['households', 'companies'] as const) {
      for (let month = 1; month <= none.months; month++) {
        const [least, most] = [some, none].map(run => run.interestMoved!.paid[who]![month]!);
        expect(least, `${who} month ${month}`).toBeGreaterThan(0);
        expect(least, `${who} month ${month}`).toBeLessThan(most!);
      }
    }
  });

  // Accounting: an average over all loans that don't follow the bank also holds those by law, which stay for many years.
  it('RL16 where it is known how soon loans that are free of the law get a new rate, theirs is taken and not the average', async () => {
    const brazil = await library.country('BRA');
    const facts = ['other_household_loans_free_set_anew', 'company_loans_free_set_anew'] as const;
    const yearsOf = (country: Country): number[] =>
      loansOf(country, 1).map(({ kind }) => kind.years);
    const [homes, ...others] = yearsOf(brazil);
    expect(others).toEqual(facts.map(id => 1 / factOf(brazil, id)!.value));
    const [homesBefore, ...before] = yearsOf(without(brazil, ...facts));
    expect(homes).toBe(homesBefore);
    others.forEach((years, k) => expect(years).toBeLessThan(before[k]!));
  });

  // The bank here sets no rate in the money of others, now or when such a loan is renewed.
  it('RL13 however long it lasts, no loan in foreign money takes the rate of the bank here', async () => {
    const asked = { households: 0, companies: 0 };
    for (const where of await places()) {
      const country = await library.country(where);
      for (const owedBy of ['households', 'companies'] as const) {
        const foreign = factOf(country, 'loans_in_foreign_currency_by_borrower', owedBy)?.value;
        const kinds = loansOf(country, 1)
          .map(({ kind }) => kind)
          .filter(kind => kind.owedBy === owedBy);
        if (foreign === undefined || kinds.length === 0) {
          continue;
        }
        const ids =
          owedBy === 'households'
            ? (['mortgage_debt', 'consumer_debt'] as const)
            : (['bank_loans_companies'] as const);
        const owed = ids.reduce((sum, id) => sum + factOf(country, id)!.value, 0);
        const moves = kinds.reduce((sum, { owed0 }) => sum + owed0, 0);
        expect(moves, `${where} ${owedBy}`).toBeLessThanOrEqual(owed * (1 - foreign) + 1e-12);
        asked[owedBy]++;
      }
    }
    expect(asked.households).toBeGreaterThan(10);
    expect(asked.companies).toBeGreaterThan(5);
  });

  it('CP4 without a path of the rate nobody can say what a new loan costs, so the run stops', async () => {
    const { interest } = RULES;
    await expect(
      runOf(emptyScenario('USA', 2027, 2028), undefined, { ...(interest && { interest }) }),
    ).rejects.toThrow('rate');
  });
});

describe('home loans at a statutory reference rate', () => {
  const move = { ...RULES, homeReference: 'by law' as const };
  it('uses the five ranges from July 2024 and matches the stated monthly and annual examples', async () => {
    const country = await library.country('BRA');
    const law = referenceSchedule(country, 2024)!;
    expect(law.share).toBe(0.961);
    expect(law.monthly(0.011854)).toBeCloseTo(0.001761, 6);
    for (const [market, tr, digits] of [
      [5, 0, 9],
      [8, 0, 9],
      [10, 0.8, 1],
      [12, 1.2, 1],
      [13.75, 2.05, 2],
      [17, 2.15, 2],
    ] as const) {
      expect(100 * law.annual(market / 100)).toBeCloseTo(tr, digits);
    }
    expect(law.monthly(0.013134)).toBeCloseTo(1.013134 / (1.005 + 0.48 * 0.013134) - 1, 12);
    expect(law.change(6, 0, -0.1)).toBe(0);
    expect(law.change(7, 0, -0.1)).toBeCloseTo(-law.annual(0.1375), 12);
    expect(law.change(8, -0.01, 0)).toBe(0);
    const facts = { ...country.facts };
    delete facts['reference_slope:s3'];
    expect(() => referenceSchedule({ ...country, facts }, 2024)).toThrow('reference_slope s3');
  });
  it('passes the movement only to the indexed share, once to households and once to lenders', async () => {
    const country = await library.country('BRA');
    for (const above of [-0.08, 0, 0.01]) {
      const now = await heldAt(country, above, move, 1);
      const gdp = now.metrics.gdp.baseline;
      const mortgage = loansOf(country, gdp)[0]!.kind;
      const initial = calmingOf(country, 2027);
      const law = referenceSchedule(country, 2027)!;
      const current = now.interestMoved!;
      // Rollover depends on inflation. Use the same price path for the rest
      // of the loans since the change in interest itself changes spending.
      const plain = booksOfLender(country, now, above, 'households');
      const firms = booksOfLender(country, now, above, 'companies');
      for (let m = 1; m <= 12; m++) {
        const change = law.change(m, initial?.usualRate(m) ?? 0, above);
        const first = current.paid.households![m]! - plain[m - 1]!;
        expect(current.paid.companies![m]! / gdp).toBeCloseTo(firms[m - 1]! / gdp, 11);
        expect(first / gdp).toBeCloseTo((change * 0.961 * mortgage.owed0) / gdp, 11);
        expect(
          (current.got.lenders[m]! - current.paid.households![m]! - current.paid.companies![m]!) /
            gdp,
        ).toBeCloseTo(0, 12);
      }
    }
    const usa = await library.country('USA');
    const before = await heldAt(usa, -0.01, RULES, 1);
    expect((await heldAt(usa, -0.01, move, 1)).interestMoved).toEqual(before.interestMoved);
    await expect(heldAt(country, -0.01, { homeReference: 'by law' })).rejects.toThrow(
      'needs interest',
    );
  }, 30000);
});
