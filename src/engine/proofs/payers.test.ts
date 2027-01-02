/**
 * Who pays what households get: every income has a payer who has exactly that much less, and every payment a receiver.
 * Equations and their marks: docs/model/equations.md, section "Who pays what households get".
 *
 * The method needs nothing from inside the engine: make one payment dearer at its source, leave the rest alone, and look whose
 * books move. Where only one side moves, the money comes from nowhere or goes nowhere.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  NODE_IDS,
  STEP_IDS,
  TAX_STEPS,
  type Country,
  type Fact,
  type FactKey,
  type MetricId,
  type Run,
  type Scenario,
} from '../../contract';
import { readEffects } from '../model/effects';
import { simulate } from '../model/run';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import type { NewRules, Probe } from '../model/simulation';
import { apart, byGroup, NEW_RULES, openProofs, spentOfLasting } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** Every group loses 3% a year for three years, in a run of 6 years. */
const steady = (where: string, policy?: Scenario['policy']): Scenario => {
  const quiet = emptyScenario(where, 2027, 2032);
  return {
    ...quiet,
    groups: byGroup(() => ({
      lost: quiet.groups.farming.lost.map((_, k) => (k < 3 ? 0.03 : 0)),
      created: quiet.groups.farming.created.map(() => 0),
      pay: quiet.groups.farming.pay.map(() => 1),
    })),
    ...(policy === undefined ? {} : { policy }),
  };
};

interface Changes {
  /** Other strengths, by effect. */
  readonly effects?: Readonly<Record<string, number>>;
  /** Other facts, by key. One that the country doesn't have stays away. */
  readonly facts?: Readonly<Record<string, (value: number) => number>>;
}

function withFacts(country: Country, changes: NonNullable<Changes['facts']>): Country {
  const facts: Record<FactKey, Fact> = { ...country.facts };
  for (const [name, change] of Object.entries(changes)) {
    const key: FactKey = name;
    const own = facts[key];
    if (own !== undefined) {
      facts[key] = { ...own, value: change(own.value) };
    }
  }
  return { ...country, facts };
}

async function runWith(
  scenario: Scenario,
  { effects = {}, facts = {} }: Changes = {},
  newRules?: NewRules,
  probe: Probe = {},
): Promise<Run> {
  return simulate(
    withFacts(await library.country(scenario.where), facts),
    scenario,
    (await library.effects()).map(effect =>
      effect.id in effects ? { ...effect, default: effects[effect.id]! } : effect,
    ),
    TAXONOMY,
    undefined,
    undefined,
    { ...probe, ...(newRules && { newRules }) },
  );
}

const change = (run: Run, id: MetricId, m: number): number =>
  run.metrics[id].values[m]! - run.metrics[id].baseline;
/** What one cause did to a series by month m. Nothing where the series has no such cause. */
const part = (run: Run, id: MetricId, cause: string, m: number): number =>
  run.metrics[id].causes.find(one => one.id === cause)?.values[m] ?? 0;
/** By how much more a series changed in the second run than in the first. */
const moved = (before: Run, after: Run, id: MetricId, m: number): number =>
  change(after, id, m) - change(before, id, m);
/** The same for one cause of it. */
const partMoved = (before: Run, after: Run, id: MetricId, cause: string, m: number): number =>
  part(after, id, cause, m) - part(before, id, cause, m);
/** The largest relative gap between two lines over all months. */
const gapOver = (run: Run, a: (m: number) => number, b: (m: number) => number): number =>
  Math.max(...Array.from({ length: run.months }, (_, k) => apart(a(k + 1), b(k + 1))));

const PLACES = ['USA', 'DEU', 'BRA', 'IND'];

/** Every job pays the same, in all groups and in the occupations inside them: tax by steps would tell them apart. */
const ALIKE: NonNullable<Changes['facts']> = Object.fromEntries([
  ...GROUP_IDS.map(id => [`pay_by_group:${id}`, () => 1] as const),
  ...TAXONOMY.occupations.map(({ id }) => [`pay_by_occupation:${id}`, () => 1] as const),
]);

