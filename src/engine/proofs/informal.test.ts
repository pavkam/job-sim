/**
 * Informal work: nobody finds it faster than work is found there, it has no cliff, and it loses nobody.
 * Equations and their marks: docs/model/equations.md, section "Informal work".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  type Country,
  type Fact,
  type FactKey,
  type Run,
  type Scenario,
} from '../../contract';
import { simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { byGroup, openProofs, told, withBankHeld, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** The most of those out of work who can be offered an informal place in a month: outside farming or on farms, whichever is more. */
function offered(country: Country): number {
  const all = factOf(country, 'informal_share')?.value ?? 0;
  const nonfarm = factOf(country, 'informal_share_nonfarm')?.value ?? all;
  // What farms have is what the others leave of it, at most all their work.
  const farms = nonfarm < all ? 1 : all;
  return (factOf(country, 'job_finding_rate')?.value ?? 1) * Math.max(farms, nonfarm);
}

/** People who look for work: those at work and the unemployment rate give them. */
const lookingIn = ({ metrics: { employed, unemploymentRate } }: Run, m: number): number => {
  const u = unemploymentRate.values[m]!;
  return (employed.values[m]! * u) / (1 - u);
};

/** Those who lost their place by month m: to the shock, and to lower sales where those are net losses. */
const lostBy = (run: Run, m: number): number =>
  run.metrics.jobsLostShock.values[m]! + Math.max(0, run.metrics.jobsLostKnockOn.values[m]!);

/** Every group loses share a year for years, from 2027, in a run of 8 years. */
const steady = (where: string, share: number, years = 3): Scenario => {
  const quiet = emptyScenario(where, 2027, 2034);
  return {
    ...quiet,
    groups: byGroup(() => ({
      lost: quiet.groups.farming.lost.map((_, k) => (k < years ? share : 0)),
      created: quiet.groups.farming.created.map(() => 0),
      pay: quiet.groups.farming.pay.map(() => 1),
    })),
  };
};

/** The country with another part of its work informal, on farms and elsewhere alike. */
const withShare = (country: Country, share: number): Country => {
  const facts: Record<FactKey, Fact> = { ...country.facts };
  for (const id of ['informal_share', 'informal_share_nonfarm']) {
    facts[id] = { ...(facts[id] ?? { year: 2025, quality: 'estimated' }), value: share };
  }
  return { ...country, facts };
};

describe('informal work', () => {
  const cases: { one: Case; run: Run; a: number }[] = [];
  beforeAll(async () => {
    for (const one of await drawCases(24, 1701)) {
      const run = await runOf(one.scenario);
      cases.push({ one, run, a: offered(await library.country(one.scenario.where)) });
    }
  });

  // Theory: people find informal work as fast as they find work there in normal times, times the part of all work that is
  // informal, and only those take it whom it leaves more. So in a month no more fall back on it than are offered it:
  // I_m - I_(m-1) <= f s U, with U those out of work that month or the one before, and who fell back meanwhile (I1).
  it('I1 nobody falls back faster than places are offered', () => {
    for (const { one, run, a } of cases) {
      const m = run.informal.findIndex((people, m) => {
        const rise = m === 0 ? 0 : people - run.informal[m - 1]!;
        const looking = Math.max(lookingIn(run, m), lookingIn(run, Math.max(0, m - 1)));
        return !(rise <= a * (looking + Math.max(0, rise)) + GROUP_IDS.length);
      });
      expect(
        m,
        told(
          one,
          `month ${m}: ${run.informal[m]} in informal work after ${run.informal[m - 1]}, offered ${a}, looking ${lookingIn(run, m)}`,
        ),
      ).toBe(-1);
    }
    expect(
      cases.filter(({ run }) => run.informal[run.months]! > 0).length,
      'some cases fall back on informal work',
    ).toBeGreaterThan(5);
  });

  // Theory: offers have no threshold in the informal share, so a little more informal work in a country never makes a jump in
  // who falls back on it. More offers reach a group of people that shrinks as they take them, so every further step of the
  // share takes in more people, and fewer than the step before (I2).
  it('I2 has no cliff: each further step of the informal share takes in more people, by less each time', async () => {
    for (const where of ['CHL', 'MEX', 'ZAF']) {
      // A bank that answers would change who finds work as well.
      const country = withBankHeld(await library.country(where));
      const shares = Array.from({ length: 19 }, (_, k) => k * 0.05);
      const ends: number[] = [];
      for (const share of shares) {
        const run = await runOf(steady(where, 0.03), withShare(country, share));
        ends.push(run.informal[run.months]! / Math.max(1, lostBy(run, run.months)));
      }
      const steps = ends.slice(1).map((value, k) => value - ends[k]!);
      const all = `${where}: parts taken in ${ends.map(v => v.toFixed(4)).join(' ')}`;
      expect(ends[0], `${where}: without informal work nobody falls back on it`).toBe(0);
      steps.forEach((step, k) => {
        expect(step, all).toBeGreaterThan(0);
        if (k > 0) {
          expect(step, all).toBeLessThanOrEqual(steps[k - 1]! * 1.05 + 5e-4);
        }
      });
    }
  });
});

