import { describe, expect, it } from 'vitest';
import { GROUP_IDS, emptyScenario, yearCount, type Run, type Scenario } from '../../contract';
import { EXAMPLE_EFFECTS, exampleCountry, exampleRun } from '../example';
import { TAXONOMY } from '../taxonomy';
import { takes } from './choice';
import { informalBooks } from './informal';
import { simulate } from './run';

describe('people take what leaves them more', () => {
  it('nobody takes what leaves them less, and everybody what is worth more than anyone’s time', () => {
    expect(takes(100, 100, 30)).toBe(0);
    expect(takes(80, 100, 30)).toBe(0);
    expect(takes(130, 100, 30)).toBeCloseTo(0.5, 12);
    expect(takes(160, 100, 30)).toBe(1);
    expect(takes(1e9, 0, 30)).toBe(1);
  });

  it('a better offer never draws fewer, and a better benefit never more', () => {
    for (let has = 0; has <= 100; has += 10) {
      for (let offer = 0; offer <= 200; offer += 10) {
        expect(takes(offer + 10, has, 40)).toBeGreaterThanOrEqual(takes(offer, has, 40));
        expect(takes(offer, has + 10, 40)).toBeLessThanOrEqual(takes(offer, has, 40));
      }
    }
  });

  it('where taking it costs nothing, everybody takes the better one', () => {
    expect(takes(101, 100, 0)).toBe(1);
    expect(takes(100, 100, 0)).toBe(0);
  });
});

const ISOS = ['USA', 'DEU', 'IND', 'BRA', 'ETH'] as const;

/** A tenth of all jobs over four years. */
function runOf(iso3: (typeof ISOS)[number], over: Partial<Scenario> = {}, facts = {}): Run {
  const quiet = emptyScenario(iso3, 2027, 2036);
  const lost = Array.from({ length: yearCount(quiet) }, (_, k) => (k < 4 ? 0.025 : 0));
  const groups = Object.fromEntries(GROUP_IDS.map(id => [id, { ...quiet.groups[id], lost }]));
  const country = exampleCountry(iso3);
  return exampleRun(
    { ...country, facts: { ...country.facts, ...facts } },
    { ...quiet, groups: { ...quiet.groups, ...groups }, ...over },
  );
}
const fact = (value: number) => ({ value, year: 2025, quality: 'estimated' as const });

describe('informal work', () => {
  it.each(ISOS)('%s: higher benefits never send more people into informal work', iso3 => {
    const [plain, more] = [runOf(iso3), runOf(iso3, { policy: 'benefits' })];
    // Later, those who looked for longer are still there to take it up, so only the time of the layoffs is compared.
    for (let m = 0; m <= 48; m++) {
      expect(more.informal[m]!).toBeLessThanOrEqual(plain.informal[m]! + GROUP_IDS.length);
    }
  });

  it('more of it is taken up where more of all work is informal, without a cliff', () => {
    const ends = [0.02, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7].map(share => {
      const run = runOf(
        'BRA',
        {},
        { informal_share: fact(share), informal_share_nonfarm: fact(share) },
      );
      return run.informal[run.months]! / run.total;
    });
    const steps = ends.slice(1).map((end, k) => end - ends[k]!);
    expect(Math.min(...steps)).toBeGreaterThan(0);
    expect(Math.max(...steps)).toBeLessThan(0.02);
  });

  it.each(ISOS)('%s: nobody moves all at once, and nobody is lost', iso3 => {
    for (const policy of [undefined, 'benefits', 'publicJobs'] as const) {
      const run = runOf(iso3, policy && { policy });
      const sum = (m: number) => run.people.reduce((all, place) => all + place[m]!, 0);
      for (let m = 1; m <= run.months; m++) {
        expect(sum(m)).toBe(sum(0));
        expect(Math.abs(run.informal[m]! - run.informal[m - 1]!) / run.total).toBeLessThan(0.005);
      }
    }
  });
});