describe('incomes with a payer', () => {
  // Theory: what the state pays for jobs of its own is the pay of those people and, at cost, what they make (H1).
  it('H1 a job from the state costs the state what it adds to pay and to GDP', async () => {
    for (const where of PLACES) {
      const run = await runWith(steady(where, 'publicJobs'));
      const cost = (m: number): number => change(run, 'policyCost', m);
      expect(cost(30), where).toBeGreaterThan(0);
      expect(
        gapOver(run, cost, m => part(run, 'gdp', 'policy', m)),
        where,
      ).toBeLessThan(1e-9);
      expect(
        gapOver(run, cost, m => -part(run, 'budgetBalance', 'policy', m)),
        where,
      ).toBeLessThan(1e-9);
    }
  });

  // Theory: tax on pay is one payment: what people at work pay, they have less, and the state has it (H18). Where every job pays alike
  // and everyone uses the same part c of a dollar, what they cut is c times what they miss: their number at the usual pay after
  // tax, less all pay, plus the tax on it.
  it('H18 what the state takes of pay, people at work no longer have', async () => {
    const c = 0.5;
    const alike = {
      ...ALIKE,
      'employment_by_sector:agri': () => 0,
    };
    // Also when the state raises that tax by a tenth after a year.
    const raised: Probe = { taxesHigher: { pay: month => (month > 12 ? 0.1 : 0) } };
    for (const [where, probe] of PLACES.flatMap(place => [
      [place, {}] as const,
      [place, raised] as const,
    ])) {
      const changes = { facts: alike, effects: { mpc_by_band: c } };
      const run = await runWith(steady(where), changes, undefined, probe);
      const { labourIncome, taxOnPay, employed } = run.metrics;
      const usual = (labourIncome.baseline - taxOnPay.baseline) / employed.baseline;
      for (const m of [1, 12, 30, 72]) {
        const cut = -part(run, 'consumption', 'pay', m) - part(run, 'consumption', 'prices', m);
        const has = labourIncome.values[m]! - taxOnPay.values[m]!;
        const missed = employed.values[m]! * usual - has;
        expect(
          Math.abs(cut / c - missed),
          `${where}, month ${m}: ${cut / c}, ${missed}`,
        ).toBeLessThan(usual * 2 * GROUP_IDS.length);
      }
    }
  });

  // Theory: at the start the same payment is what the data say (H18): added up over everyone at work it is what the state books, and
  // never more than it collects. It is less only where the law asks less of pay, or where these taxes would take over 60% of it.
  it('H18 at the start everyone’s tax adds up to what the state gets, in every country', async () => {
    const records = await library.effects();
    let byLaw = 0;
    for (const { iso3 } of await library.all()) {
      const country = await library.country(iso3);
      const { jobs, income, payTax, taxes, labourIncome } = prepare(
        country,
        readEffects(records, country),
        TAXONOMY,
      );
      const paid = income.reduce((sum, own, g) => sum + jobs[g]! * payTax.owed(g, own), 0);
      expect(apart(paid, payTax.total), iso3).toBeLessThan(1e-9);
      const collected = taxes.income + taxes.social;
      expect(payTax.total, iso3).toBeLessThanOrEqual(collected * (1 + 1e-9));
      const { collected: part } = payTax;
      byLaw += part === undefined ? 0 : 1;
      const lawAsksLess = part !== undefined && Math.max(part.income, part.social) === 1;
      if (!lawAsksLess && collected < 0.6 * labourIncome) {
        expect(apart(paid, collected), iso3).toBeLessThan(1e-9);
      }
    }
    expect(byLaw).toBeGreaterThan(30);
  });

  // Check a separate bill by taxing each slice of pay between two thresholds.
  // This includes ceilings and the falling rate after a tax allowance runs out.
  it('W8 bills both sides of each published threshold, including the final open bracket', async () => {
    const effects = await library.effects();
    const covered = new Set<string>();
    for (const { iso3 } of await library.all()) {
      const country = await library.country(iso3);
      const full = factOf(country, 'tax_average_pay')?.value;
      const schedules = TAX_STEPS.map(([from, rate]) =>
        STEP_IDS.flatMap(id => {
          const start = factOf(country, from, id)?.value;
          const part = factOf(country, rate, id)?.value;
          expect(start === undefined, iso3 + ' ' + from + ' ' + id).toBe(part === undefined);
          return start === undefined || part === undefined ? [] : [{ start, part }];
        }),
      );
      if (schedules.every(list => list.length === 0)) {
        continue;
      }
      expect(
        schedules.every(list => list.length > 0),
        iso3,
      ).toBe(true);
      const { payTax } = prepare(country, readEffects(effects, country), TAXONOMY);
      const scale = payTax.inSteps!(1);
      expect(full, iso3).toBeGreaterThan(0);
      covered.add(iso3);
      const collect = payTax.collected!;
      const thresholds = new Set(schedules.flat().map(({ start }) => start));
      for (const point of thresholds) {
        for (const multiple of [Math.max(0, point - 0.0001), point, point + 0.0001, point + 1]) {
          const bill = schedules.reduce((sum, list, index) => {
            const paid = list.reduce((total, { start, part }, i) => {
              const end = Math.min(multiple, list[i + 1]?.start ?? multiple);
              return total + Math.max(0, end - start) * part;
            }, 0);
            return sum + paid * (index === 0 ? collect.income : collect.social);
          }, 0);
          expect(payTax.ofOne!(multiple / scale) / full!, iso3 + ' at ' + multiple).toBeCloseTo(
            bill,
            9,
          );
        }
      }
    }
    expect(covered.size).toBeGreaterThanOrEqual(40);
    expect(covered.has('ZAF')).toBe(true);
    expect(covered.has('ROU')).toBe(true);
    expect(covered.has('CYP')).toBe(true);
  });

  it('W8 bills a single Cypriot employee as Eurostat does, and stops each contribution at its own ceiling', async () => {
    const country = await library.country('CYP');
    const { payTax } = prepare(country, readEffects(await library.effects(), country), TAXONOMY);
    const full = factOf(country, 'tax_average_pay')!;
    const { income, social } = payTax.collected!;
    // Gross pay, income tax and both contributions in euros. Eurostat up to 57,935.64, above it by hand from the law of 2025.
    for (const [pay, tax, contributions] of [
      [17_346, 0, 1986.12 + 2671.28],
      [34_692, 2379.94, 3972.23 + 5342.57],
      [57_935.64, 8275.6, 6633.63 + 8922.09],
      [66_612, 10_580.478, 66_612 * (0.1145 + 0.154)],
      [180_000, 49_163.8504, 66_612 * 0.193 + 180_000 * 0.0755],
      [200_000, 56_163.8504, 66_612 * 0.193 + 180_000 * 0.0555 + 200_000 * 0.02],
    ] as const) {
      const inEuros = (payTax.ofOne!(pay / 34_692 / payTax.inSteps!(1)) * 34_692) / full.value;
      expect(Math.abs(inEuros - tax * income - contributions * social), String(pay)).toBeLessThan(
        1,
      );
    }
  });

  it('W8 bills a South African employee below 65 and an employer liable for the skills levy', async () => {
    const country = await library.country('ZAF');
    const { payTax } = prepare(country, readEffects(await library.effects(), country), TAXONOMY);
    const annual = factOf(country, 'tax_average_pay')!;
    expect(annual.year).toBe(2025);
    expect(annual.quality).toBe('estimated');
    expect(annual.value).toBe(19_640);
    const { income, social } = payTax.collected!;
    // Act 3 of 2026, Schedule I. The base amounts here come straight from the next
    // bracket. Check the primary rebate, the cap and the last open bracket in rand.
    for (const [pay, tax] of [
      [95_750, 0],
      [100_000, 765],
      [212_544, 212_544 * 0.18 - 17_235],
      [237_100, 42_678 - 17_235],
      [370_500, 77_362 - 17_235],
      [512_800, 121_475 - 17_235],
      [673_000, 179_147 - 17_235],
      [857_900, 251_258 - 17_235],
      [1_817_000, 644_489 - 17_235],
      [2_000_000, 644_489 + 0.45 * 183_000 - 17_235],
    ] as const) {
      const inRand = (payTax.ofOne!(pay / 351_336 / payTax.inSteps!(1)) * 351_336) / annual.value;
      const contributions = 0.02 * Math.min(pay, 212_544) + 0.01 * pay;
      expect(Math.abs(inRand - tax * income - contributions * social), String(pay)).toBeLessThan(1);
    }
  });

  // Theory: training that the state buys is made by schools and paid at cost, as H1 (H9). It was finding F14: nobody earned it.
  it('H9 what the state pays for training, schools make and sell', async () => {
    for (const where of PLACES) {
      const run = await runWith(steady(where, 'training'));
      const cost = (m: number): number => change(run, 'policyCost', m);
      expect(cost(30), where).toBeGreaterThan(0);
      expect(
        gapOver(run, cost, m => part(run, 'gdp', 'training', m)),
        where,
      ).toBeLessThan(1e-9);
    }
  });

  // Theory: theft is a payment that nobody agreed to: what is stolen, companies have less, and those who steal have it (H7). H16
  // proves that the second half is in the books too. It was finding F12: the loss was in no book.
  it('H7 what is stolen from shops and from insured homes, companies lose', async () => {
    for (const where of PLACES) {
      const run = await runWith(steady(where));
      const stolen = (m: number): number =>
        change(run, 'crimeCost', m) + change(run, 'insuranceLosses', m);
      expect(stolen(30), where).toBeGreaterThan(0);
      expect(
        gapOver(run, stolen, m => -part(run, 'profits', 'theft', m)),
        where,
      ).toBeLessThan(1e-9);
      // They live on it, so they use more than half of it and never more than all.
      const used = part(run, 'consumption', 'theft', 30) / stolen(30);
      expect(used, where).toBeGreaterThan(0.5);
      expect(used, where).toBeLessThanOrEqual(1);
    }
  });

  // Theory: a tax on profits that is paid out alike to everyone is a transfer: companies pay exactly what households get (H2).
  it('H2 what everyone gets from a tax on profits, companies pay', async () => {
    let paid = 0;
    for (const where of PLACES) {
      const run = await runWith(steady(where, 'profitTax'));
      const cost = (m: number): number => change(run, 'policyCost', m);
      paid += cost(30);
      expect(
        gapOver(run, cost, m => part(run, 'taxOnProfits', 'policy', m)),
        where,
      ).toBeLessThan(1e-9);
    }
    expect(paid).toBeGreaterThan(0);
  });

  // Theory: with one pay for all, everybody on benefits gets the same, so what the state pays more is people times that. The
  // people are counted from the run, the amount from the facts (H3).
  it('H3 the state pays for benefits what the people on benefits get', async () => {
    const alike = {
      ...ALIKE,
      'employment_by_sector:agri': () => 0,
      assistance_coverage: () => 0,
      assistance_replacement: () => 0,
      pension_coverage: () => 0,
      disability_coverage: () => 0,
    };
    for (const where of ['USA', 'DEU']) {
      const run = await runWith(steady(where), { facts: alike });
      const country = await library.country(where);
      const { labourIncome, employed, taxOnPay } = run.metrics;
      const each =
        ((labourIncome.baseline - taxOnPay.baseline) / employed.baseline) *
        factOf(country, 'benefit_replacement')!.value;
      const people = run.people[NODE_IDS.indexOf('benefits')]!;
      const more = (m: number): number => (people[m]! - people[0]!) * each;
      expect(more(30), where).toBeGreaterThan(0);
      // Whole people in the nodes, parts of people in the books: at most one person a group.
      for (let m = 1; m <= run.months; m++) {
        expect(
          Math.abs(change(run, 'welfareCost', m) - more(m)),
          `${where}, month ${m}`,
        ).toBeLessThan(each * GROUP_IDS.length);
      }
    }
  });

  // Theory: who is on benefits and finds work no longer gets them. The state saves what they lose, and with c spent of every dollar
  // spending is lower by c times that (H19). As many jobs come as go here. Half as many on benefits at the start changes nothing
  // but this payment in the first month, since who loses a job has a right of their own (benefit_right_after_job_loss).
  // Under the new rules a part of that is taken for lasting in the first month already, and of it people spend what they do for good.
  const endsWithWork = async (newRules?: NewRules): Promise<void> => {
    const c = 0.5;
    const swap = (where: string): Scenario => {
      const one = steady(where);
      return {
        ...one,
        groups: byGroup(id => ({ ...one.groups[id], created: one.groups[id].lost })),
      };
    };
    for (const where of ['DEU', 'FRA', 'ESP', 'USA', 'JPN']) {
      const effects = { mpc_by_band: c };
      const all = await runWith(swap(where), { effects }, newRules);
      const half = await runWith(
        swap(where),
        { effects, facts: { benefit_coverage: value => value / 2 } },
        newRules,
      );
      const kept = moved(all, half, 'welfareCost', 1);
      if (!(kept > 1e6)) {
        throw new Error(`Nobody on benefits found work in ${where}, so this shows nothing`);
      }
      const country = await library.country(where);
      const learned = 1 / Math.max(1, factOf(country, 'slump_months')!.value);
      const forGood = newRules?.lasting
        ? Math.max(c, spentOfLasting(all, country, newRules.lasting).workers)
        : c;
      expect(partMoved(all, half, 'consumption', 'pay', 1) / kept, where).toBeCloseTo(
        c + learned * (forGood - c),
        5,
      );
    }
  };
  // Finding F23. An error thrown above would pass here too, so the same payment is looked at under the new rules, where it must hold.
  it.fails('H19 who finds work no longer spends the benefit that ended', () => endsWithWork());
  it.each(NEW_RULES)(
    'H19 who finds work no longer spends the benefit that ended, new rules, the rate $rate',
    newRules => endsWithWork(newRules),
  );

  // One pay for all and one way out of work, so that everybody who gets anything gets the same and stands in one node.
  const none = (): number => 0;
  const all = (): number => 1;
  const oneWay = {
    // Also inside the groups: tax rises with pay, so where some earn more than others not everybody keeps the same.
    ...ALIKE,
    'employment_by_sector:agri': none,
    benefit_coverage: none,
    benefit_right_after_job_loss: none,
    assistance_coverage: none,
    pension_coverage: none,
    disability_coverage: none,
    early_exit_retire_share: none,
    early_exit_disabled_share: none,
    // Nobody reaches the usual pension age within the run.
    early_exit_retire_years: () => 1e9,
    early_exit_disabled_years: () => 1e9,
  };
  const ways = [
    {
      id: 'H10',
      what: 'basic support',
      node: 'benefits',
      share: 'assistance_replacement',
      facts: { assistance_coverage: all },
      // Nobody comes back from illness or prison: those are F15.
      effects: { illness_after_job_loss: 1, crime_entry: 1 },
      places: ['DEU', 'GBR', 'FRA'],
    },
    {
      id: 'H11',
      what: 'pensions',
      node: 'leftWorkforce',
      share: 'pension_replacement',
      facts: { pension_coverage: all, early_exit_retire_share: all },
      effects: {},
      places: ['DEU', 'BRA', 'USA'],
    },
    {
      id: 'H12',
      what: 'disability benefits',
      node: 'ill',
      share: 'benefit_replacement',
      // Both ways to it: who leaves with the job, and who falls ill later.
      facts: { disability_coverage: all },
      effects: { disability_pay_share: 1 },
      places: ['DEU', 'BRA', 'USA'],
    },
  ] as const;

  // Theory: as H3. The people are counted from the run, the amount for each from the facts (H10 to H12).
  it.each(ways)('$id the state pays for $what what the people get', async way => {
    for (const where of way.places) {
      const run = await runWith(steady(where), {
        facts: { ...oneWay, ...way.facts },
        effects: way.effects,
      });
      const { labourIncome, employed, taxOnPay } = run.metrics;
      const each =
        ((labourIncome.baseline - taxOnPay.baseline) / employed.baseline) *
        factOf(await library.country(where), way.share)!.value;
      const people = run.people[NODE_IDS.indexOf(way.node)]!;
      const more = (m: number): number => (people[m]! - people[0]!) * each;
      expect(more(30), where).toBeGreaterThan(0);
      for (let m = 1; m <= run.months; m++) {
        expect(
          Math.abs(change(run, 'welfareCost', m) - more(m)),
          `${where}, month ${m}: the state pays ${change(run, 'welfareCost', m)}, people get ${more(m)}`,
        ).toBeLessThan(each * GROUP_IDS.length);
      }
    }
  });

  // Theory: as H10, with people who come back from illness and prison. Finding F15: they stand among those on support a month
  // before the state pays them.
  it.fails('H10 also for those who come back from illness or prison', async () => {
    const run = await runWith(steady('DEU'), { facts: { ...oneWay, assistance_coverage: all } });
    const { labourIncome, employed, taxOnPay } = run.metrics;
    const each =
      ((labourIncome.baseline - taxOnPay.baseline) / employed.baseline) *
      factOf(await library.country('DEU'), 'assistance_replacement')!.value;
    const people = run.people[NODE_IDS.indexOf('benefits')]!;
    const unpaid = people[72]! - people[0]! - change(run, 'welfareCost', 72) / each;
    expect(Math.abs(unpaid)).toBeLessThan(GROUP_IDS.length);
  });

  // Theory: average pay times the people at work is all that they get. Less what employers pay, it is what the state pays for
  // shorter hours (H13). Pay is shown before tax, and people in informal work pay none: average pay counts theirs as the pay that
  // leaves as much, and what is added for that nobody gets.
  it('H13 the state pays for shorter hours what the people on them get', async () => {
    for (const where of PLACES) {
      const run = await runWith(steady(where, 'shortTime'));
      const { averagePay, employed, labourIncome } = run.metrics;
      const seen = (averagePay.baseline * employed.baseline) / labourIncome.baseline;
      const tax = Math.min(0.6, run.metrics.taxOnPay.baseline / labourIncome.baseline);
      for (const m of [1, 6, 12, 24]) {
        const asBeforeTax = (part(run, 'labourIncome', 'informal', m) * tax) / (1 - tax);
        const got =
          (averagePay.values[m]! * employed.values[m]!) / seen -
          labourIncome.values[m]! -
          asBeforeTax;
        // The state pays in money of the start; people count what it buys, and lower prices make that a little more.
        const prices = part(run, 'averagePay', 'prices', m);
        const buys = averagePay.values[m]! / (averagePay.values[m]! - prices);
        const paid = buys * change(run, 'policyCost', m);
        expect(paid, where).toBeGreaterThan(0);
        expect(got / paid, `${where}, month ${m}`).toBeCloseTo(1, 2);
      }
    }
  });
});

