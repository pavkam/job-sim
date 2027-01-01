import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, METRIC_IDS } from '../../contract';
import { inflationAim } from '../model/inflationAim';
import { readFacts } from '../model/readFacts';
import { aiStory, NEW_RULES, openProofs, PAY_ENDS } from './cases';

const { library, runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);

describe('when the central bank has announced an aim for inflation', () => {
  it('the observed year is not evidence that the bank had its target earlier', async () => {
    const br = await library.country('BRA');
    const records = readFacts(br);
    expect(inflationAim(br, 2020, records)).toEqual({
      basis: 'published target',
      year: 2026,
      month: 73,
    });
    expect(records.gaps().map(g => g.indicator)).toContain('inflation_target_since');
    const china = await library.country('CHN');
    const cn = readFacts(china);
    expect(cn.need('price_goal')).toBeGreaterThan(0);
    expect(inflationAim(china, 2027, cn)).toEqual({ basis: 'observed prices' });
    expect(cn.gaps().map(g => g.indicator)).toContain('inflation_target');
  });
  it('the first year of the Japanese aim is known and a modern run keeps its anchor', async () => {
    const japan = await library.country('JPN');
    const today = aiStory('JPN');
    const old = await runOf(today, japan, NEW_RULES[0]);
    const rule = { ...NEW_RULES[0], trust: 'stated aim' as const };
    const now = await runOf(today, japan, rule);
    for (const id of METRIC_IDS) {
      expect(now.metrics[id].values, id).toEqual(old.metrics[id].values);
    }
    expect(now.money!.aim).toEqual({ basis: 'start of target', year: 2012, month: 1 });
    const before = { ...today, from: 1998, to: 2017 };
    const fromStart = await runOf(before, japan, NEW_RULES[0]);
    const later = await runOf(before, japan, rule);
    expect(later.money!.aim).toEqual({ basis: 'start of target', year: 2012, month: 169 });
    expect(later.money!.priceLevel.values[120]).not.toBeCloseTo(
      fromStart.money!.priceLevel.values[120]!,
      6,
    );
    expect(later.money!.priceLevel.values.every(Number.isFinite)).toBe(true);
  });
});

describe('whether fewer offers after a year out reflect a loss of usable skills', () => {
  it.each(['USA', 'JPN', 'BRA'])(
    '%s keeps people in the labour force and discounts only the long spells',
    async iso => {
      const country = await library.country(iso);
      const story = aiStory(iso);
      const usual = await runOf(story, country, NEW_RULES[0]);
      const same = await runOf(story, country, { ...NEW_RULES[0], skillLoss: 'none' });
      const loss = await runOf(story, country, { ...NEW_RULES[0], skillLoss: 'as fewer offers' });
      for (const id of METRIC_IDS) {
        expect(same.metrics[id].values, id).toEqual(usual.metrics[id].values);
      }
      expect(same.skillLoss!.every(v => v === 0)).toBe(true);
      const ratio = (await library.effects()).find(
        e => e.id === 'reemployment_long_ratio',
      )!.default;
      const less = loss.skillLoss!;
      expect(Math.max(...less)).toBeGreaterThan(0);
      expect(less.slice(0, 12).every(v => v === 0)).toBe(true);
      expect(loss.metrics.averagePay.values.slice(0, 12)).toEqual(
        usual.metrics.averagePay.values.slice(0, 12),
      );
      for (let m = 1; m <= loss.months; m++) {
        const scale = loss.metrics.employed.baseline;
        expect(less[m]!).toBeLessThanOrEqual(loss.longOut[m]!);
        expect(Math.abs(less[m]! - (1 - ratio) * loss.longOut[m]!) / scale).toBeLessThan(1e-12);
        const people = loss.people.reduce((sum, line) => sum + line[m]!, 0);
        expect(people).toBe(loss.people.reduce((sum, line) => sum + line[0]!, 0));
      }
      expect(loss.metrics.averagePay.values.at(-1)).not.toBeCloseTo(
        same.metrics.averagePay.values.at(-1)!,
        6,
      );
    },
    30000,
  );
  it('with occupational pay the applicants who change jobs still balance, and a quiet month loses no skill', async () => {
    const c = await library.country('USA');
    const rules = {
      ...NEW_RULES[0],
      skillLoss: 'as fewer offers' as const,
      payOfWork: PAY_ENDS[0]!,
      hiring: 'where customers wait' as const,
    };
    const quiet = await runOf(emptyScenario('USA', 2027, 2030), c, rules);
    expect(quiet.skillLoss!.every(n => n === 0)).toBe(true);
    const shocked = await runOf(aiStory('USA'), c, rules);
    expect(shocked.skillLoss!.some(n => n > 0)).toBe(true);
    expect(shocked.metrics.averagePay.values.every(Number.isFinite)).toBe(true);
    for (let m = 1; m <= shocked.months; m++) {
      expect(shocked.people.reduce((sum, row) => sum + row[m]!, 0)).toBe(
        shocked.people.reduce((sum, row) => sum + row[0]!, 0),
      );
    }
  }, 30000);
});
