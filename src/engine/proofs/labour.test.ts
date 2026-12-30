/**
 * The labour block: direction and bounds of jobs, pay and benefits.
 * Equations and their marks: docs/model/equations.md, section "Work and pay".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import {
  effectiveShares,
  emptyScenario,
  GROUP_IDS,
  nodeIndex,
  POLICIES,
  type NodeId,
  type PolicyId,
  type Run,
  type Scenario,
} from '../../contract';
import { Ledger } from '../model/ledger';
import { simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { byGroup, openProofs, told, withBankHeld, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { drawCases, runOf, library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

const SLACK = 1e-9;

/** The case with only its losses, or only its new jobs, without an answer of the state. */
function only(one: Case, which: 'lost' | 'created', kept = one.scenario.outputKept): Scenario {
  return {
    ...one.scenario,
    policy: undefined,
    outputKept: kept,
    groups: byGroup(id => {
      const shock = one.scenario.groups[id];
      return which === 'lost'
        ? { ...shock, created: shock.created.map(() => 0) }
        : { ...shock, lost: shock.lost.map(() => 0), pay: shock.pay.map(() => 1) };
    }),
  };
}

const firstMonth = (run: Run, holds: (m: number) => boolean): number => {
  for (let m = 0; m <= run.months; m++) {
    if (!holds(m)) {
      return m;
    }
  }
  return -1;
};

describe('pay', () => {
  // Theory: by the wage curve, pay in a group follows the unemployment of those who look for its jobs, to a negative power.
  // A loss of jobs only adds people who look and takes jobs away, so no group's pay rises above its start (W1). That is the
  // pay the labour market sets (marketPay); what it buys may rise as goods get cheaper, proved in prices.test.ts (W1b, W1c).
  it('W1 a loss of jobs alone never raises the pay the labour market sets in any group', async () => {
    for (const one of await drawCases(24, 1101)) {
      const run = await runOf(only(one, 'lost', Math.min(1, one.scenario.outputKept)));
      for (const id of GROUP_IDS) {
        const pay = run.groups[id].marketPay;
        const m = firstMonth(run, k => pay[k]! <= pay[0]! * (1 + SLACK));
        expect(m, told(one, `pay of ${id} ${pay[m]} in month ${m}, start ${pay[0]}`)).toBe(-1);
      }
    }
  });
});

describe('jobs', () => {
  // Theory: a drawn new job is filled at most once, so no more new jobs are filled than were drawn (W2).
  it('W2 no more new jobs are filled than were drawn', async () => {
    for (const one of await drawCases(24, 1201)) {
      const run = await runOf(one.scenario);
      const shares = GROUP_IDS.map(id => effectiveShares(one.scenario, id, 'created'));
      const m = firstMonth(run, k => {
        const drawn = GROUP_IDS.reduce((sum, _, g) => {
          const years = shares[g]!;
          const whole = Math.floor(k / 12);
          const part =
            years.slice(0, whole).reduce((a, b) => a + b, 0) +
            ((years[whole] ?? 0) * (k % 12)) / 12;
          return sum + run.people[g]![0]! * part;
        }, 0);
        return run.metrics.jobsCreated.values[k]! <= drawn + GROUP_IDS.length * (k + 1);
      });
      expect(m, told(one, `month ${m}: ${run.metrics.jobsCreated.values[m]} new jobs filled`)).toBe(
        -1,
      );
    }
  });

  // Theory: new jobs without any loss only take people who look for work, so fewer look and more work than at the start (W3).
  it('W3 new jobs alone never raise unemployment or lower employment', async () => {
    for (const one of await drawCases(30, 1301)) {
      const run = await runOf(only(one, 'created'));
      const { employed, unemploymentRate } = run.metrics;
      const m = firstMonth(
        run,
        k =>
          employed.values[k]! >= employed.baseline - GROUP_IDS.length &&
          unemploymentRate.values[k]! <= unemploymentRate.baseline + SLACK,
      );
      expect(
        m,
        told(
          one,
          `month ${m}: employed ${employed.values[m]} (start ${employed.baseline}), unemployment ${unemploymentRate.values[m]}`,
        ),
      ).toBe(-1);
    }
  });
});

/** What the state pays to people out of work: welfare without the pensions and disability benefits of those who left for good. */
const benefitsCost = ({ metrics: { welfareCost } }: Run, month: number): number =>
  welfareCost.values[month]! -
  welfareCost.causes
    .filter(({ id }) => id === 'pensions' || id === 'disability')
    .reduce((sum, { values }) => sum + values[month]!, 0);