describe('incomes and payments with one side only', () => {
  const at = {
    interest: { paid: 0, spent: 0 },
    owners: { seen: 0, spent: 0 },
    ill: { spent: 0, spentWithNobodyIll: 0, paid: 0 },
    informal: [] as {
      where: string;
      earned: number;
      sold: number;
      expected: number;
      grown: number;
    }[],
  };

  beforeAll(async () => {
    const usa = steady('USA');
    const plain = await runWith(usa);

    const dearDebt = await runWith(usa, { facts: { interest_rate_debt: v => 2 * v } });
    at.interest.paid = moved(plain, dearDebt, 'interestCost', 48);
    at.interest.spent = moved(plain, dearDebt, 'consumption', 48);

    const effects = await library.effects();
    const share = (id: string): number => effects.find(effect => effect.id === id)!.default;
    // Half as much again of a change in profits is paid out to owners.
    const paidOut = await runWith(usa, {
      effects: { profit_payout: 1.5 * share('profit_payout') },
    });
    const by = (metric: MetricId): number =>
      Math.abs(part(paidOut, metric, 'owners', 24) / part(plain, metric, 'owners', 24) - 1);
    at.owners = { seen: by('gini'), spent: by('consumption') };

    // Nobody in India gets unemployment benefits. Here nobody gets a disability benefit either.
    const india = steady('IND');
    const nobody = { benefit_coverage: () => 0, disability_coverage: () => 0 };
    const higher = { ...nobody, benefit_replacement: (v: number) => v + 0.2 };
    const [low, high] = [
      await runWith(india, { facts: nobody }),
      await runWith(india, { facts: higher }),
    ];
    at.ill.spent = moved(low, high, 'consumption', 1);
    at.ill.paid = moved(low, high, 'welfareCost', 1);
    const healthy = { illness_after_job_loss: 1 };
    const none = { early_exit_disabled_share: () => 0 };
    at.ill.spentWithNobodyIll = moved(
      await runWith(india, { effects: healthy, facts: { ...nobody, ...none } }),
      await runWith(india, { effects: healthy, facts: { ...higher, ...none } }),
      'consumption',
      1,
    );

    // Two gaps of informal pay differ in the first month by what newcomers earn, and by nothing else: nobody spends more out of
    // it (mpc 0), nobody there earns less by it (crowding 0), and with time worth nothing as many take the work at either pay.
    // Nor does what they earn move their rent, which would move what landlords spend.
    const still = {
      mpc_by_band: 0,
      informal_pay_crowding: 0,
      nonwork_time_value: 0,
      rent_new_contract_income: 0,
    };
    for (const where of ['IND', 'MEX', 'BRA']) {
      const country = await library.country(where);
      const fact = (id: Parameters<typeof factOf>[1], category?: string): number =>
        (category === undefined ? factOf(country, id) : factOf(country, id, category))?.value ?? 0;
      const [little, much] = [
        await runWith(steady(where), { effects: { ...still, informal_pay_gap: 0.05 } }),
        await runWith(steady(where), { effects: { ...still, informal_pay_gap: 0 } }),
      ];
      const m = much.informal.findIndex(people => people > 0);
      const all = much.sectors.reduce((sum, { id }) => sum + fact('sector_value_added', id), 0);
      /** What companies add in value, dollars a year against the start. */
      const made = (run: Run): number =>
        run.sectors.reduce(
          (sum, { id, sales }) => sum + (fact('sector_value_added', id) / all) * (sales[m]! - 1),
          0,
        ) * run.metrics.gdp.baseline;
      // Earnings are value added: the newcomer's work replaces the company's, and the materials and imports are bought as before.
      const earned = moved(little, much, 'labourIncome', m);
      // Where companies couldn't make all that was asked for, a part of what newcomers make was missing before. It is added.
      const filled =
        partMoved(little, much, 'consumption', 'shortage', m) +
        partMoved(little, much, 'investment', 'shortage', m) +
        partMoved(little, much, 'gdp', 'missing', m);
      // A change in the pay of informal workers also changes how much police work is needed.
      // Remove only the domestic part of that separate order from the comparison.
      const start = prepare(country, readEffects(effects, country), TAXONOMY);
      const publicOrders =
        partMoved(little, much, 'gdp', 'health', m) + partMoved(little, much, 'gdp', 'policing', m);
      const madeHere = (publicOrders * start.gdp) / (start.gdp + Math.max(0, start.imports));
      at.informal.push({
        where,
        earned,
        sold: made(much) - made(little),
        expected: filled + madeHere - earned,
        grown: moved(little, much, 'gdp', m) - filled - madeHere,
      });
    }
  });

  // A test marked as failing also fails when the amounts were never measured. This one makes sure that they were.
  it('H0 the payments looked at below are there', () => {
    expect(at.interest.paid).toBeGreaterThan(0);
    expect(at.owners.seen).toBeGreaterThan(0.01);
    expect(Number.isFinite(at.owners.spent)).toBe(true);
    // Where nobody is ill, a benefit that nobody gets moves nothing: so what moves in H8 is the spending of the ill.
    expect(at.ill.spentWithNobodyIll).toBe(0);
    expect(at.ill.paid).toBe(0);
    expect(at.informal).toHaveLength(3);
    for (const { where, earned, sold, expected } of at.informal) {
      expect(earned, where).toBeGreaterThan(0);
      expect(expected, where).toBeLessThan(0);
      expect(Number.isFinite(sold), where).toBe(true);
    }
  });

  // Theory: what those who fall back on informal work earn, their buyers pay, and spend that much less at companies: X = L + S,
  // here with L = 0. GDP stays, because the work only moves, but for what companies couldn't deliver and newcomers now make.
  it('H4 what informal work earns, companies no longer add', () => {
    for (const { where, earned, sold, expected, grown } of at.informal) {
      expect(sold / expected, where).toBeGreaterThan(0.98);
      expect(sold / expected, where).toBeLessThan(1.02);
      expect(Math.abs(grown / earned), where).toBeLessThan(0.02);
    }
  });

  // Theory: dividends are one amount. Who has more of them, spends more. Finding F10: half of a change in profits counts for who
  // has how much, a fifth for what is spent.
  it.fails('H5 the dividends that make owners richer are those they spend', () => {
    // Half as much again, up to what a changed run does back.
    expect(at.owners.spent).toBeGreaterThan(0.4);
    expect(at.owners.spent).toBeLessThan(0.6);
  });

  // Under the new rules neither of the two numbers for one payment is read: the gap and spending go by one amount (OS1).
  it.each(NEW_RULES)('H5 with one amount for both, new rules, the rate $rate', async newRules => {
    const usa = steady('USA');
    const [plain, paidOut] = [
      await runWith(usa, {}, newRules),
      await runWith(
        usa,
        { effects: { profit_payout: 1, profit_payout_households: 1, profits_in_inequality: 1 } },
        newRules,
      ),
    ];
    for (const id of ['gini', 'consumption'] as const) {
      expect(paidOut.metrics[id].values, id).toEqual(plain.metrics[id].values);
      expect(Math.abs(part(plain, id, 'owners', 24)), id).toBeGreaterThan(0);
    }
  });

  // Theory: interest is paid to those who hold the debt. In the United States most of them live there and spend a part.
  it('H6 the interest that the state pays, someone gets', () => {
    expect(at.interest.spent).toBeGreaterThan(0);
  });

  // Theory: a benefit that nobody gets changes nobody's spending. It was finding F13: people too ill to work spent as if on benefits.
  it('H8 those too ill to work spend no benefit that nobody pays', () => {
    expect(at.ill.spent).toBe(0);
  });
});
