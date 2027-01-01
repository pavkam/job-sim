import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario } from '../../contract';
import { CLOSE_WITHIN } from '../model/centralBank';
import { informalPressure } from '../model/informal';
import { NEW_RULES, aiStory, openProofs } from './cases';

const { runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);

const changes = {
  ...NEW_RULES[0],
  rate: 'is learned',
  machines: 'paid to makers',
  hiring: 'where customers wait',
  closing: 'whole places',
  moneys: 'by the path',
  importsReturn: 'at usual output',
  bankSees: 'informal work too',
} as const;

describe('work after falling back on informal earnings', () => {
  it('the gain from a job goes from the whole gain to none as informal earnings rise', () => {
    for (const benefit of [0, 20, 50, 100]) {
      expect(informalPressure(100, benefit, benefit)).toBe(benefit === 100 ? 0 : 1);
      expect(informalPressure(100, 100, benefit)).toBe(0);
      expect(informalPressure(100, 105, benefit)).toBe(0);
      expect(informalPressure(100, 0, benefit)).toBe(1);
      if (benefit < 100) {
        expect(informalPressure(100, (100 + benefit) / 2, benefit)).toBe(0.5);
      }
    }
  });
  it('a change in the pressure on pay is silent on its own and leaves the first applicants and hires counted in people', async () => {
    const pressure = { ...changes, payPressure: 'by what a job adds' } as const;
    const quiet = await runOf(emptyScenario('IND', 2027, 2032), undefined, pressure);
    // Fractions of workers move in the hiring model. A quiet month's flow must be zero to workforce precision.
    expect(Math.max(...quiet.fromInformal!.hired) / quiet.metrics.employed.baseline).toBeLessThan(
      Number.EPSILON,
    );
    const story = aiStory('IND');
    const before = await runOf(story, undefined, changes);
    const after = await runOf(story, undefined, pressure);
    const first = before.fromInformal!.seeking.findIndex(n => n > 0);
    expect(first).toBeGreaterThan(0);
    expect(after.fromInformal!.seeking[first]).toBeCloseTo(before.fromInformal!.seeking[first]!, 4);
    // Pay moved last month, so companies can already open a different number of vacancies.
    // The full pool can apply even where the gain from taking a job is small.
    for (const run of [before, after]) {
      const { seeking, hired } = run.fromInformal!;
      for (let m = 1; m <= run.months; m++) {
        expect(seeking[m]!).toBeCloseTo(run.informal[m - 1]!, 4);
        expect(hired[m]!).toBeLessThanOrEqual(seeking[m]! + 1e-6);
      }
    }
    expect(after.metrics.labourIncome.values).not.toEqual(before.metrics.labourIncome.values);
  });
  it.each(['IND', 'THA', 'MEX', 'IDN', 'BRA', 'ZAF', 'USA', 'GBR', 'KOR', 'JPN'])(
    'the route into jobs can hire each informal worker only once in a month in %s',
    async iso => {
      const run = await runOf(aiStory(iso), undefined, changes);
      const { seeking, hired } = run.fromInformal!;
      expect(seeking.length).toBe(run.months + 1);
      let exposure = 0,
        placed = 0;
      for (let month = 1; month <= run.months; month++) {
        expect(hired[month]).toBeGreaterThanOrEqual(0);
        expect(hired[month]).toBeLessThanOrEqual(seeking[month]! + 1e-6);
        exposure += seeking[month]!;
        placed += hired[month]!;
      }
      expect(exposure).toBeGreaterThan(0);
      expect(placed).toBeGreaterThan(0);
      // A person who faces the mean monthly chance of being hired has this chance within the time the bank allows.
      const byThen = 1 - (1 - placed / exposure) ** CLOSE_WITHIN;
      expect(byThen).toBeGreaterThan(0);
      expect(byThen).toBeLessThanOrEqual(1);
    },
  );
});
