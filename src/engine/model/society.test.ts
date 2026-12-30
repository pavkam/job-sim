import { describe, expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, presetYears, yearCount, type Run } from '../../contract';
import { exampleCountry, exampleRun } from '../example';

/** Births, sex ratio and infant mortality as the World Bank gives them for a country of the study (India, 2024). */
const STUDIED = {
  birth_rate: 0.016,
  sex_ratio_at_birth: 1.07,
  infant_mortality_girls: 0.023,
  infant_mortality_boys: 0.024,
};

function runOf(lost: number, facts: Readonly<Record<string, number>> = STUDIED): Run {
  const quiet = emptyScenario('USA', 2027, 2036);
  const shock = {
    lost: presetYears('steady', quiet, 2027, 2031, lost),
    created: presetYears('steady', quiet, 2027, 2036, 0),
    pay: Array<number>(yearCount(quiet)).fill(0.6),
  };
  const scenario = {
    ...quiet,
    outputKept: 0.7,
    groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
  };
  return exampleRun(exampleCountry('USA', facts), scenario);
}

describe('babies who die when incomes fall', () => {
  const shocked = runOf(0.03);
  const { values, causes } = shocked.metrics.infantDeaths;
  const [girls, boys] = causes;

  it('follows income below its usual path, from the month after, for girls and boys apart', () => {
    const gdp = shocked.metrics.gdp;
    let seen = 0;
    for (let m = 1; m <= shocked.months; m++) {
      const below = Math.max(0, -(gdp.values[m - 1]! - gdp.baseline) / gdp.baseline);
      expect(values[m]! > 0).toBe(below > 0);
      expect(girls!.values[m]! + boys!.values[m]!).toBeCloseTo(values[m]!, 9);
      if (below > 0) {
        seen++;
        // 0.55 against 0.21 more deaths per 1,000, each in proportion to the deaths of today against those of the study (78.5 and
        // 88.4 per 1,000), with 1.07 boys born for each girl.
        expect(girls!.values[m]! / boys!.values[m]!).toBeCloseTo(
          (0.55 * (0.023 / 0.0785)) / (0.21 * (0.024 / 0.0884) * 1.07),
          9,
        );
      }
    }
    expect(seen).toBeGreaterThan(0);
  });

  it('adds no more deaths beyond the falls that the study saw', () => {
    const deep = runOf(0.2);
    const gdp = deep.metrics.gdp;
    const most = Math.max(...deep.metrics.infantDeaths.values);
    const worst = Math.max(...gdp.values.map(value => (gdp.baseline - value) / gdp.baseline));
    expect(worst).toBeGreaterThan(0.059);
    const atWorst = deep.metrics.infantDeaths.values.filter(
      (_, m) => m > 0 && (gdp.baseline - gdp.values[m - 1]!) / gdp.baseline > 0.059,
    );
    expect(atWorst.length).toBeGreaterThan(0);
    atWorst.forEach(value => expect(value).toBeCloseTo(most, 6));
  });

  it('counts nothing without a shock', () => {
    expect(runOf(0).metrics.infantDeaths.values.every(value => value === 0)).toBe(true);
  });

  it('counts nothing where the study did not look', () => {
    expect(runOf(0.03, {}).metrics.infantDeaths.values.every(value => value === 0)).toBe(true);
  });
});
