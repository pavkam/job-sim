/**
 * Whom the companies of a country let go, through a run (../model/hiringNow.ts, ../model/lettingOf.ts): the pure rule stands in letting.test.ts.
 * Design with its limits: docs/model/letting-go.md.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  type Country,
  type IndicatorId,
  type PolicyId,
  type Run,
} from '../../contract';
import { readEffects } from '../model/effects';
import { costToFill } from '../model/hiringHere';
import { lettingLacks, lettingOf } from '../model/lettingOf';
import { beginRun } from '../model/run';
import type { NewRules, Probe } from '../model/simulation';
import { beginStaffByKind } from '../model/staffByKind';
import { sumOf } from '../model/numbers';
import { random } from '../random';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const PACE: NewRules = {
  ...NEW_RULES[0],
  rate: 'is learned',
  moneys: 'by the path',
  hiring: 'where customers wait',
  importsReturn: 'at usual output',
  closing: 'whole places',
  bankSees: 'informal work too',
};
const LAW: NewRules = { ...PACE, letting: 'by the law' };
const YEARS = 20;

/** Every month of twenty years in which the state buys so much less for good, a part of GDP. */
async function stateBuysLess(
  iso3: string,
  stateCut: number,
  newRules: NewRules,
  change: (country: Country) => Country = country => country,
  taxesHigher?: Probe['taxesHigher'],
) {
  const run = beginRun(
    change(await library.country(iso3)),
    emptyScenario(iso3, 2027, 2026 + YEARS),
    await library.effects(),
    TAXONOMY,
    undefined,
    { alone: true, stateCut, newRules, ...(taxesHigher && { taxesHigher }) },
  );
  for (let month = 1; month <= 12 * YEARS; month++) {
    run.step(month);
  }
  return { missing: -run.moneyTold().fromUsual!, metrics: run.finish().metrics };
}