describe('benefits', () => {
  // Theory: higher benefits pay more to the same people, and each point of pay replaced softens their drop in spending
  // (consumption_drop_per_replacement > 0). So with more generous benefits the state pays no less and households spend no
  // less, in every month (W4). That holds for the same people out of work, so nobody offers informal work here: with it, some
  // live on the higher benefit rather than earn a little more (C20). Pensions and
  // disability benefits of those who left work for good are left out: higher benefits keep some from losing their job at all,
  // and then they never retire early.
  it('W4 more generous benefits cost the state no less and lower no spending', async () => {
    for (const one of await drawCases(24, 1401)) {
      const base = only(one, 'lost');
      // With the rate held: a bank cuts less where benefits hold spending up, and that can cost a little of it later.
      const place = withBankHeld(await library.country(base.where));
      const none = { value: 0, year: 2025, quality: 'estimated' } as const;
      const country = {
        ...place,
        facts: { ...place.facts, informal_share: none, informal_share_nonfarm: none },
      };
      const [less, more] = await Promise.all([
        runOf({ ...base, benefits: 0.5 }, country),
        runOf({ ...base, benefits: 1.5 }, country),
      ]);
      const m = firstMonth(
        less,
        k =>
          benefitsCost(more, k) >= benefitsCost(less, k) * (1 - SLACK) &&
          more.metrics.consumption.values[k]! >= less.metrics.consumption.values[k]! * (1 - SLACK),
      );
      expect(
        m,
        told(
          { ...one, scenario: base },
          `month ${m}: welfare ${less.metrics.welfareCost.values[m]} -> ${more.metrics.welfareCost.values[m]}, spending ${less.metrics.consumption.values[m]} -> ${more.metrics.consumption.values[m]}`,
        ),
      ).toBe(-1);
    }
  });
});

describe('informal work', () => {
  /** Brazil, a country where informal work is common and formal jobs are lost, under one shock drawn from the proofs. */
  async function brazil(): Promise<{
    scenario: Scenario;
    country: Awaited<ReturnType<typeof library.country>>;
  }> {
    const [one] = await drawCases(1, 1501);
    return {
      scenario: only({ ...one!, scenario: { ...one!.scenario, where: 'BRA' } }, 'lost'),
      country: await library.country('BRA'),
    };
  }

  // Theory: offers of informal work come in proportion to its share, with no threshold, so a hair more informal work moves the
  // people in it by a hair (W5). The old rule took nobody below half of all work informal and nearly all above it.
  it('W5 a little more informal work never makes a jump in who works there', async () => {
    const { scenario, country } = await brazil();
    const at = async (share: number) => {
      const facts = {
        ...country.facts,
        informal_share: { ...country.facts.informal_share!, value: share },
      };
      const run = await runOf(scenario, { ...country, facts });
      return run.informal[run.months]! / run.total;
    };
    const shares = [0.3, 0.4, 0.45, 0.49, 0.5, 0.51, 0.55, 0.6, 0.7];
    const found = await Promise.all(shares.map(at));
    for (let k = 1; k < shares.length; k++) {
      const slope = Math.abs(found[k]! - found[k - 1]!) / (shares[k]! - shares[k - 1]!);
      expect(
        slope,
        `from ${shares[k - 1]} to ${shares[k]}: ${found[k - 1]} to ${found[k]}`,
      ).toBeLessThan(1);
    }
  });

  // Identity: people fall back on informal work only while more are out of work than in normal times, and those lost a place (W6).
  it('W6 no more people fall back on informal work than lost their place', async () => {
    for (const one of await drawCases(20, 1601)) {
      const run = await runOf(one.scenario);
      const lost = (m: number) =>
        run.metrics.jobsLostShock.values[m]! + Math.max(0, run.metrics.jobsLostKnockOn.values[m]!);
      const m = firstMonth(run, k => run.informal[k]! <= lost(k) + 1);
      expect(m, told(one, `informal ${run.informal[m]} in month ${m}, lost ${lost(m)}`)).toBe(-1);
    }
  });

  // Theory: who falls back shares what the customers of informal work spend, so pay there falls as more come, and fewer come
  // where it pays less, because fewer find that it leaves them more (W7, C20). Evidence for the fall: Dix-Carneiro and Kovak.
  it('W7 where crowding cuts informal pay more, fewer fall back on informal work', async () => {
    const { scenario, country } = await brazil();
    const records = await library.effects();
    const crowding = (strength: number) =>
      records.map(one =>
        one.id === 'informal_pay_crowding' ? { ...one, default: strength } : one,
      );
    const [none, some, strong] = [0, -0.85, -1].map(strength =>
      simulate(country, scenario, crowding(strength), TAXONOMY),
    );
    const m = firstMonth(
      none!,
      k =>
        strong!.informal[k]! <= some!.informal[k]! + 1 &&
        some!.informal[k]! <= none!.informal[k]! + 1,
    );
    expect(
      m,
      `month ${m}: ${none!.informal[m]}, ${some!.informal[m]}, ${strong!.informal[m]}`,
    ).toBe(-1);
    expect(some!.informal[some!.months]!).toBeLessThan(none!.informal[none!.months]!);
  });
});

