import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, METRICS } from '../../contract';
import { lendingOf } from '../accounts';
import { combine, farmMix, farmSplit } from '../model/farmMix';
import { readFacts } from '../model/readFacts';
import type { NewRules } from '../model/simulation';
import { aiStory, apart, LEAVES_ENDS, NEW_RULES, openProofs, PAY_ENDS } from './cases';

const { runOf, library } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
const joined: NewRules = {
  ...NEW_RULES[0],
  payOfWork: PAY_ENDS[0]!,
  ownLeaves: LEAVES_ENDS[0]!,
  closing: 'whole places',
  hiring: 'where customers wait',
  letting: 'by the law',
};
const equal: NewRules = { ...joined, farms: 'same output per worker' };

describe('farms run by households and places with hired workers', () => {
  it('the same rule twice is the same rule, and each end of the mixture stands on its own', () => {
    for (const share of [0, 0.1, 1 / 3, 0.95, 1]) {
      expect(combine(share, 1.17, 1.17)).toBe(1.17);
      expect(combine(share, 0, 1)).toBe(share);
      expect(combine(share, 5, 0)).toBeCloseTo((1 - share) * 5);
    }
    expect(combine(0, 7, 3)).toBe(7);
    expect(combine(1, 7, 3)).toBe(3);
  });
  it('counts those who hire with the staffed farms but only employees can be dismissed', async () => {
    const country = await library.country('IND');
    const farms = farmMix(readFacts(country), { householdOutput: 0.6 });
    expect(farms.hired).toBeCloseTo(0.191, 3);
    expect(farms.households).toBeCloseTo(0.7764, 3);
    expect(farms.employers + farms.hired + farms.households).toBeCloseTo(1, 12);
    const split = farmSplit(farms, {
      ofSales: 0,
      ofPay: 0,
      added: 0.8,
      standing: 0.3,
      alike: false,
    });
    expect(split.ofSales).toBe(0.6);
    expect(split.ofPay).toBeCloseTo(
      0.6 + (0.4 * farms.employers) / (farms.hired + farms.employers),
    );
    expect(split.farmHouseholds?.pay).toBe(0.6);
    expect(split.farmHouseholds?.people).toBe(farms.households);
    expect(() => farmMix(readFacts(country), { householdOutput: 1.2 })).toThrow(/output/);
  });
  it('keeps the legal classification of farms separate and names a missing employment split', async () => {
    const usa = await library.country('USA');
    const mix = farmMix(readFacts(usa), 'same output per worker');
    expect(mix.familyOutput).toBe(factOf(usa, 'farm_family_output_share')?.value);
    expect(mix.householdOutput).toBe(mix.households);
    expect(mix.householdOutput).not.toBe(mix.familyOutput);
    const china = readFacts(await library.country('CHN'));
    expect(farmMix(china, 'same output per worker').source).toBe('sector_self_employed_share');
    expect(china.gaps().some(g => g.indicator === 'farm_workers_by_status')).toBe(true);
  });
  it('a change in the split moves who earns and who can lose work without changing a later ordinary run', async () => {
    const story = aiStory('IND');
    const before = await runOf(story, undefined, joined);
    const after = await runOf(story, undefined, equal);
    const again = await runOf(story, undefined, joined);
    expect(before.farms).toBeUndefined();
    expect(after.farms?.householdOutput).toBeCloseTo(0.7764, 3);
    expect(after.ownWork!.people).toBeLessThan(before.ownWork!.people);
    for (const { id } of METRICS) {
      expect(again.metrics[id].values, id).toEqual(before.metrics[id].values);
    }
  });
  it('a missing training law does not masquerade as zero or block the split of farm output itself', async () => {
    for (const iso of ['VNM', 'THA']) {
      const scenario = emptyScenario(iso, 2027, 2028);
      await expect(runOf(scenario, undefined, equal)).rejects.toThrow(/training_years_by_law/);
      const farms = await runOf(scenario, undefined, {
        ...NEW_RULES[0],
        farms: 'same output per worker',
      });
      expect(farms.farms?.households).toBeGreaterThan(0);
    }
  });
  it('leaving, opening, closing and hiring together conserve pay and people each month', async () => {
    for (const iso of ['IND', 'ETH', 'BRA', 'USA', 'NGA', 'IDN', 'MEX', 'DEU', 'GBR', 'ITA']) {
      const country = await library.country(iso);
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      const quiet = await runOf(emptyScenario(iso, 2027, 2028), undefined, equal);
      expect(quiet.ownWork!.still![quiet.months]!, iso).toBeCloseTo(quiet.ownWork!.people, 4);
      for (const rules of [joined, equal]) {
        const run = await runOf(aiStory(iso), undefined, rules);
        const own = run.ownWork!;
        const still = own.still!;
        for (let m = 1; m <= run.months; m++) {
          const { households, state, abroad, nobodyGets } = lendingOf(run, m, bought);
          const gone = Object.values(nobodyGets).reduce((s, n) => s + n, 0);
          const at = iso + ' ' + m;
          expect(
            apart(households + state + gone, abroad, run.metrics.gdp.baseline),
            at,
          ).toBeLessThan(1e-9);
          expect(still[m]!, at).toBeGreaterThanOrEqual(0);
          expect(still[m]!, at).toBeLessThanOrEqual(still[m - 1]!);
          expect(
            own.earned.values[m]! + own.employees.values[m]! + own.fellBack.values[m]!,
            at,
          ).toBeCloseTo(run.metrics.labourIncome.values[m]!, 0);
        }
      }
    }
  }, 60000);
});