describe('letting people go by the law of the country', () => {
  // Accounting, limit 2: the kinds hear how many really left. Whoever didn't is still in the kind that wanted them to go.
  it('LG6 the people of all kinds add up to those of the group, however many really go', () => {
    const draw = random(1799);
    for (let one = 0; one < 200; one++) {
      const people = Array.from({ length: 6 }, () => 10 + 90 * draw());
      const step = beginStaffByKind(people, 6);
      let all = 0;
      for (let month = 1; month <= 24; month++) {
        const before = Array.from(
          step({ wanted: people.map(() => 0), all, gone: { from: new Float64Array(6), all: 0 } }),
        );
        const from = Float64Array.from(people, (there, s) =>
          s % 2 === 0 ? 0.05 * there * draw() : 0,
        );
        const left = sumOf(from) * draw();
        const wanted = before.map((now, s) =>
          s % 2 === 0 ? now - 2 * from[s]! : now + 3 * draw(),
        );
        const found =
          draw() * wanted.reduce((sum, want, s) => sum + Math.max(0, want - before[s]!), 0);
        all += found - left;
        const has = step({ wanted, all, gone: { from, all: left } });
        const where = `seed 1799, case ${one}, month ${month}`;
        expect(sumOf(has), where).toBeCloseTo(all, 6);
        has.forEach((now, s) => {
          if (s % 2 === 0) {
            expect(now, where).toBeCloseTo(
              before[s]! - (sumOf(from) > 0 ? (left * from[s]!) / sumOf(from) : 0),
              6,
            );
          } else {
            expect(now, where).toBeGreaterThanOrEqual(before[s]! - 1e-9);
          }
        });
      }
    }
  });

  it('LG7 where nothing happens nobody is let go', async () => {
    const { metrics } = await stateBuysLess('DEU', 0, LAW);
    expect(Math.max(...metrics.employed.values)).toBe(metrics.employed.baseline);
    expect(Math.min(...metrics.employed.values)).toBe(metrics.employed.baseline);
  });

  // Theory, limit 5: the law says how long somebody stays whom nobody needs, not whether they are needed. So the end is the same.
  it.each(['DEU', 'GBR', 'SWE', 'KOR', 'BRA', 'ESP'])(
    'LG8 the law changes how fast people go and not how many in the end: %s',
    async iso3 => {
      const [law, pace] = [
        await stateBuysLess(iso3, 0.03, LAW),
        await stateBuysLess(iso3, 0.03, PACE),
      ];
      expect(Math.abs(law.missing - pace.missing)).toBeLessThan(0.002);
      const end = (of: typeof law): number =>
        of.metrics.employed.values.at(-1)! / of.metrics.employed.baseline;
      expect(Math.abs(end(law) - end(pace))).toBeLessThan(0.002);
    },
  );

  /** The same country with this many times the severance of its law. */
  const withSeverance =
    (times: number) =>
    (country: Country): Country => ({
      ...country,
      facts: Object.fromEntries(
        Object.entries(country.facts).map(([id, fact]) => [
          id,
          id.startsWith('severance_months:') ? { ...fact, value: times * fact.value } : fact,
        ]),
      ),
    });
  /** The same country with other terms of its law on shorter hours. */
  const withHours =
    (terms: Partial<Record<IndicatorId, number>>) =>
    (country: Country): Country => ({
      ...country,
      facts: Object.fromEntries(
        Object.entries(country.facts).map(([id, fact]) => [
          id,
          fact && id in terms ? { ...fact, value: terms[id as IndicatorId]! } : fact,
        ]),
      ),
    });

  const noHours = withHours({ short_time_months: 0 });
  const PAYS = ['DEU', 'KOR', 'BRA', 'ESP'] as const;

  // Accounting, limit 1. Up to the first month in which somebody is paid to go, both runs are the same, so all that differs in it is that
  // payment: what people get is what profits lose, the state gets its part of it, and nobody's pay for work moved. Without shorter hours, since
  // in Brazil they last until enough people have left by themselves, and then nobody is owed anything.
  it.each(PAYS)('LG10 what the people get who go, the profits lose: %s', async iso3 => {
    const [none, paid] = [
      (await stateBuysLess(iso3, 0.03, LAW, country => noHours(withSeverance(0)(country)))).metrics,
      (await stateBuysLess(iso3, 0.03, LAW, noHours)).metrics,
    ];
    const month = paid.labourIncome.values.findIndex(
      (value, m) => value !== none.labourIncome.values[m]!,
    );
    expect(month).toBeGreaterThan(0);
    const more = (id: 'labourIncome' | 'taxOnPay' | 'averagePay' | 'employed'): number =>
      paid[id].values[month]! - none[id].values[month]!;
    const fromProfits = (of: typeof paid): number =>
      of.profits.causes.find(({ id }) => id === 'pay')!.values[month]!;
    const got = more('labourIncome');
    expect(got).toBeGreaterThan(0);
    expect(fromProfits(paid) - fromProfits(none)).toBeCloseTo(-got, -2);
    expect(more('taxOnPay')).toBeGreaterThan(0);
    expect(more('taxOnPay')).toBeLessThan(got);
    expect(more('averagePay')).toBe(0);
    expect(more('employed')).toBe(0);
    // No more than all who went, each with the most that the law gives, at twice the average pay.
    const went = paid.employed.values[month - 1]! - paid.employed.values[month]!;
    const most = factOf(await library.country(iso3), 'severance_months', 'y10')!.value;
    expect(got).toBeLessThan(
      Math.max(0, went) * most * 2 * (paid.labourIncome.baseline / paid.employed.baseline),
    );
  });

  // Theory: the same machines cost severance if they come at once and none if they come more slowly than people leave by themselves.
  /** What German companies pay who goes, and how many people have gone, by month, if machines take a tenth of all jobs within so many years. */
  const paidBy = async (years: number, policy?: PolicyId) => {
    const quiet = emptyScenario('DEU', 2027, 2036);
    const lost = quiet.groups.office.lost.map((_, year) => (year < years ? 0.1 / years : 0));
    const groups = byGroup(id => ({ ...quiet.groups[id], lost }));
    const [none, law] = await Promise.all(
      [0, 1].map(async times => {
        const run = beginRun(
          withSeverance(times)(await library.country('DEU')),
          { ...quiet, outputKept: 1, groups, ...(policy && { policy }) },
          await library.effects(),
          TAXONOMY,
          undefined,
          { newRules: LAW },
        );
        for (let month = 1; month <= 120; month++) {
          run.step(month);
        }
        return run.finish().metrics;
      }),
    );
    const { labourIncome, employed } = law!;
    return {
      paid: Array.from(labourIncome.values, (pay, m) => pay - none!.labourIncome.values[m]!),
      gone: Array.from(employed.values, there => employed.baseline - there),
    };
  };
  it('LG14 a tenth of all jobs costs German companies severance within a year, and nothing over ten', async () => {
    expect(sumOf((await paidBy(1)).paid)).toBeGreaterThan(0);
    expect((await paidBy(10)).paid.every(one => one === 0)).toBe(true);
  });

  // Theory: whom the state's money keeps on shorter hours hasn't gone, so nobody pays them for going. And fewer who go are newer ones, who get
  // less each. So the payments fall at least as much as the number of people who go. A company pays a month after a machine came: 2 hundredths
  // for that.
  it('LG15 who stays on shorter hours gets no severance', async () => {
    const [without, kept] = [await paidBy(1), await paidBy(1, 'shortTime')];
    const first = ({ paid }: typeof kept): number => sumOf(paid.slice(0, 5));
    expect(first(without)).toBeGreaterThan(0);
    expect(first(kept) / first(without)).toBeLessThan(kept.gone[4]! / without.gone[4]! + 0.02);
  });

  // The law: Sweden's gives nobody anything, and that of the United Kingdom nothing in the first year. The newest go first, so where few go
  // nobody there gets any.
  it.each([
    ['SWE', 0.03],
    ['GBR', 0.03],
  ] as const)('LG12 where the law gives them nothing, nobody pays: %s', async (iso3, cut) => {
    const [none, law] = [
      await stateBuysLess(iso3, cut, LAW, withSeverance(0)),
      await stateBuysLess(iso3, cut, LAW),
    ];
    expect(law.metrics.labourIncome.values).toEqual(none.metrics.labourIncome.values);
  });

  // Theory: a payment that comes once can't change where an economy comes to rest. It moves money from who owns to who goes.
  it.each(PAYS)(
    'LG11 severance does not change the end, even four times as much: %s',
    async iso3 => {
      const [none, much] = [
        await stateBuysLess(iso3, 0.03, LAW, withSeverance(0)),
        await stateBuysLess(iso3, 0.03, LAW, withSeverance(4)),
      ];
      for (const id of ['employed', 'gdp'] as const) {
        const end = ({ metrics }: typeof none): number =>
          metrics[id].values.at(-1)! / metrics[id].baseline;
        expect(Math.abs(end(much) - end(none)), id).toBeLessThan(0.002);
      }
    },
  );

  it('LG9 each country has its own law, or says what it lacks', async () => {
    const effects = await library.effects();
    for (const country of await library.all()) {
      if (country.cannotRun) {
        continue;
      }
      const lacks = lettingLacks(country);
      const fill = costToFill(country, TAXONOMY.occupations, readEffects(effects, country));
      const law = lettingOf(country, id => fill?.[GROUP_IDS.indexOf(id)] ?? 0);
      expect(law === undefined, country.iso3).toBe(lacks.length > 0);
      for (const { notice, severance, leave, runOut } of law ? GROUP_IDS.map(law) : []) {
        expect(
          [...notice, ...severance].every(months => months >= 0),
          country.iso3,
        ).toBe(true);
        expect(leave, country.iso3).toBeGreaterThan(0);
        expect(leave, country.iso3).toBeLessThan(0.2);
        expect(runOut, country.iso3).toBeLessThan(1);
      }
      expect(factOf(country, 'job_tenure_years') === undefined, country.iso3).toBe(
        lacks.includes('job_tenure_years'),
      );
    }
  });

  // Accounting. Two laws that differ only in who pays what keep the same people in the first month, so whatever moves then is that payment.
  it('SH8 what somebody gets for hours without work, the company and the state pay, and nobody pays it twice', async () => {
    const usual = {
      short_time_months: 12,
      short_time_pay: 0.6,
      short_time_company_pay: 0,
      short_time_company_contributions: 0,
    };
    const runs = await Promise.all(
      [
        usual,
        { ...usual, short_time_pay: 0.8 },
        { ...usual, short_time_company_pay: 0.05 },
        { ...usual, short_time_company_contributions: 0.05 },
      ].map(async terms => (await stateBuysLess('DEU', 0.05, LAW, withHours(terms))).metrics),
    );
    const [base, more, byCompany, owed] = runs as [
      (typeof runs)[0],
      (typeof runs)[0],
      (typeof runs)[0],
      (typeof runs)[0],
    ];
    const first = base.welfareCost.values.findIndex(
      (paid, m) => Math.abs(paid - more.welfareCost.values[m]!) > 1,
    );
    expect(first).toBeGreaterThan(0);
    const moved = (run: typeof base, id: 'welfareCost' | 'labourIncome' | 'taxOnPay'): number =>
      run[id].values[first]! - base[id].values[first]!;
    const got = (run: typeof base): number =>
      ((run.averagePay.values[first]! * run.employed.values[first]!) /
        (base.averagePay.baseline * base.employed.baseline)) *
      base.labourIncome.baseline;
    // The state pays a fifth of the pay more, and people have it.
    const fifth = moved(more, 'welfareCost');
    expect(fifth).toBeGreaterThan(0);
    expect(moved(more, 'labourIncome')).toBeCloseTo(0, 0);
    expect((got(more) - got(base)) / fifth).toBeCloseTo(1, 6);
    // What the company pays the person the state saves, and nobody has more.
    expect(moved(byCompany, 'welfareCost') / fifth).toBeCloseTo(-0.25, 6);
    expect(moved(byCompany, 'labourIncome') / fifth).toBeCloseTo(0.25, 6);
    expect((got(byCompany) - got(base)) / fifth).toBeCloseTo(0, 6);
    // What it owes the state the state gets.
    expect(moved(owed, 'labourIncome') / fifth).toBeCloseTo(0.25, 6);
    expect(moved(owed, 'taxOnPay') / fifth).toBeCloseTo(0.25, 6);
    expect(moved(owed, 'welfareCost') / fifth).toBeCloseTo(0, 6);
  });

  // Accounting: who gets less for hours without work owes tax on what they get, also on the part that is raised. What a company owes the
  // state for such hours is no tax on pay that anybody got, so it stays as it is and is left out here.
  it('SH10 a tax on pay that is a tenth higher takes a tenth more, also from who works shorter hours', async () => {
    const from = 12;
    const [usual, raised] = (
      await Promise.all(
        [0, 0.1].map(by =>
          stateBuysLess('DEU', 0.1, LAW, withHours({ short_time_company_contributions: 0 }), {
            pay: month => (month >= from ? by : 0),
          }),
        ),
      )
    ).map(({ metrics }) => metrics) as [Run['metrics'], Run['metrics']];
    const without = (
      await stateBuysLess('DEU', 0.1, LAW, noHours, { pay: month => (month >= from ? 0.1 : 0) })
    ).metrics;
    expect(raised.employed.values[from]).toBe(usual.employed.values[from]);
    expect(raised.employed.values[from]).toBeGreaterThan(without.employed.values[from]!);
    expect(raised.taxOnPay.values[from]! / usual.taxOnPay.values[from]!).toBeCloseTo(1.1, 9);
  });

  // Theory: the law puts off who goes in a deep slump and doesn't change the end. The state buys a tenth of GDP less for good.
  it.each(['KOR', 'BRA'])(
    'SH9 shorter hours keep people for a while in a deep slump and not for good: %s',
    async iso3 => {
      const [law, none] = [
        (await stateBuysLess(iso3, 0.1, LAW)).metrics.employed,
        (await stateBuysLess(iso3, 0.1, LAW, noHours)).metrics.employed,
      ];
      expect(law.values[6]!).toBeGreaterThan(none.values[6]! + 0.01 * none.baseline);
      expect(Math.abs(law.values.at(-1)! / none.values.at(-1)! - 1)).toBeLessThan(0.002);
    },
  );
});