describe('where people are counted', () => {
  /** Every group loses 3% of its jobs a year for ten years, with an answer of the state or none. */
  const steady = (where: string, policy?: PolicyId): Scenario => {
    const quiet = emptyScenario(where, 2027, 2036);
    return {
      ...quiet,
      groups: byGroup(id => ({ ...quiet.groups[id], lost: quiet.groups[id].lost.map(() => 0.03) })),
      ...(policy === undefined ? {} : { policy }),
    };
  };
  const PLACES = ['DEU', 'LUX', 'GBR', 'ESP', 'BRA', 'IND'];
  const people = (run: Run, id: NodeId, m: number): number => run.people[nodeIndex(id)]![m]!;

  // Identity: who leaves a place was in it. The ledger moves whole people and lets those wait whose place is empty, which rounding
  // alone brings about, a person or two. More would wait where the model lets people leave whom it has not got (W12).
  it('W12 nobody leaves a place that they were not in, whatever the state does', async () => {
    const close = vi.spyOn(Ledger.prototype, 'close');
    for (const where of PLACES) {
      for (const policy of [undefined, ...POLICIES.map(({ id }) => id)]) {
        close.mockClear();
        await runOf(steady(where, policy));
        const ledger = close.mock.contexts[0] as Ledger;
        expect(ledger.waiting(), `${where}, ${policy ?? 'no answer'}`).toBeLessThan(3);
      }
    }
    close.mockRestore();
  });

  /** Private jobs that the state's jobs have pushed out by month m. Who had one may get benefits. */
  const pushedOut = (run: Run, m: number): number =>
    Math.max(
      0,
      run.metrics.jobsLostKnockOn.causes.find(({ id }) => id === 'policy')?.values[m] ?? 0,
    );

  // Theory: a job from the state takes someone who is out of work and gets no unemployment benefits. It gives nobody benefits, so
  // only those whose private jobs it pushes out can come to them. And it moves nobody out of a place that is empty: where some are
  // without income without the answer, some are with it (W13).
  it('W13 jobs from the state add nobody to benefits but whom they push out, and leave some without income', async () => {
    for (const where of PLACES) {
      const [without, withIt] = [
        await runOf(steady(where)),
        await runOf(steady(where, 'publicJobs')),
      ];
      const m = firstMonth(
        without,
        k =>
          people(withIt, 'benefits', k) <=
            people(without, 'benefits', k) + pushedOut(withIt, k) + 2 &&
          (people(without, 'noIncome', k) === 0 || people(withIt, 'noIncome', k) > 0),
      );
      const said = (run: Run) =>
        `${people(run, 'benefits', m)} on benefits, ${people(run, 'noIncome', m)} without income`;
      expect(m, `${where}, month ${m}: ${said(withIt)}; without the answer ${said(without)}`).toBe(
        -1,
      );
    }
  });
});

describe('taxes on pay', () => {
  // Theory: income tax follows jobs one for one and pay per job with the elasticity eta_T >= 1 (tax_elasticity), and social
  // contributions follow labour income one for one: T = T0 (s j w^eta + (1 - s) j w). With jobs and pay per job at most their
  // start (a loss alone, W1), j w^eta lies between (j w)^eta and j w, so taxes on pay against their start lie between labour
  // income against its start to the power eta and labour income against its start (W8). Informal pay is taxed by nobody, so it
  // is left out of labour income here.
  it('W8 after a loss, taxes on pay fall at least as labour income and at most as its power eta', async () => {
    const eta = (await library.effects()).find(effect => effect.id === 'tax_elasticity')!.default;
    for (const one of await drawCases(24, 1601)) {
      const run = await runOf(only(one, 'lost', Math.min(1, one.scenario.outputKept)));
      const { taxOnPay, labourIncome } = run.metrics;
      const m = firstMonth(run, k => {
        const tax = taxOnPay.values[k]! / taxOnPay.baseline;
        const informal = labourIncome.causes.find(({ id }) => id === 'informal')!.values[k]!;
        const income = (labourIncome.values[k]! - informal) / labourIncome.baseline;
        return tax <= income + 1e-12 && tax >= income ** eta - 1e-12;
      });
      expect(
        m,
        told(
          one,
          `month ${m}: taxes on pay ${taxOnPay.values[m]! / taxOnPay.baseline}, labour income ${labourIncome.values[m]! / labourIncome.baseline}, eta ${eta}`,
        ),
      ).toBe(-1);
    }
  });
});