describe('who pays the informal workers', () => {
  const partOf = (
    run: Run,
    id: 'informalIncome' | 'labourIncome' | 'profits',
    cause: string,
    m: number,
  ) => run.metrics[id].causes.find(one => one.id === cause)!.values[m]!;

  it('every dollar comes from a buyer: from those there before, or from companies', () => {
    const { earned, fromOthers, fromCompanies } = informalBooks(300, 1000, 0.9);
    expect(fromOthers).toBeCloseTo(100, 9);
    expect(fromOthers + fromCompanies).toBe(earned);
    expect(informalBooks(0, 1000, 1)).toEqual({ earned: 0, fromOthers: 0, fromCompanies: 0 });
  });

  it.each(ISOS)('%s: households earn it once, and it is what the run says buyers pay', iso3 => {
    const run = runOf(iso3);
    const { informalIncome } = run.metrics;
    for (let m = 0; m <= run.months; m++) {
      expect(partOf(run, 'labourIncome', 'informal', m)).toBeCloseTo(
        partOf(run, 'informalIncome', 'companies', m),
        3,
      );
      // Paid out as pay or kept as profit, with no money made on the way.
      const { gdp, labourIncome, profits } = run.metrics;
      const all = gdp.values[m]! - gdp.baseline;
      const paid = labourIncome.values[m]! - labourIncome.baseline;
      // What is stolen on top of the start was made too, and those who took it have it.
      const stolen = -partOf(run, 'profits', 'theft', m);
      expect(paid + profits.values[m]! - profits.baseline + stolen).toBeCloseTo(all, -3);
    }
    expect(informalIncome.values[run.months]!).toBeGreaterThan(0);
    expect(informalIncome.baseline).toBe(0);
  });

  it.each(ISOS)('%s: companies and the state don’t pay or tax them, companies sell less', iso3 => {
    const quiet = emptyScenario(iso3, 2027, 2030);
    const lost = [0.05, 0, 0, 0];
    const groups = Object.fromEntries(GROUP_IDS.map(id => [id, { ...quiet.groups[id], lost }]));
    const scenario = { ...quiet, groups: { ...quiet.groups, ...groups } };
    // Pay held still, once as it is and once with time worth so much that nobody takes informal work.
    const still = EXAMPLE_EFFECTS.map(one =>
      one.id === 'wage_curve' ? { ...one, default: 0 } : one,
    );
    const never = still.map(one =>
      one.id === 'nonwork_time_value' ? { ...one, default: 1e9 } : one,
    );
    const [run, none] = [still, never].map(effects =>
      simulate(exampleCountry(iso3), scenario, effects, TAXONOMY),
    ) as [Run, Run];
    const m = run.informal.findIndex(people => people > 0);
    expect(m).toBeGreaterThan(0);
    const net = partOf(run, 'informalIncome', 'companies', m);
    // In the first month nothing else has followed yet.
    const paidMore = partOf(none, 'profits', 'pay', m) - partOf(run, 'profits', 'pay', m);
    expect(Math.abs(paidMore)).toBeLessThan(1e-6 * net);
    const taxedMore = run.metrics.taxOnPay.values[m]! - none.metrics.taxOnPay.values[m]!;
    expect(Math.abs(taxedMore)).toBeLessThan(1e-6 * net);
    const { gdp, consumption } = run.metrics;
    const spentMore = consumption.values[m]! - none.metrics.consumption.values[m]!;
    // GDP moves by no more than what people in informal work now spend, never by what they earn.
    expect(Math.abs(gdp.values[m]! - none.metrics.gdp.values[m]!)).toBeLessThanOrEqual(
      Math.abs(spentMore) * 1.001 + 1,
    );
    const soldLess = partOf(none, 'profits', 'sales', m) - partOf(run, 'profits', 'sales', m);
    expect(soldLess).toBeGreaterThanOrEqual(net - Math.abs(spentMore) - 1);
  });
});