/** The run with other strengths for some effects. */
async function runWith(
  scenario: Scenario,
  strengths: Readonly<Record<string, number>>,
): Promise<Run> {
  const effects = (await library.effects()).map(effect =>
    effect.id in strengths ? { ...effect, default: strengths[effect.id]! } : effect,
  );
  return simulate(await library.country(scenario.where), scenario, effects, TAXONOMY);
}

/** The first month in which anyone has fallen back on informal work. */
const firstInformal = (run: Run): number => run.informal.findIndex(people => people > 0);

describe('pay in informal work', () => {
  // Theory: someone who falls back earns (1 - p)(1 - g)/(1 - g s) of the usual pay, times crowding. In the first month with
  // anyone in informal work nothing else has reacted to g yet, so the labour income that g takes is
  // (1 - p) C X g (1 - s)/(1 - g s), with X their usual pay and C crowding, both the same for every g. Two gaps then take
  // labour income in the ratio g1 (1 - g2 s) / (g2 (1 - g1 s)), whatever p, C and X are (W9). A larger gap also makes fewer
  // take it up, so here time is worth nothing and nobody has benefits: then everybody takes it, and the gap changes only pay.
  it('W9 the gap of informal work is (1 - g)/(1 - g s) of the usual pay, and counts once', async () => {
    let tried = 0;
    for (const where of ['IND', 'MEX', 'BRA', 'ZAF', 'CHL']) {
      const s = factOf(await library.country(where), 'informal_share')?.value ?? 0;
      const scenario = { ...steady(where, 0.03), benefits: 0 };
      const [none, small, large] = await Promise.all(
        [0, 0.15, 0.4].map(g => runWith(scenario, { informal_pay_gap: g, nonwork_time_value: 0 })),
      );
      const m = firstInformal(none!);
      if (m < 0 || s <= 0 || s >= 1) {
        continue;
      }
      tried++;
      const taken = (run: Run) =>
        none!.metrics.labourIncome.values[m]! - run.metrics.labourIncome.values[m]!;
      const expected = (0.15 * (1 - 0.4 * s)) / (0.4 * (1 - 0.15 * s));
      expect(taken(large!), `${where}: a larger gap takes more`).toBeGreaterThan(0);
      expect(
        Math.abs(taken(small!) / taken(large!) - expected),
        `${where} month ${m}, s = ${s}: taken ${taken(small!)} and ${taken(large!)}, ratio expected ${expected}`,
      ).toBeLessThanOrEqual(0.01 * expected);
    }
    expect(tried, 'countries with informal work').toBeGreaterThanOrEqual(3);
  });

  // Theory: the gap g counts only for those who fell back. With nobody fallen back, pay is the same for every g, because the
  // usual pay W = s w_i + (1 - s) w_f already holds informal pay: no shock gives the same run for every g (W10).
  it('W10 without anyone fallen back the gap changes nothing', async () => {
    for (const where of ['IND', 'MEX']) {
      const quiet = emptyScenario(where, 2027, 2034);
      const [a, b] = await Promise.all([0, 0.4].map(g => runWith(quiet, { informal_pay_gap: g })));
      expect(a!.metrics.labourIncome.values, where).toEqual(b!.metrics.labourIncome.values);
      expect(a!.metrics.gdp.values, where).toEqual(b!.metrics.gdp.values);
      const shocked = steady(where, 0.03);
      const [c, d] = await Promise.all(
        [0, 0.4].map(g => runWith(shocked, { informal_pay_gap: g })),
      );
      const m = firstInformal(c!);
      expect(c!.metrics.labourIncome.values.slice(0, m), `${where} before month ${m}`).toEqual(
        d!.metrics.labourIncome.values.slice(0, m),
      );
    }
  });

  // Theory: a lost job costs p once. For given g, the income taken by p is the same share (1 - p) of everything those who fell
  // back would earn, so between two p the pay of those who fell back is in the ratio (1 - p1)/(1 - p2) (W11).
  it('W11 who falls back loses p once, on top of the gap', async () => {
    const where = 'MEX';
    const scenario = steady(where, 0.03);
    const runs = await Promise.all(
      [
        [0, 0],
        [0, 0.3],
        [0.2, 0],
        [0.2, 0.3],
      ].map(([p, g]) =>
        runWith(scenario, { lasting_pay_loss: p!, informal_pay_gap: g!, nonwork_time_value: 0 }),
      ),
    );
    const m = firstInformal(runs[0]!);
    const at = (k: number) => runs[k]!.metrics.informalIncome.values[m]!;
    // g's part of what they earn at p = 0 and at p = 0.2: the second is 0.8 of the first.
    const [gapAt0, gapAt2] = [at(0) - at(1), at(2) - at(3)];
    expect(gapAt0, 'the gap takes something').toBeGreaterThan(0);
    expect(
      Math.abs(gapAt2 / gapAt0 - 0.8),
      `month ${m}: ${gapAt0} and ${gapAt2}`,
    ).toBeLessThanOrEqual(0.01);
  });

  // Theory: what newcomers earn, E, is what labour income gains by them, B, and what those who were there before lose, V. V is what
  // those of them who still have that work earned at the start, times the part of informal pay that crowding took. So V over that
  // part grows no further than the jobs people held at the start allow (H4b).
  it('H4b informal pay is what companies and those there before no longer get, every month', async () => {
    let months = 0;
    for (const one of await drawCases(24, 1701)) {
      const run = await runOf(one.scenario);
      const { informalIncome, labourIncome } = run.metrics;
      const by = (series: typeof informalIncome, id: string) =>
        series.causes.find(cause => cause.id === id)!.values;
      const [others, gained] = [by(informalIncome, 'others'), by(labourIncome, 'informal')];
      const noNewJobs = Object.values(one.scenario.groups).every(({ created }) =>
        created.every(share => share === 0),
      );
      let before: number | undefined;
      for (let m = 1; m <= run.months; m++) {
        const earned = informalIncome.values[m]!;
        const scale = Math.max(1, earned);
        expect(
          Math.abs(earned - others[m]! - gained[m]!) / scale,
          told(one, `month ${m}`),
        ).toBeLessThan(1e-9);
        const taken = 1 - run.informalPay![m]!;
        if (taken < 1e-6) {
          continue;
        }
        months++;
        const usual = others[m]! / taken;
        before ??= usual;
        expect(usual, told(one, `month ${m}`)).toBeGreaterThan(0);
        if (noNewJobs) {
          expect(usual / before, told(one, `month ${m}`)).toBeLessThan(1.02);
        }
      }
    }
    expect(months).toBeGreaterThan(500);
  });
});
